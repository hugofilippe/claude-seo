# Content brief (modo mejora) · «psicólogo online trauma»

**URL:** https://hugofilippe.com/psicologo-online-trauma/ · **Fecha de datos:** 10/12/2026 · **Encargo:** Buzón, CSGO / CoS → Code, plazo 19/12/2026

## 0. Fuentes y límites

| Fuente | Uso | Límite |
|---|---|---|
| SerpApi `search` (google.es, gl=es, hl=es, escritorio y móvil, 5 páginas) | Top 10, PAA, búsquedas relacionadas | Foto de un solo día; posiciones personalizadas excluidas |
| SerpApi `extract` (1 crédito/página) | Lectura de 8 páginas competidoras; los dominios de la competencia devuelven 403 desde el contenedor | elpsicologovirtual.com falló 3 veces (0 créditos): queda sin leer |
| fetch_page + parse_html (repo claude-seo) | Landing de hugofilippe: 2.819 palabras, H2/H3, conteo de términos | Versión publicada; la reconstrucción pendiente de publicar queda fuera |
| Keywords Everywhere | Sin volumen para España: la herramienta admite solo países anglófonos o global y rechaza "" como país vacío | Prioridades por SERP y PAA, sin cifras de volumen |
| GSC | Pendiente del CoS (12/12) | Consultas reales de la landing por confirmar |

Recuento de palabras exacto disponible solo para lauratorrespsicologia.es (≈350) y mariancuestapsicologia.com (≈500); el resto se leyó sin medir longitud limpia. Por eso omito la puntuación /40 del formato estándar del skill: daría una cifra inventada.

## 1. Intención de búsqueda

Transaccional-local con fase informativa previa: 8 de 9 resultados orgánicos en escritorio son páginas de servicio de consultas pequeñas (turefugio, mdo, María Bernardo, Laura Torres, elpsicologovirtual, Marián Cuesta, tuespaciodecalma) más un ranking (Psicología y Mente) y una plataforma (Unobravo). En móvil entran Top Doctors (×2), Ipsia, nbformación y Sinapsis. Formato ganador: landing de servicio con bloque informativo (qué es, síntomas, tipos), método, precio y FAQ. **Confianza: alta.**

## 2. Lo que la landing ya hace mejor que el top 10 (conservar)

- Profundidad: 2.819 palabras frente a 350-500 de las landings más finas del top 10.
- Tipología propia (acontecimiento puntual, trauma relacional infantil, relacional adulto) y 4 fases de trabajo con nombre.
- Precio visible (75 €/50 min), FAQ de 7 preguntas, trayectoria desde 2013, colegiación COP Madrid, menciones a CIE-11, Herman y guías internacionales.
- Comparativa honesta de enfoques (EMDR, TCC-FT, IFS) dentro de la FAQ.

## 3. Huecos frente al top 10 (secciones, entidades, preguntas)

### 3.1 Preguntas (PAA de la SERP y FAQ de competidores) ausentes en la landing

| Pregunta | Dónde aparece | Estado en la landing |
|---|---|---|
| ¿Cómo sé si tengo un trauma? / ¿Cómo saber si tienes un trauma emocional? | PAA + FAQ de competidores | Ausente (0 coincidencias) |
| ¿Cuánto dura la terapia del trauma? | turefugio («Cuánto dura») y otros | Ausente; solo duración de sesión |
| ¿Se puede trabajar un trauma de hace muchos años? | FAQ de competidores | Ausente |
| ¿Tengo que contarlo todo el primer día? | FAQ de competidores | Parcial («y si hablar del pasado me hace sentir peor») |
| ¿Qué terapias existen para superar los traumas? | PAA | Parcial (FAQ «qué terapia»); falta respuesta directa de 40-60 palabras |
| Precio (varias variantes) | PAA | Cubierto |
| ¿Dónde hablar con un psicólogo gratis? | PAA | Ausente; decisión de negocio de Hugo (ver 3.3) |

### 3.2 Secciones y entidades

| Elemento | Competencia | Landing | Recomendación |
|---|---|---|---|
| Síntomas por planos (emocional, físico, cognitivo, conductual) | Patrón repetido | Lista de signos sin agrupar; «insomnio» y «culpa» = 0 | Agrupar por planos y añadir sueño, culpa, hipervigilancia |
| Bloque «para quién» en lista | Patrón repetido | Ausente | Checklist de 5-7 situaciones |
| Tipos: TEPT, duelo traumático, violencia, accidentes | Patrón repetido (T/t) | TEPT sin tipo propio | Ampliar la tipología con TEPT/TEPT-C y duelo traumático |
| Objetivos o cambios esperables de la terapia | turefugio («objetivos») | Ausente | Lista breve, sin promesas de resultado |
| Evidencia de eficacia (OMS, estudios) | PyM cita la OMS | eficaz/efectiv/estudio/evidencia = 0 | Párrafo con 2-3 citas PubMed: terapia online para TEPT y terapia psicodinámica para trauma |
| Primer párrafo concreto | Competencia abre con qué se trata y para quién | Abstracto | Reescribir con keyword, quién, cómo y desde cuándo |
| Entidades: OMS, CIE-11, TEPT complejo, apego, disociación, Herman | Varias | CIE-11 ×1, Herman ×1 | Mantener y añadir OMS y TEPT complejo |

### 3.3 Decisión de negocio (para Hugo, sin recomendación cerrada)

Primer contacto gratuito en la competencia: María Bernardo 30 min gratis (sesión 50 €), Savea 15-20 min gratis, García Zubieta 70 € y turefugio menciona gratuidad. La landing cobra la primera entrevista a 75 €. **Especulación:** una llamada breve gratuita podría responder a la PAA «gratis» y bajar fricción; depende del modelo clínico de Hugo.

### 3.4 Técnico

- JSON-LD duplicado idéntico (Schema Pro en head + pegado en body): eliminar la copia del body.
- Enlace interno ausente desde /las-heridas-de-la-infancia-el-trauma-y-su-huella/ hacia la landing.

## 4. Esquema propuesto (orden y extensión orientativa)

H1: **Psicólogo online especialista en trauma** (sin cambio). Slug actual se mantiene.

1. Intro concreta (120-150 palabras): keyword en la primera frase, enfoque psicodinámico-relacional, online por videollamada, desde 2013.
2. H2 ¿Qué es el trauma psicológico? (conservar; añadir OMS/CIE-11 y TEPT complejo) · 250 palabras · objetivo fragmento destacado: definición de 40-50 palabras.
3. H2 ¿Cómo saber si tienes un trauma? Síntomas por planos · 300 palabras · lista agrupada (fragmento destacado tipo lista).
4. H2 ¿Para quién es esta terapia? · checklist 5-7 puntos · 120 palabras.
5. H2 Psicólogo especialista en traumas, adaptado a cada situación (conservar las 3 H3 y añadir H3 TEPT y duelo traumático) · 450 palabras.
6. H2 Cómo se trabaja la terapia para el trauma online (conservar 4 fases) + H3 Qué cambia con la terapia (objetivos) · 450 palabras.
7. H2 ¿Funciona la terapia online para el trauma? Evidencia · 200 palabras con 2-3 citas PubMed verificadas.
8. H2 Mi trayectoria (conservar).
9. H2 Lo que cuentan… (conservar).
10. H2 Dudas frecuentes: 7 actuales + «¿Cómo sé si tengo un trauma?» (si no se resuelve en el H2 3), «¿Cuánto dura la terapia?», «¿Se puede trabajar un trauma de hace años?», «¿Tengo que contarlo todo el primer día?». Respuestas de 40-60 palabras; JSON-LD FAQ copiado literal del HTML visible.
11. H2 Reservar la primera entrevista (conservar).

Extensión final estimada: 3.300-3.600 palabras. **Confianza: media** (estimación propia a partir de los bloques añadidos).

## 5. Meta tags

| Elemento | Actual | Propuesta |
|---|---|---|
| Title | Psicólogo online especialista en trauma \| Desde 2013 (52 caracteres) | Mantener; Google ya lo muestra casi literal |
| Meta description | n/d en este análisis | Terapia online para el trauma complejo, relacional e infantil con psicólogo sanitario colegiado desde 2013. Primera entrevista por videollamada. (144 caracteres) |

## 6. Ángulo propio (information gain)

Lo que ningún competidor leído ofrece: tipología relacional (infantil/adulto) con fases de trabajo nombradas y una lectura psicodinámica del trauma. Reforzarlo con un ejemplo clínico anonimizado o compuesto de cómo se manifiesta el trauma relacional adulto en la consulta. **Sugerencia mía.**

**Regla de relevancia:** Hugo trabaja con enfoque psicodinámico; queda fuera cualquier sección que presente EMDR como práctica propia. La mención comparativa actual en la FAQ es correcta.

## 7. E-E-A-T

Mantener colegiación COP, años de práctica y testimonios; añadir firma con número de colegiado junto al bloque de evidencia y fecha de revisión visible.

## 8. Enlaces internos (3-5)

/trauma-relacional/ · /trauma-de-apego/ · /traumas-infantiles-edad-adulta/ · /las-heridas-de-la-infancia-el-trauma-y-su-huella/ (añadir enlace de vuelta) · /terapia-para-traumas/ (vigilar canibalización cuando llegue GSC).

## 9. Confianza global

Alta en huecos de preguntas y secciones (datos directos de SERP y páginas leídas); media en extensiones y orden; baja en el impacto del primer contacto gratuito (especulación). Falta: elpsicologovirtual sin leer, volumen de búsqueda para España, datos GSC.
