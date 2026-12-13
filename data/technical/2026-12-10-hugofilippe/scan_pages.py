"""Scan every sitemap page: HTML size, FAQPage count, unresolved [MARCADORES], anticopy markers, JSON-LD blocks."""
import json,re,sys,concurrent.futures as cf
sys.path.insert(0,sys.argv[1]); from crawl_sitemaps_lib import get
urls=[x['url'] for x in json.load(open(sys.argv[2])) if x['url'].endswith('/')]
def scan(u):
    h=get(u)[4]
    vis=re.sub(r'<(script|style)[^>]*>.*?</\1>','',h,flags=re.S|re.I)
    return dict(url=u,kb=round(len(h.encode())/1024),faq=len(re.findall(r'"@type"\s*:\s*"FAQPage"',h)),
      ldjson=len(re.findall(r'application/ld\+json',h)),
      marcadores=sorted(set(re.findall(r'\[(?:ENLACE|VERIFICAR|PENDIENTE|ACUARELA|TODO|INSERTAR|AÑADIR|FOTO|IMAGEN)[^\]]{0,60}\]',h))),
      comentarios_internos=len(re.findall(r'<!--[^>]*?(?:YOAST|INSTALACI|Marcadores|Pegar en bloque)',h,re.S)),
      anticopy=sorted(set(re.findall(r'(wccp|wpcp|content-copy-protection|disable-right-click|copy-protect|nocopy|wp-content-copy|user-select:\s*none|oncontextmenu)',h,re.I))),
      h1=len(re.findall(r'<h1[\s>]',h,re.I)))
with cf.ThreadPoolExecutor(4) as ex: res=list(ex.map(scan,urls))
json.dump(res,open(sys.argv[3],'w'),ensure_ascii=False,indent=1)
