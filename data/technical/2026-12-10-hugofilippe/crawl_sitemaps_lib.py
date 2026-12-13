"""Fetch Yoast sitemap index, then check every URL: status, final URL, meta robots, X-Robots-Tag, canonical, title, word count."""
import re, json, sys, subprocess, concurrent.futures as cf
from html.parser import HTMLParser
def get(url, ua=None):
    cmd=['curl','-s','-L','--max-time','40','-w','\n__META__%{http_code} %{url_effective} %{num_redirects}','-D','-']
    if ua: cmd+=['-A',ua]
    out=subprocess.run(cmd+[url],capture_output=True,text=True,errors='replace').stdout
    body,_,meta=out.rpartition('\n__META__')
    try: code,eff,nred=meta.split(' ')
    except ValueError: return 0,url,0,'',''
    # split headers (last block)
    parts=re.split(r'\r?\n\r?\n',body)
    hdrs=[];i=0
    while i<len(parts) and parts[i].startswith('HTTP/'):
        hdrs.append(parts[i]); i+=1
    html='\n\n'.join(parts[i:])
    return int(code),eff,int(nred),(hdrs[-1] if hdrs else ''),html
