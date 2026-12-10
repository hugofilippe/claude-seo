# Clúster de trauma de hugofilippe.com: hallazgos del 10/12/2026

Diagnóstico parcial del encargo del 08/12/2026 (fecha límite 15/12/2026). Falta la parte de canibalización, que depende del dato de GSC por consulta y URL que el CoS entrega el 12/12.

## Fuentes y límites

| Fuente | Uso | Límite |
|---|---|---|
| SerpApi (Google España, `gl=es`, `hl=es`) | SERP de escritorio y móvil, `site:` | Foto de un momento: el top 10 varió mucho entre el 08/12 y el 10/12 y entre dispositivos |
| SerpApi Extract | Title, H1, primer párrafo y schema de la competencia | La red del entorno bloquea esos dominios; Extract los descarga desde SerpApi (1 crédito por página) |
| Descarga directa (`fetch_page.py`) | Las 8 URL del clúster de hugofilippe.com | Requiere el parche de sesión del proxy para `url_safety.py` |
| Keywords Everywhere (`get_unique_domain_backlinks`, 20 por dominio) | Backlinks de 8 competidores | Sin métricas de autoridad ni follow/nofollow; tráfico solo para países anglófonos o global, y el conector rechaza «global»; cobertura de webs españolas pequeñas desconocida. Gasto: 250 créditos |
| Moz, Bing, Common Crawl | Sin uso | Sin credenciales (Moz, Bing); Common Crawl bloqueado por la red del entorno |

## SERP del 10/12/2026

«psicólogo online trauma», escritorio: 1 turefugiopsicologia.com/terapia-online/trauma, 2 mdopsicologia.com, 3 mariabernardopsicologia.com/trauma, 4 lauratorrespsicologia.es, 5 elpsicologovirtual.com, 6 psicologiaymente.com (ranking), 7 unobravo.com, 8 mariancuestapsicologia.com, 9 tuespaciodecalma.es. Con AI Overview y preguntas relacionadas sobre precio.

Misma keyword, móvil: 1 topdoctors.es, 2 sinapsispsicologia.es, 3 online.psicologosmadrid-ipsia.com, 4 topdoctors.es, 5 nbformacion.com, 6 mdopsicologia.com (página de TEPT), 7 garciazubietapsicologa.com, 8 psicologiacapia.com, 9 arteagapsicologia.com.

«psicóloga trauma online», escritorio: 1 mdopsicologia.com, 2 turefugiopsicologia.com, 3 psicologiaymente.com (ranking), 4 elpsicologovirtual.com, 5 saveapsicologia.com.

hugofilippe.com: fuera de las 50 primeras posiciones en escritorio para «psicólogo online trauma».

## Landing /psicologo-online-trauma/

- Indexada: primer resultado de `site:hugofilippe.com trauma`. Google muestra el título «Psicólogo Online Especialista en Trauma», distinto del `<title>` actual.
- Versión reconstruida sin publicar a 10/12: title, H1 y H2 idénticos a la línea base del 08/12.
- Schema duplicado: el bloque `WebPage`/`MedicalWebPage` + `BreadcrumbList` + `Service` aparece dos veces con texto idéntico, una en `<head>` (Schema Pro) y otra pegada en el cuerpo de la página.
- Primer párrafo bajo el H1: «Intervención psicológica para procesar las huellas del pasado y recuperar la serenidad.» Los competidores abren con la persona y el problema en primera o segunda persona.

## Clúster interno

| URL | Palabras | Enlaces a la landing en el cuerpo (posición aproximada en el texto) |
|---|---|---|
| /trauma-relacional/ | 4.832 | 4 (12 %, 31 %, 86 %, CTA final) |
| /las-heridas-de-la-infancia-el-trauma-y-su-huella/ | 5.105 | 0 (solo menú) |
| /como-superar-un-trauma/ | 2.953 | 3 (6 %, 27 %, CTA final) |
| /terapia-para-traumas/ | 2.924 | 3 (9 %, 30 %, CTA final) |
| /trauma-de-apego/ | 3.342 | 2 (8 %, CTA final) |
| /trauma-familiar/ | 2.755 | 1 (7 %) |
| /traumas-infantiles-edad-adulta/ | 2.573 | 2 (7 %, 78 %) |

Los 7 artículos tienen title e intención informativa; la landing, comercial.

## Ranking de Psicología y Mente

«Psicólogo online de traumas: los 19 mejores» lista 22 perfiles del directorio de Psicología y Mente; hugofilippe.com no figura. Tres competidores (mdopsicologia.com, elpsicologovirtual.com, sinapsispsicologia.es) tienen perfil con enlace a su web.

## Backlinks de la competencia

Lista completa y clasificada: `2026-12-10-competencia-trauma-kwe.csv` (50 enlaces, 45 dominios de origen).

| Competidor | Dominios de referencia | Con autoridad editorial |
|---|---|---|
| turefugiopsicologia.com | 4 | 0 |
| mdopsicologia.com | 2 | 0 |
| mariabernardopsicologia.com | 8 | 5 (El País, El Confidencial, Diario de Sevilla, Educación 3.0, Genial.guru) |
| lauratorrespsicologia.es | 3 | 3 entrevistas (posible patrocinio) |
| elpsicologovirtual.com | 11 | 0 (9 de redes de patrocinados) |
| sinapsispsicologia.es | 14 | 1 (cerdanyola.cat) |
| garciazubietapsicologa.com | 7 | 0 (5 de redes de patrocinados) |
| arteagapsicologia.com | 1 | 0 |

La clasificación es manual, por dominio y URL, sin métricas.
