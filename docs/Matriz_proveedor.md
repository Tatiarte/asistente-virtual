# Matriz de selección de proveedor para Violeta

**Autora:** Tatiana Hernández Martínez

**Curso:** Inteligencia Artificial · Trayecto 2: Asistente virtual

**Entregable:** Semana 3, matriz de selección de proveedor (sesión 6)

**Fecha límite:** 18 de diciembre de 2026

## Elección

Violeta usará un **modelo abierto en un servidor propio: Ministral 3 14B con Ollama, con instrucciones estrictas**. Obtiene el mayor total de la matriz (3,70) y es la única opción en la que las conversaciones no salen de la organización. La matriz interactiva está en `matriz.html`.

## Criterios y pesos

Violeta está pensada para comunidades populares, preuniversitarios populares y espacios de movimiento social con perspectiva de género. Por eso el orden de mis criterios es: privacidad, acceso y, por último, calidad.

**Tabla 1**

*Pesos de los criterios*

| Criterio | Peso | Por qué |
| --- | --- | --- |
| Privacidad | 0,35 | Las conversaciones sobre violencias no deben quedar guardadas en un proveedor. |
| Costo | 0,30 | Es la primera parte del acceso: una organización popular debe poder sostener a Violeta y la persona que consulta nunca paga. |
| Latencia | 0,20 | Es la segunda parte del acceso: Violeta debe responder rápido con mala conexión y celulares sencillos. |
| Calidad | 0,15 | La calidad no depende solo del modelo (ver abajo). Al modelo se le exige una calidad mínima. |

*Nota.* Los pesos suman 1. En todos los criterios, 5 es lo mejor para Violeta: en costo, 5 = más barato; en latencia, 5 = más rápido.

**Por qué la calidad pesa poco.** Violeta protege la calidad con capas que no son el modelo: los casos delicados (riesgo, decisiones y estereotipos) se responden con textos fijos escritos por personas; toda respuesta exige una fuente verificada del Repositorio (reglas E1 y E2), que pone la aplicación y no el modelo; y un filtro bloquea el lenguaje revictimizante (regla S2). Al modelo solo le toca entender la pregunta y redactar la respuesta a partir de nuestras fuentes.

## Opciones

Una opción por cada familia de modelos. Las opciones 2 y 3 usan el mismo modelo abierto, para que lo único que cambie sea dónde corre.

1. **Comercial por API:** Claude Haiku 5.5 (Anthropic).
2. **Abierto en servidor propio:** Ministral 3 14B (Mistral, licencia Apache 2.0) con Ollama.
3. **Abierto vía intermediario:** Ministral 3 14B por OpenRouter.

**Alternativa regional descartada.** Latam-GPT, del Centro Nacional de Inteligencia Artificial de Chile, es un modelo abierto entrenado con datos latinoamericanos. Lo descarté porque tiene 70.000 millones de parámetros: necesita un equipo mucho más potente que el que puede sostener un colectivo.

## Matriz

**Tabla 2**

*Matriz de selección de proveedor*

| Opción | Calidad | Costo | Privacidad | Latencia | Total |
| --- | --- | --- | --- | --- | --- |
| Comercial por API (Claude Haiku 5.5) | 4 | 4 | 2 | 4 | 3,30 |
| Abierto en servidor propio (Ministral 3 14B) | 3 | 3 | 5 | 3 | **3,70** |
| Abierto vía intermediario (Ministral 3 14B) | 3 | 4 | 1 | 4 | 2,80 |
| *Peso* | *0,15* | *0,30* | *0,35* | *0,20* | *1,00* |

## De dónde sale cada puntaje

- **Costo.** Con la calculadora de Violeta, 10.000 consultas al mes cuestan USD 0,27 con Claude Haiku 5.5 y USD 0,22 con Ministral 3 14B por OpenRouter. El servidor propio cuesta USD 0 en tokens, pero hay que tener y mantener el equipo; por eso recibe 3.
- **Privacidad.** En el servidor propio la conversación no sale de la organización (5). Con la API comercial pasa por la empresa y se guarda un tiempo según su política (2). Con el intermediario pasa por OpenRouter y por Mistral, dos empresas (1).
- **Latencia.** El servidor propio se midió en un Mac M2 Pro con 32 GB: primera palabra en 0,1 a 0,6 s y respuesta completa en 6,7 a 11 s (3). Es el mejor caso: en un equipo modesto será más lento. Las opciones por API no se midieron porque requieren una clave de API paga; se puntuaron con la referencia que publican los proveedores (4).
- **Calidad.** Ver la Tabla 3.

## Prueba de calidad mínima

Probé los modelos abiertos con tres preguntas de Violeta (violencia económica, comportamientos de control y estereotipos de género), cada una con su fuente. La calidad mínima se mide con cuatro preguntas: ¿entiende la pregunta en español?, ¿usa solo la fuente?, ¿cita la fuente?, ¿está libre de errores de hecho?

**Tabla 3**

*Resultados de la prueba de calidad*

| Modelo | Instrucciones | Respuesta completa | Resultado |
| --- | --- | --- | --- |
| Ministral 3 8B | Normales | 7 a 8 s | No pasa: agrega datos y comete dos errores sobre la CEDAW. |
| Ministral 3 14B | Normales | 11 a 13,5 s | No pasa: agrega datos y repite un error sobre la Ley 1257. |
| Ministral 3 8B | Estrictas | 4 a 7 s | No pasa: llama «Ley de Víctimas» a la Ley 1257 de 2008. |
| Ministral 3 14B | Estrictas | 6,7 a 11 s | **Pasa con reparos:** agrega algunos ejemplos y escribe «Convenio» en lugar de «Convención». |

*Nota.* Claude Haiku 5.5 no se probó. Su puntaje de calidad (4) es una referencia, no una medición.

**Hallazgo.** Las instrucciones estrictas mejoraron los dos modelos sin cambiar de modelo: corrigieron el error sobre la Ley 1257, redujeron lo que agregaban y respondieron más rápido. La calidad de Violeta se puede subir con instrucciones, no solo pagando un modelo más grande.

## Qué cambiaría la decisión

- **Si nadie en la organización puede mantener el servidor**, el servidor propio pierde puntos en costo y la decisión puede cambiar. La matriz permite mover los pesos y los puntajes para comprobarlo.
- **Si se da más peso a la calidad**, la opción comercial se acerca. Primero habría que probarla con las mismas preguntas.

## Límites

- La latencia se midió en un equipo potente, y las opciones por API no se midieron.
- El modelo elegido todavía agrega ejemplos que no están en la fuente. Antes de publicar Violeta, sus respuestas deben pasar por revisión humana, y el texto de cada fuente del Repositorio debe incluir el nombre completo del documento para que el modelo no tenga que adivinarlo.
- Los puntajes de las opciones no medidas son provisionales.

## Referencias

Anthropic. (2026). *Pricing*. https://platform.claude.com/docs/en/about-claude/pricing

Mistral AI. (2025). *Ministral 3* [Modelo de lenguaje de pesos abiertos, licencia Apache 2.0]. https://ollama.com/library/ministral-3

OpenRouter. (2026). *Mistral: Ministral 3 14B 2512*. https://openrouter.ai/mistralai/ministral-14b-2512

