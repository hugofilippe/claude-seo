# Paso 0 de la estrategia de trauma: Googlebot e indexación (13/12/2026)

## Prueba de Googlebot en la landing /psicologo-online-trauma/

| Agente | HTML | Texto sin scripts | H2 | robots | canonical |
|---|---|---|---|---|---|
| Navegador (Chrome escritorio) | 893.011 bytes | 3.232 palabras | 8 | index, follow | a sí misma |
| Googlebot escritorio | 893.011 bytes | 3.232 palabras | 8 | index, follow | a sí misma |
| Googlebot smartphone | 896.574 bytes | 3.232 palabras | 8 | index, follow | a sí misma |

Renderizado en Chromium sin interfaz con UA de Googlebot: 2.269 palabras visibles en escritorio y 2.260 en móvil (el resto queda en desplegables, menú y pie), 8 H2 en ambos. Sin diferencias entre escritorio y móvil ni entre navegador y Googlebot: el plugin anticopia y Debloat quedan descartados como causa de que Google vea menos contenido (confianza alta en el HTML servido; media en el renderizado, que aproxima el de Google sin replicarlo). robots.txt devuelve 200 vacío (todo permitido, sin línea Sitemap). Fuera de alcance: cdn.trustindex.io y lh3.googleusercontent.com bloqueados en la red de Code (reseñas).

Dato lateral: 893 KB de HTML es un peso alto para una landing; lo cubre el /seo technical del 19/12.

## Indexación de las URL de trauma (sitemap + `site:`, SerpApi, google.es, 13/12)

| URL | lastmod sitemap | En `site:` | Estado técnico (Googlebot) | Impresiones GSC sep-nov |
|---|---|---|---|---|
| /psicologo-online-trauma/ | 17/11/2026 | Sí | 200, index, canonical propio | 2.788 |
| /trauma-relacional/ | 09/09/2026 | Sí | 200, index, canonical propio, 5.382 palabras | 146 |
| /las-heridas-de-la-infancia-el-trauma-y-su-huella/ | 24/08/2023 | Sí (10/12) | n/c | 2 |
| /la-disociacion-de-la-realidad/ | 24/02/2025 | Sí (10/12) | n/c | n/d |
| /traumas-infantiles-edad-adulta/ | 06/07/2026 | **No** | 200, index, canonical propio, 3.123 palabras | 13 |
| /trauma-familiar/ | 24/08/2026 | **No** | 200, index, canonical propio, 3.304 palabras | 1 |
| /trauma-de-apego/ | 24/08/2026 | **No** | 200, index, canonical propio, 3.892 palabras | 0 (ausente del cruce) |
| /como-superar-un-trauma/ | 05/09/2026 | **No** | 200, index, canonical propio, 3.505 palabras | 5 |
| /terapia-para-traumas/ | 05/09/2026 | **No** | 200, index, canonical propio, 3.477 palabras | 7 |
| /negligencia-emocional/ | 08/08/2026 | **No** | 200, index, canonical propio, 3.412 palabras | n/d |

Control: `site:hugofilippe.com/trauma-relacional/` devuelve la URL, así que la consulta funciona.

## Lectura

- 6 de los 10 contenidos de trauma, todos publicados entre julio y septiembre de 2026, no aparecen en `site:` pese a ser indexables técnicamente. Cuatro tuvieron impresiones en GSC entre septiembre y noviembre: estuvieron indexados y probablemente han salido del índice (inferencia; `site:` es orientativo y Google no lo garantiza como exhaustivo).
- Encaja con las 79 páginas sin indexar de GSC (08/12) y con la percepción de Hugo de que Google ignora lo publicado.
- Cuando Google rastrea páginas técnicamente correctas y decide no indexarlas, el estado habitual en GSC es «Rastreada: actualmente sin indexar», asociado a valor añadido percibido bajo, solapamiento entre páginas o señales de calidad del sitio. Hipótesis a confirmar: solapamiento temático entre trauma de apego, traumas infantiles, heridas de la infancia, trauma relacional y trauma familiar, publicados en 10 semanas.

## Siguiente prueba (CoS, con navegador)

Inspección de URL en GSC de las 6 URL marcadas «No»: estado exacto («Rastreada: actualmente sin indexar», «Descubierta: actualmente sin indexar», duplicada con otra canónica), fecha del último rastreo y canónica elegida por Google. Más el informe de Páginas filtrado por esas URL.

Gasto: 7 créditos de SerpApi.
