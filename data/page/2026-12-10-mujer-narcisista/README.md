# /seo page · /mujer-narcisista/ en móvil (10/12/2026)

Encargo A2 del Buzón del equipo. Emulación iPhone 13 con Playwright (Chromium), sesión de Claude Code en la nube.

| Archivo | Contenido |
|---|---|
| `01_above_fold.png` | Primera pantalla al cargar |
| `banner1_test_sin_interaccion.png` | Banner 1 al test en blanco sin interacción del usuario (lazyload de WP Rocket retrasado por Debloat) |
| `banner_cookies_tras_primer_toque.png` | Banner de Complianz tras el primer toque (64 % de la pantalla) |
| `con_interaccion_t*.png` | Recorrido con toque y scroll: banners al test (t2, t4, t6) y CTA a la landing de abuso (t1, t3, t5) |
| `realistic_aceptar.json` | Carga y "pulsabilidad" de cada banner/CTA tras recorrido realista |
| `mobile_report.json` | Primer recorrido sin interacción |
| `popup_check.json` | Prueba del pop-up con MailerLite permitido: sin pop-up en ~75 s |
| `mailerlite_forms_134318.jsonp` | Respuesta de MailerLite: `{"data":[]}`, ningún pop-up activo en la cuenta |
| `parsed.json` | Salida de `scripts/parse_html.py` |
| `realistic_check.js`, `popup_check.js` | Scripts usados |

Las capturas con offset vertical pueden no centrar el elemento exacto porque la página cambia de altura al cargar iframes y lazyload.
