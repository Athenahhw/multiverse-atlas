#!/usr/bin/env python3
"""Daily, source-linked discovery. No scraped summaries, invented canon, or API keys."""
import datetime as dt
import email.utils
import hashlib
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"generated"
RSS="https://www.marvel.com/rss/feed"
WDQS="https://query.wikidata.org/sparql"
UA="MultiverseAtlas-Daily/1.0 (https://github.com/Athenahhw/multiverse-atlas; fan research index)"
PREFIXES="""PREFIX wd: <http://www.wikidata.org/entity/>
PREFIX wdt: <http://www.wikidata.org/prop/direct/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX schema: <http://schema.org/>
"""
MEDIA="""{ ?item wdt:P8345 wd:Q642878. }
UNION { VALUES ?studio { wd:Q367466 wd:Q6778202 wd:Q2425877 wd:Q117377427 } ?item wdt:P272 ?studio. }"""
# Explicit scopes: Marvel publisher and fictional universes, not all characters worldwide.
SPECS={
 "movies": (MEDIA+"\n?item wdt:P31/wdt:P279* wd:Q11424.", "wdt:P577"),
 "tv": (MEDIA+"\n?item wdt:P31/wdt:P279* wd:Q5398426.", "wdt:P580|wdt:P577"),
 "comics": ("?item wdt:P123 wd:Q173496.", "wdt:P577|wdt:P571"),
 "characters": ("""VALUES ?universe { wd:Q931597 wd:Q642878 }
 ?item wdt:P1080 ?universe; wdt:P31/wdt:P279* wd:Q95074.""", "wdt:P571")
}
def utcnow():
    return dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")
def fetch(url, accept):
    req=urllib.request.Request(url, headers={"User-Agent":UA,"Accept":accept})
    for attempt in range(2):
        try:
            with urllib.request.urlopen(req, timeout=45) as resp:
                body=resp.read(12_000_001)
                if len(body)>12_000_000: raise ValueError("response too large")
                return body
        except urllib.error.HTTPError as err:
            if attempt==0 and err.code in {429,500,502,503,504}: 
                time.sleep(15); continue
            raise
        except (TimeoutError, urllib.error.URLError):
            if attempt==0: time.sleep(3); continue
            raise
def clean(s, limit=350):
    return re.sub(r"\s+"," ",str(s or "")).strip()[:limit]
def news_category(url, title, categories):
    parts=urllib.parse.urlsplit(url).path.lower()
    c=categories.lower()
    mapping={"movies":"movies","tv-shows":"tv","tv":"tv","comics":"comics","characters":"characters"}
    for k,v in mapping.items():
        if "/"+k+"/" in parts or c.strip()==k: return v
    return "news"
def official_url(s):
    try:
        p=urllib.parse.urlsplit(s)
        if p.scheme!="https" or p.hostname not in {"www.marvel.com","marvel.com"}: return ""
        if not p.path.startswith("/articles/"): return ""
        return urllib.parse.urlunsplit((p.scheme,p.netloc,p.path.rstrip("/"),"",""))
    except ValueError: return ""
def rss_records(raw):
    root=ET.fromstring(raw); rows={}
    entries=[e for e in root.iter() if e.tag.rsplit("}",1)[-1] in ("item","entry")]
    if not entries: raise ValueError("RSS has no readable entries")
    for e in entries:
        def read(tag):
            return next((clean("".join(x.itertext()),1000) for x in e if x.tag.rsplit("}",1)[-1]==tag),"")
        link=read("link")
        if not link:
            link=next((x.attrib.get("href","") for x in e if x.tag.rsplit("}",1)[-1]=="link" and x.attrib.get("rel","alternate")=="alternate"),"")
        link=official_url(link); title=clean(read("title"))
        if not link or not title: continue
        published=read("pubDate") or read("published") or read("updated")
        try: date=email.utils.parsedate_to_datetime(published).date().isoformat()
        except (ValueError,TypeError,OverflowError):
            date=published[:10] if re.fullmatch(r"\d{4}-\d{2}-\d{2}",published[:10]) else ""
        rid="rss-"+hashlib.sha256(link.encode()).hexdigest()[:24]
        rows[rid]={"id":rid,"category":news_category(link,title,read("category")),"source":"marvel-rss","kind":"news","title":title,"title_zh":"","description":"","description_zh":"","date":date,"url":link}
    if not rows: raise ValueError("RSS has no accepted Marvel article links")
    return list(rows.values())
def make_query(category):
    where,dateprop=SPECS[category]
    # Date precision can be approximate in truthy exports. Display as source-listed, not confirmed.
    return PREFIXES+f"""SELECT ?item (MIN(?en) AS ?title) (MIN(?zh) AS ?titleZh)
 (MIN(?de) AS ?desc) (MIN(?dz) AS ?descZh) (MIN(?d) AS ?date)
 WHERE {{
   {{ SELECT DISTINCT ?item WHERE {{ {where} }} LIMIT 6001 }}
   OPTIONAL {{ ?item rdfs:label ?en. FILTER(LANG(?en)="en") }}
   OPTIONAL {{ ?item rdfs:label ?zh. FILTER(LANG(?zh)="zh-hant" || LANG(?zh)="zh-tw") }}
   OPTIONAL {{ ?item schema:description ?de. FILTER(LANG(?de)="en") }}
   OPTIONAL {{ ?item schema:description ?dz. FILTER(LANG(?dz)="zh-hant" || LANG(?dz)="zh-tw") }}
   OPTIONAL {{ ?item ({dateprop}) ?d. }}
 }} GROUP BY ?item"""
def wikidata_records(category, raw):
    obj=json.loads(raw); rows=obj["results"]["bindings"]
    if not isinstance(rows,list) or not rows: raise ValueError("empty or invalid Wikidata result")
    if len(rows)>6000: raise ValueError("query reached safety cap; refine scope")
    output=[]
    for r in rows:
        def v(k): return clean(r.get(k,{}).get("value",""))
        qid=v("item").rsplit("/",1)[-1]
        if not re.fullmatch(r"Q[1-9][0-9]*",qid): continue
        title=v("title"); zh=v("titleZh")
        if not title and not zh: continue
        date=v("date")[:10]
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}",date): date=""
        output.append({"id":f"wd-{category}-{qid}","category":category,"source":"wikidata-"+category,"kind":"candidate","title":title or zh,"title_zh":zh,"description":v("desc"),"description_zh":v("descZh"),"date":date,"url":"https://www.wikidata.org/wiki/"+qid})
    if not output: raise ValueError("no usable Wikidata records")
    return output
def query_wd(category):
    url=WDQS+"?"+urllib.parse.urlencode({"query":make_query(category),"format":"json"})
    return wikidata_records(category,fetch(url,"application/sparql-results+json"))
def stable_fields(row): 
    return {k:row.get(k,"") for k in ("title","title_zh","description","description_zh","date","url","category","source","kind")}
def merge(old, incoming, source, stamp, first_success):
    """Upsert by source identity. Retain prior entries on disappearance or failure."""
    changed=0; added=0
    for row in incoming:
        rid=row["id"]; prev=old.get(rid)
        if not prev:
            flag="news" if row["kind"]=="news" else "baseline" if first_success else "new"
            if flag!="baseline": added+=1
            old[rid]={**row,"first_seen":stamp,"last_changed":stamp,"change":flag}
        elif stable_fields(row)!=stable_fields(prev):
            old[rid]={**row,"first_seen":prev["first_seen"],"last_changed":stamp,"change":"updated"}; changed+=1
    return added,changed
def empty_state():
    return {"schema":1,"checked_at":None,"sources":{},"records":[]}
def write_state(state):
    OUT.mkdir(exist_ok=True)
    raw=json.dumps(state,ensure_ascii=False,sort_keys=True,indent=2)
    for path,content in ((OUT/"atlas-updates.json",raw+"\n"),(OUT/"atlas-updates.js","/* Generated by scripts/sync_marvel.py. */\nwindow.ATLAS_UPDATES = "+raw+";\n")):
        temp=path.with_suffix(path.suffix+".tmp"); temp.write_text(content,encoding="utf-8"); temp.replace(path)
def main():
    old_path=OUT/"atlas-updates.json"
    state=json.loads(old_path.read_text()) if old_path.exists() else empty_state()
    if state.get("schema")!=1: raise ValueError("unsupported generated state")
    stamp=utcnow(); old={r["id"]:r for r in state["records"]}; status=state["sources"]
    providers=[("marvel-rss",lambda:rss_records(fetch(RSS,"application/rss+xml, application/xml, text/xml, */*")))]
    providers.extend((f"wikidata-{c}",lambda c=c:query_wd(c)) for c in SPECS)
    ok=0
    for name, get in providers:
        previous=status.get(name,{})
        try:
            records=get()
            added,changed=merge(old,records,name,stamp,not previous.get("last_success"))
            status[name]={"status":"ok","checked_at":stamp,"last_success":stamp,"received":len(records),"added":added,"updated":changed}
            print(name, "ok:", len(records), "records;", added, "new;",changed,"updated")
            ok+=1
        except Exception as e:
            # Avoid logging response bodies or arbitrary remote input.
            reason=f"HTTP {e.code}" if isinstance(e,urllib.error.HTTPError) else type(e).__name__
            status[name]={**previous,"status":"error","checked_at":stamp,"error":reason,"added":0,"updated":0}
            print(f"::warning::{name} failed ({reason}); preserved previous records.",file=sys.stderr)
    state["checked_at"]=stamp
    state["records"]=sorted(old.values(),key=lambda r:r["id"])
    write_state(state)
    print(f"Saved {len(old)} records. Successful sources: {ok}/{len(providers)}.")
    # Publishing status is meaningful even if all sources fail; the old dataset is retained.
if __name__=="__main__":main()
