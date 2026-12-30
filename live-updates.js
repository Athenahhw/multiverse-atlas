/* Source-linked discovery board; it never modifies the curated canon dataset. */
function updatesPage(){
 const data=window.ATLAS_UPDATES||{checked_at:null,sources:{},records:[]};
 const english=locale==="en", L=(zh,en)=>english?en:zh;
 const cats={all:L("全部","All"),movies:L("電影","Movies"),tv:L("劇集","TV / animation"),comics:L("漫畫／出版品","Comics / publications"),characters:L("角色","Characters"),news:L("其他新聞","Other news")};
 const prov={"marvel-rss":"Marvel RSS","wikidata-movies":L("Wikidata 電影","Wikidata movies"),"wikidata-tv":L("Wikidata 劇集","Wikidata TV"),"wikidata-comics":L("Wikidata 出版品","Wikidata publications"),"wikidata-characters":L("Wikidata 角色","Wikidata characters")};
 const flags={news:L("官方新聞","Official news"),baseline:L("首次掃描","Initial inventory"),new:L("新發現","New discovery"),updated:L("資料異動","Record changed")};
 const fmt=t=>t?new Date(t).toLocaleString(english?"en-GB":"zh-TW",{timeZone:"Asia/Taipei",dateStyle:"medium",timeStyle:"short"})+" (UTC+8)":L("尚未執行","Not run yet");
 const all=Array.isArray(data.records)?data.records:[];
 let cat="all",mode="recent",q="",page=1;
 main.innerHTML=head(L("每日更新","Daily updates"),L("每天掃描官方新聞及 Wikidata 候選資料。核對來源後再整理到正式百科；不自動推斷時間線、地球編號或戰力。","Daily monitoring of official news and Wikidata candidates. Verify sources before adding canon dossiers; chronology, Earth designations and power levels are not inferred."))+
 '<div class="notice"><b>'+L("自動掃描：","Automated discovery: ")+'</b>'+L("每天台灣時間 08:17 觸發 GitHub Actions（實際執行時間可能延遲）。新發現是資料源新增紀錄，不一定代表角色或作品剛發表；來源日期可能不精確。","GitHub Actions triggers at 08:17 Taiwan time daily (execution may be delayed). Discoveries are new source records, not necessarily new releases; source dates may be approximate.")+'</div>'+
 '<section class="sync-status"><div class="sync-st-head"><strong>'+L("最近掃描","Last scan")+'</strong><span>'+esc(fmt(data.checked_at))+'</span></div><div class="sync-providers">'+Object.entries(prov).map(([key,label])=>{let p=data.sources?.[key]||{};return '<div><strong>'+esc(label)+'</strong><span class="sync-state '+(p.status==="ok"?"success":p.status==="error"?"error":"pending")+'">'+(p.status==="ok"?L("成功","Success"):p.status==="error"?L("失敗・保留舊資料","Failed · previous data retained"):L("尚未執行","Not run yet"))+'</span><small>'+L("最近成功：","Last successful: ")+esc(fmt(p.last_success))+'</small><small>'+L("新發現／異動：","New / changed: ")+(p.added||0)+" / "+(p.updated||0)+(p.error?" · "+esc(p.error):"")+'</small></div>'}).join("")+'</div></section>'+
 '<section class="sync-filter"><div class="tabs">'+Object.entries(cats).map(([id,label])=>'<button data-sync-cat="'+id+'" '+(id==="all"?'class="active"':"")+'>'+esc(label)+'</button>').join("")+'</div><div class="controls"><input id="syncQuery" class="input" type="search" placeholder="'+L("搜尋名稱或描述…","Search title or description…")+'"><select id="syncMode" aria-label="'+L("更新篩選","Update filter")+'"><option value="recent">'+L("新聞／新發現／資料異動","News / new / changed")+'</option><option value="all">'+L("所有掃描資料（含首次掃描）","All records (including initial inventory)")+'</option><option value="news">'+L("僅官方新聞","Official news only")+'</option><option value="candidate">'+L("僅候選資料","Candidates only")+'</option></select></div></section><div id="syncResults"></div>'+
 '<div class="notice">'+L("資料來源：","Sources: ")+'<a href="https://www.marvel.com/rss/feed" target="_blank" rel="noopener noreferrer">Marvel RSS</a> · <a href="https://www.wikidata.org/" target="_blank" rel="noopener noreferrer">Wikidata (CC0)</a>。'+L("來源涵蓋範圍有限；不能將未收錄或未查到視為不存在。","Source coverage is limited; an absent record does not establish that it does not exist.")+'</div>';
 function renderUpdates(){
   let rows=all.filter(r=>(cat==="all"||r.category===cat)&&(mode==="all"||mode==="recent"&&r.change!=="baseline"||mode==="news"&&r.kind==="news"||mode==="candidate"&&r.kind==="candidate")&&match(q,r.title,r.title_zh,r.description,r.description_zh,r.date));
   rows.sort((a,b)=>{const ad=a.kind==="news"?a.date||a.last_changed:a.last_changed,bd=b.kind==="news"?b.date||b.last_changed:b.last_changed;return String(bd).localeCompare(String(ad))||String(b.date||"").localeCompare(String(a.date||""))||a.title.localeCompare(b.title)});
   const total=rows.length, pages=Math.max(1,Math.ceil(total/30));page=Math.min(page,pages);
   const validUrl=s=>/^https:\/\/(www\.marvel\.com\/articles\/[^\s]+|marvel\.com\/articles\/[^\s]+|www\.wikidata\.org\/wiki\/Q[0-9]+)$/.test(s||"");
   $("#syncResults").innerHTML='<div class="count">'+total+' '+L("筆掃描資料","records")+' · '+L("第","Page")+" "+page+" / "+pages+'</div>'+
    (total?'<div class="sync-grid">'+rows.slice((page-1)*30,page*30).map(r=>{
       const name=english?r.title:(r.title_zh||r.title);
       const desc=english?r.description:(r.description_zh||r.description);
       const label=r.kind==="news"?L("新聞日期","News date"):r.category==="characters"?L("來源所列起始日期","Source-listed inception"):L("來源所列日期","Source-listed date");
       return '<article class="sync-card"><div class="tags">'+badge(cats[r.category]||cats.news)+badge(flags[r.change]||flags.baseline,r.kind==="news"?"hot":"gold")+'</div><h3>'+esc(name)+'</h3>'+(!english&&r.title_zh&&r.title!==r.title_zh?'<div class="sub">'+esc(r.title)+'</div>':"")+(desc?'<p>'+esc(desc)+'</p>':"")+'<div class="sync-meta">'+(r.date?esc(label+": "+r.date)+" · ":"")+esc(prov[r.source]||r.source)+'</div><small>'+L("發現／更新：","Discovered / updated: ")+esc(fmt(r.last_changed))+'</small>'+(validUrl(r.url)?'<a class="directory-link" href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">'+L("閱讀原始來源","View original source")+'</a>':"")+'</article>'
     }).join("")+'</div><div class="page-controls"><button id="syncPrev" '+(page===1?"disabled":"")+'>'+L("上一頁","Previous")+'</button><span class="sub">'+page+" / "+pages+'</span><button id="syncNext" '+(page===pages?"disabled":"")+'>'+L("下一頁","Next")+'</button></div>':'<div class="empty">'+(data.checked_at?L("沒有符合篩選的更新。可切換至「所有掃描資料」，或等下一次成功掃描。","No matching updates. Select all records or wait for the next successful scan."):L("第一次 GitHub Actions 掃描尚未完成。","The first GitHub Actions scan has not completed."))+'</div>');
   const prev=$("#syncPrev"),next=$("#syncNext");if(prev)prev.onclick=()=>{page--;renderUpdates();$("#syncResults").scrollIntoView({block:"start"})};if(next)next.onclick=()=>{page++;renderUpdates();$("#syncResults").scrollIntoView({block:"start"})};
 }
 main.querySelectorAll("[data-sync-cat]").forEach(b=>b.onclick=()=>{cat=b.dataset.syncCat;page=1;main.querySelectorAll("[data-sync-cat]").forEach(x=>x.classList.toggle("active",x===b));renderUpdates()});
 $("#syncQuery").oninput=e=>{q=e.target.value;page=1;renderUpdates()};
 $("#syncMode").onchange=e=>{mode=e.target.value;page=1;renderUpdates()};
 renderUpdates();
}
