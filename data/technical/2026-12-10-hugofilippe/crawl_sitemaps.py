"""Fetch Yoast sitemap index, then check every URL: status, final URL, meta robots, X-Robots-Tag, canonical, title, word count."""
import re, json, sys, subprocess, concurrent.futures as cf
from html.parser import HTMLParser
def get(url, ua=None):
    cmd=['curl','-s','-L','--max-time','40','-w','\n__META__%{http_code} %{url_effective} %{num_redirects}','-D','-']
    if ua: cmd+=['-A',ua]
    out=subprocess.run(cmd+[url],capture_output=True,text=True,errors='replace').stdout
    body,_,meta=out.rpartition('\n__META__')
    code,eff,nred=meta.split(' ')
    # split headers (last block)
    parts=re.split(r'\r?\n\r?\n',body)
    hdrs=[];i=0
    while i<len(parts) and parts[i].startswith('HTTP/'):
        hdrs.append(parts[i]); i+=1
    html='\n\n'.join(parts[i:])
    return int(code),eff,int(nred),(hdrs[-1] if hdrs else ''),html
idx=get('https://hugofilippe.com/sitemap_index.xml')[4]
sms=re.findall(r'<loc>([^<]+)</loc>',idx)
urls=[]
for sm in sms:
    x=get(sm)[4]; locs=re.findall(r'<url>\s*<loc>([^<]+)</loc>(?:\s*<lastmod>([^<]+)</lastmod>)?',x)
    for l,lm in locs: urls.append({'sitemap':sm.rsplit('/',1)[-1],'url':l,'lastmod':lm})
print('sitemaps',sms,file=sys.stderr); print('urls',len(urls),file=sys.stderr)
def check(u):
    code,eff,nred,h,html=get(u['url'])
    m=lambda p:(re.search(p,html,re.I|re.S) or [None,None])[1]
    r=dict(u,status=code,final=eff,redirects=nred,
      xrobots=(re.search(r'^x-robots-tag:\s*(.+)$',h,re.I|re.M) or [None,None])[1],
      robots=m(r'<meta[^>]+name=["\']robots["\'][^>]+content=["\']([^"\']+)'),
      canonical=m(r'<link[^>]+rel=["\']canonical["\'][^>]+href=["\']([^"\']+)'),
      title=(m(r'<title[^>]*>(.*?)</title>') or '').strip()[:120],
      words=len(re.sub(r'<[^>]+>',' ',re.sub(r'<(script|style)[^>]*>.*?</\1>','',html,flags=re.S|re.I)).split()),
      bytes=len(html.encode()))
    return r
with cf.ThreadPoolExecutor(4) as ex: res=list(ex.map(check,urls))
json.dump(res,open(sys.argv[1],'w'),ensure_ascii=False,indent=1)
