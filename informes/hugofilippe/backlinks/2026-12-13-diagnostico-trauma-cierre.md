# Diagnóstico del clúster de trauma: cierre (13/12/2026)

Completa `2026-12-10-diagnostico-trauma-hallazgos.md` con el cruce GSC consulta × URL que el CoS entregó el 13/12 (Search Console, España, 01/09-30/11/2026).

## Corrección al informe del 10/12

La versión reconstruida de /psicologo-online-trauma/ está publicada (Hugo, 13/12). La línea base de drift del 08/12 ya fotografía esa versión; el hallazgo «reconstruida sin publicar» era erróneo. El título que muestra Google («Psicólogo Online Especialista en Trauma») es una reescritura habitual del `<title>` (recorta «| Desde 2013»), sin indicio de versión antigua.

## Descartadas

| Causa | Evidencia | Confianza |
|---|---|---|
| Canibalización | La landing recibe 2.788 de 2.960 impresiones de consultas con «trauma» (94 %); «psicóloga trauma online» (610), «psicologo online trauma» (633) y «terapia trauma online» (204) van al 100 % a la landing; /trauma-relacional/ capta consultas informativas propias | Alta |
| Indexación | Primer resultado de `site:hugofilippe.com trauma`; recibe impresiones | Alta |

## Causas por peso (hipótesis)

1. **Autoridad temática y confianza en un tema YMYL concentradas en narcisismo.** Evidencia: con el mismo sitio y el mismo tipo de landing, /psicologo-abuso-narcisista/ está 8.ª en escritorio (SerpApi, 10/12), mientras la de trauma lleva meses en 30-40 (posición media 39,5 sep-nov; 1 clic en 3 meses). El clúster de trauma tiene 7 artículos enlazados a la landing, así que la diferencia apunta a señales externas y de reputación más que a enlazado interno. Confianza media.
2. **Debilidad del sitio en escritorio.** Evidencia: GSC del sitio a 08/12, posición media 19,14 en escritorio frente a 7,12 en móvil; la landing queda fuera del top 50 en escritorio (SerpApi, 10/12). Causa de fondo sin aislar; la cubre el `/seo technical` del 19/12 (Core Web Vitals en escritorio, plugin anticopia). Confianza baja-media.
3. **Huecos de contenido frente al top 10.** Evidencia: content brief del 10/12: faltan «¿cómo sé si tengo un trauma?», «¿cuánto dura?», «¿trauma de hace años?», síntomas por planos, «para quién», evidencia de eficacia (0 menciones) y tipos TEPT/duelo traumático. La landing es más larga que el top 10, así que pesa la cobertura de intención y la extensión pesa poco. Confianza media.
4. **Presencia externa.** Evidencia: tres competidores del top (mdopsicologia, elpsicologovirtual, sinapsis) aparecen en el ranking de Psicología y Mente con enlace; hugofilippe.com queda fuera. Los perfiles de enlaces de la competencia son modestos (solo María Bernardo tiene medios de autoridad). Backlinks propios sin medir por decisión de Hugo. Confianza baja.
5. **Detalles técnicos de la landing.** Schema duplicado (head y body) y primer párrafo abstracto. Peso bajo en ranking; ya en T017 (18/12). Confianza media en el defecto, baja en su impacto.

## Cambios propuestos a partir de los análisis

| Cambio | Causa | Estado |
|---|---|---|
| Quitar el schema del body, reescribir el primer párrafo, enlace desde /las-heridas…/ | 5 | En T017, 18/12 |
| Añadir las secciones y preguntas del content brief | 3 | Propuesta; decide Hugo |
| Bloque de evidencia con citas PubMed y firma con número de colegiado | 1 y 3 | Propuesta |
| Valorar perfil en el directorio de Psicología y Mente y menciones en medios (agente de backlinks) | 1 y 4 | Decisión de Hugo; coste desconocido (especulación sobre el efecto) |
| Revisión técnica de escritorio | 2 | `/seo technical`, 19/12 |
| `/seo drift compare` de la landing | Medición | 21 días después de aplicar T017 |

Límites: SERP de un solo día; sin Moz ni Bing; volumen de Keywords Everywhere sin cobertura para España.
