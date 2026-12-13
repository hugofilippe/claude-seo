# /seo technical · hugofilippe.com · 10/12/2026

Encargo del Buzón del equipo (vence el 19/12/2026). Prioridades del encargo: causa de las 79 páginas no indexadas en GSC, noindex de Yoast, acceso de Googlebot con el plugin anticopia y Core Web Vitals en ordenador.

Fuentes: curl a través del proxy de la sesión, API REST de WordPress, sitemaps de Yoast, `scripts/sitemap_discovery.py`, Lighthouse 13.8.0 local (preset desktop, datos de laboratorio) y SerpApi. Sin acceso a Search Console, CrUX ni PageSpeed Insights (cuota diaria agotada sin clave).

## Puntuación técnica estimada: 77/100

Estimación de Code por categoría; los pesos son orientativos.

| Categoría | Estado | Puntuación |
|---|---|---|
| Rastreo | aviso | 80 |
| Indexabilidad | aviso | 70 |
| Seguridad | aviso | 70 |
| Estructura de URL | correcto | 85 |
| Móvil | aviso | 75 |
| Core Web Vitals (escritorio, laboratorio) | correcto | 90 |
| Datos estructurados | correcto | 85 |
| Renderizado JS | correcto | 85 |
| IndexNow | sin detectar | n/d |

## 1. Las 79 páginas no indexadas (sin GSC, hipótesis con evidencia parcial)

- Los 4 sitemaps de Yoast (post, page, category, geo) contienen 78 URL: las 77 HTML dan 200, `index, follow`, canonical a sí mismas y sin redirección. La lista de no indexadas de GSC está, por tanto, **fuera del sitemap** (confianza alta).
- Candidatas encontradas al rastrear los enlaces internos de las 77 páginas (95 URL internas distintas, 20 fuera del sitemap) y al sondear WordPress:
  - **Redirecciones enlazadas desde el propio sitio**: `/como-castigan-los-narcisistas-guia-definitiva-para-identificarlo/` → `/como-castigan-los-narcisistas/` enlazada desde 75 páginas (bloque «Guías más buscadas» del pie); `/author/hg-filippegmail-com/` → portada, enlazada desde 56 entradas; `/el-estres-todo-lo-que-necesitas-saber-para-identificarlo/` (3); `/politica-privacidad/` → `/aviso-legal/` (3); `/psicoterapia/` → `/psicoterapia-psicodinamica/`. GSC las clasifica como «Página con redirección».
  - **Adjuntos**: la API devuelve 272 medios; sus URL de adjunto redirigen (301) al archivo de imagen (configuración correcta de Yoast). Si Google conoce algunas, cuentan como «Página con redirección».
  - **Parámetros UTM en enlaces internos**: 10 enlaces del tipo `/test-de-narcisismo/?utm_source=…` (banners de los artículos) con canonical a la URL limpia: «Página alternativa con etiqueta canónica adecuada». Uno además lleva doble barra (`/test-mi-pareja-es-narcisista//?utm…`).
  - **404**: `/herida-de-abandono/` enlazada desde `/terapia-para-traumas/`; enlace con href literal `[ENLACE LANDING RASGOS NARCISISTAS]` en `/psicologo-abuso-narcisista/`.
  - **noindex intencionado**: `/agradecimiento/` (página de gracias), búsquedas internas (`?s=`) y la plantilla 404.
  - **Paginaciones indexables** (`/blog/page/2/`…`/page/5/`, `/narcisismo/page/2/`, `/page/2/`): candidatas a «Rastreada: actualmente sin indexar».
  - **Categorías vacías indexables**: `/ruptura/` y `/uncategorized/` (0 entradas, 200, index) fuera del sitemap: candidatas a soft 404.
  - **Feeds** (`/feed/`, `/comments/feed/`) y `locations.kml` del sitemap geo.
- Para cerrar la causa hace falta el export del informe «Páginas» de GSC por motivo (lista de URL de cada motivo).

## 2. noindex de Yoast

- Ninguna página de contenido lleva noindex: las 47 entradas, 23 de las 24 páginas y las 8 categorías con entradas dan `index` en la API y en el HTML. Solo `/agradecimiento/` tiene noindex, y es correcto (confianza alta).
- `robots.txt` responde 200 con **0 bytes** (servido por WP Rocket). Permite todo, pero omite la línea `Sitemap:` que WordPress/Yoast generan normalmente; Google llega al sitemap por GSC.

## 3. Googlebot y el plugin anticopia

- Ningún plugin anticopia aparece en el front: los plugins cargados son akismet, astra-addon, complianz-gdpr, creame-whatsapp-me, debloat, luckywp-table-of-contents, spectra-pro, ultimate-addons-for-gutenberg, webp-express y wp-rocket; no hay manejadores `contextmenu` ni `copy`, y los `user-select:none` vienen de Spectra y Complianz.
- Con user-agent de Googlebot smartphone, portada, `/mujer-narcisista/` y `/psicologo-abuso-narcisista/` devuelven 200 y el mismo número de palabras que un navegador (989, 8.704 y 3.200).
- Límite: la prueba sale de una IP ajena a Google; un bloqueo por IP o por DNS inverso solo se confirma con «Probar URL publicada» en la inspección de URL de GSC (confianza media-alta en que Googlebot accede).

## 4. Core Web Vitals en ordenador (laboratorio)

| URL | Rendimiento | LCP | CLS | TBT | FCP |
|---|---|---|---|---|---|
| / | 100 | 0,5 s | 0 | 0 ms | 0,4 s |
| /mujer-narcisista/ | 100 | 0,5 s | 0 | 0 ms | 0,4 s |
| /test-de-narcisismo/ | 100 | 0,5 s | 0 | 0 ms | 0,4 s |
| /psicologo-abuso-narcisista/ | 77 | 2,4 s | 0 | 0 ms | 1,9 s |
| /psicologo-online-espana/ | 100 | 0,5 s | 0 | 0 ms | 0,5 s |

La landing de abuso narcisista tiene un script bloqueante (`debloat/inc/delay-load/js/delay-load.min.js`, 190 ms estimados), 296 KiB con caché deficiente y 51 KiB de imágenes optimizables. Son datos de laboratorio desde un contenedor en la nube; los datos de campo (CrUX) necesitan clave de API.

## 5. Otros hallazgos

- **Notas internas de producción publicadas en el HTML** (comentarios visibles con «Ver código fuente»): `/psicologo-abuso-narcisista/` y `/psicologo-online-trauma/` incluyen instrucciones de instalación, title y meta previstos y marcadores sin resolver (`[VERIFICAR SIGLA NATC]`, `[PENDIENTE VERIFICACIÓN IAN]`, `[PENDIENTE VERIFICACIÓN EUROPSY]`, `[PENDIENTE REVISIÓN CLÍNICA]`, `[ENLACE FICHA COP]`); `/trauma-relacional/` incluye «DECISIÓN PENDIENTE DE HUGO» y «Portada: PENDIENTE». En la landing de abuso, la credencial NATC se muestra en la página mientras la nota pide verificar la sigla.
- **Marcador visible para el lector** en `/terapia-psicodinamica/`: «colegiado [[PENDIENTE: nº de colegiado]] del Colegio Oficial…».
- El title y la meta previstos en el comentario de la landing de abuso (56 y 155 caracteres) difieren de los publicados.
- Complianz, mientras el banner está activo, aplica `pointer-events:none` a toda la página: ningún CTA responde hasta aceptar o rechazar.
- `/psicologo-abuso-narcisista/` en móvil: la cabecera absoluta (0-170 px) se superpone al H1 (104-213 px).
- H1: 73 páginas con uno; `/psicoterapia-online/` y `/terapia-psicodinamica/` con 2, `/dinamica-mente-newsletter-psicologia/` con 3 y `/empezar-terapia/` sin H1.
- Enlace a `https://www.hugofilippe.com/sobre-mi/` desde `/terapia-psicodinamica/`; el subdominio www queda sin comprobar porque la red de Code lo bloquea.
- Seguridad: HTTPS forzado (301 desde http) y HSTS de 6 meses con includeSubDomains; faltan Content-Security-Policy, X-Frame-Options, X-Content-Type-Options y Referrer-Policy; las cabeceras exponen PHP/8.3.37 y Plesk.
- HTML: mediana de 614 KB y máximo de 1.213 KB, por debajo del límite de 2 MB de Googlebot.
- `llms.txt` responde 200. IndexNow sin detectar en la portada.

## Archivos

`sitemap_check.json` (78 URL del sitemap), `outside_check.json` (20 URL internas fuera del sitemap con sus páginas de origen), `scan.json` (tamaño, FAQPage, H1, marcadores por página), `rest_*.json` (inventario de la API REST), `lighthouse/*.json` y los scripts usados.
