"""Extract internal links from sitemap pages, check every internal URL outside the sitemap (status, robots, canonical)."""
import re, json, sys, subprocess, concurrent.futures as cf, urllib.parse as up, collections
sys.path.insert(0, sys.argv[1]); from crawl_sitemaps_lib import get
sm=json.load(open(sys.argv[2])); inside={x['url'].rstrip('/') for x in sm}
src=collections.defaultdict(set)
def links(u):
    html=get(u)[4]
    out=set()
    for h in re.findall(r'<a\s[^>]*href=["\']([^"\'#]+)',html,re.I):
        a=up.urljoin(u,h.strip())
        p=up.urlparse(a)
        if p.netloc in('hugofilippe.com','www.hugofilippe.com') and not re.search(r'\.(jpe?g|png|webp|gif|pdf|svg|mp3|mp4)$',p.path,re.I):
            out.add(a)
    return u,out
with cf.ThreadPoolExecutor(4) as ex:
    for u,ls in ex.map(links,[x['url'] for x in sm if x['url'].endswith('/')]):
        for l in ls: src[l].add(u)
outside=[l for l in src if l.split('#')[0].rstrip('/') not in inside]
def check(l):
    code,eff,nred,h,html=get(l)
    m=lambda p:(re.search(p,html,re.I|re.S) or [None,None])[1]
    return dict(url=l,status=code,final=eff,redirects=nred,robots=m(r'<meta[^>]+name=["\']robots["\'][^>]+content=["\']([^"\']+)'),
      xrobots=(re.search(r'^x-robots-tag:\s*(.+)$',h,re.I|re.M) or [None,None])[1],canonical=m(r'<link[^>]+rel=["\']canonical["\'][^>]+href=["\']([^"\']+)'),
      n_sources=len(src[l]),sources=sorted(src[l])[:5])
with cf.ThreadPoolExecutor(4) as ex: res=list(ex.map(check,outside))
json.dump(res,open(sys.argv[3],'w'),ensure_ascii=False,indent=1)
print(len(src),'internal urls;',len(outside),'outside sitemap',file=sys.stderr)
