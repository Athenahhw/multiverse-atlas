import json
import unittest
from sync_marvel import rss_records,wikidata_records,merge,make_query
class SyncTests(unittest.TestCase):
    def test_rss(self):
        xml=b'<rss><channel><item><title>Example Movie Article</title><link>https://www.marvel.com/articles/movies/example?utm=1</link><pubDate>Tue, 29 Dec 2026 15:00:00 GMT</pubDate></item></channel></rss>'
        x=rss_records(xml)[0]
        self.assertEqual(x["category"],"movies")
        self.assertEqual(x["date"],"2026-12-29")
        self.assertEqual(x["url"],"https://www.marvel.com/articles/movies/example")
    def test_reject_other_host(self):
        with self.assertRaises(ValueError):rss_records(b'<rss><channel><item><title>x</title><link>https://untrusted.example/articles/movies/x</link></item></channel></rss>')
    def test_candidate(self):
        raw=json.dumps({"results":{"bindings":[{"item":{"value":"http://www.wikidata.org/entity/Q1234"},"title":{"value":"Fixture"},"titleZh":{"value":"測試"},"desc":{"value":"Example record"},"date":{"value":"2027-01-02T00:00:00Z"}}]}})
        r=wikidata_records("movies",raw)[0];self.assertEqual(r["id"],"wd-movies-Q1234");self.assertEqual(r["date"],"2027-01-02");self.assertEqual(r["title_zh"],"測試")
        db={};merge(db,[r],"wikidata-movies","t1",True);self.assertEqual(db[r["id"]]["change"],"baseline")
        self.assertEqual(merge(db,[r],"wikidata-movies","t2",False),(0,0))
        self.assertEqual(merge(db,[{**r,"date":"2028-02-03"}],"wikidata-movies","t3",False),(0,1))
        self.assertEqual(db[r["id"]]["change"],"updated");self.assertEqual(db[r["id"]]["first_seen"],"t1")
        merge(db,[],"wikidata-movies","t4",False);self.assertEqual(len(db),1)
        new={**r,"id":"wd-movies-Q1235"}; self.assertEqual(merge(db,[new],"wikidata-movies","t5",False),(1,0))
        self.assertEqual(db[new["id"]]["change"],"new")
    def test_queries(self):
        for category in ("movies","tv","comics","characters"):
            self.assertIn("SELECT ?item",make_query(category))
    def test_empty_not_success(self):
        with self.assertRaises(ValueError):wikidata_records("tv",'{"results":{"bindings":[]}}')
if __name__=="__main__":unittest.main()
