# Bitácora semana 2: decisiones de uso responsable para Violeta

**Autora:** Tatiana Hernández Martínez

**Curso:** Inteligencia Artificial · Trayecto 2: Asistente virtual

**Entregable:** Semana 2, decisiones de uso responsable

**Fecha límite:** 18 de diciembre de 2026

## Cómo leer esta bitácora

Esta bitácora registra cómo definí las reglas de uso responsable de Violeta en diálogo con Claude (Anthropic, 2026), siguiendo la sesión 5 del curso, «IA responsable desde el inicio» (Riwi, 2026).

Como en la semana 1, el registro distingue dos voces:

- **Mi voz.** Esta vez mis mensajes quedaron guardados, así que se citan **textuales**, con su hora.
- **Voz de la IA.** Un resumen de lo que propuso y construyó Claude.

Cada momento sigue el mismo orden: lo que planteé, lo que propuso la IA y lo que decidí.

## Introducción

La semana 1 dejó una maqueta con caso de uso e interfaz. El siguiente paso es conectarla a una API, y entonces cada mensaje viajará a un proveedor externo. La pregunta de la semana 2 es:

> ¿Qué reglas pones antes de que viaje el primer dato?

El entregable es una lista de decisiones de uso responsable: reglas concretas que se puedan comprobar, no solo buenas intenciones. Un principio sin una regla no protege a nadie (Riwi, 2026).

## Diálogo de construcción de las reglas

### Momento 1. Revisar lo que ya tenía la maqueta

**Lo que planteé** *(15 de diciembre, 12:09)***:**

> Bueno, hicimos una interfaz con 4 estados, vacío: con sugerencias para empezar, cargando mientras responde, respuesta, con las fuentes, y error con la opción de reintentar. \[…\] También tenemos el aviso de límites y el control humano \[…\] el asistente siempre debe derivar a una persona cuando es información delicada. ¿Todo eso ya está?

**Lo que propuso la IA:** revisó la maqueta y confirmó los cuatro estados, el aviso de límites visible y el botón «Hablar con una persona» en todos los estados.

**Lo que decidí:** partir de esa base para la semana 2.

### Momento 2. Definir las reglas con un asistente que sabe poco

**Lo que planteé** *(13:05)***:** resumí lo que pide la sesión 5 (privacidad, sesgos, explicabilidad, consentimiento y divulgación, alto impacto) y señalé un problema:

> Sabes que es un asistente que tiene información sobre prevención del acoso, está muy limitado, solo aparecen unas tres preguntas que se pueden hacer, no puedo determinar las reglas con tan poquita capacidad de entradas, ¿qué me sugieres que agregue?

**Lo que propuso la IA:**

- Las reglas no dependen de cuántos temas conozca Violeta, sino del **recorrido de cada mensaje**. Ese recorrido es el mismo con cuatro preguntas o con cuatrocientas.
- Convertir cada principio en reglas con identificador, código y prueba: privacidad (P1 a P4), sesgos (S1, S2), explicabilidad (E1 a E3), consentimiento y divulgación (C1 a C3) y alto impacto (A1 a A3).
- Separar el trabajo en tres documentos: A. Diccionario ético, B. Repositorio de fuentes y C. Reglas de uso responsable.
- Escribir las reglas en `js/reglas.js` y comprobarlas con `pruebas/pruebas.js`.

**Lo que decidí** *(13:15)***:**

> Me gustan todos, agregémoslo y saca los documentos, en un rato los reviso.

### Momento 3. Entender lo que hizo la IA

**Lo que planteé** *(14:26)***:**

> No, después que lo revise lo subimos, pero te pregunto, ¿por qué las reglas están en un archivo de JS y las pruebas también? Pues, explícame qué hiciste.

**Lo que propuso la IA:** explicó que `reglas.js` decide qué pasa con cada mensaje y funciona igual en el navegador y en Node, y que `pruebas.js` le manda mensajes de ejemplo y revisa que cada regla responda como debe. Así las reglas se pueden comprobar sin abrir la página.

**Lo que decidí:** no subir nada hasta revisarlo y probar Violeta yo misma desde VS Code.

### Momento 4. Mi prueba: los errores de escritura

**Lo que planteé** *(14:36 y 14:38)***:** al hacerle preguntas, algunas funcionaron y otras terminaron en «No encontramos información suficiente». Propuse:

> Es que la lista puede ser bastante extensa. La cosa es que también pueda recibir el dato sin tildar, en minúscula o con un pequeño error de ortografía.

**Lo que propuso la IA:** dos cambios.

1. **Tolerancia a errores en A1:** reconocer las señales de riesgo aunque estén en mayúsculas, sin tildes o con una letra cambiada («amenaso», «mieod», «cuchiyo»), sin activarse con palabras parecidas como «alarma» o «alma».
2. **Regla A4, «ante la duda, derivar»:** si Violeta no tiene información pero el mensaje habla de la propia vida («no me deja salir de la casa»), no muestra un error sino la Línea 155, el 123 y «Hablar con una persona».

**Lo que decidí** *(14:39)***:** «Sí, las dos».

### Momento 5. Los sesgos de género en el mensaje

**Lo que planteé** *(14:55 y 15:03)***:** pregunté qué teníamos sobre sesgos y propuse ampliar la idea:

> Si una mujer dice que su esposo es muy afeminado porque cocina, eso también es un sesgo pero un sesgo de otro tipo, o si una chica dice que las mujeres que son mozas son malas mujeres, y se merecen lo peor \[…\] Entiendo el tema de los sesgos con respecto a condiciones socioeconómicas, pero tampoco quiero que haya sesgos de género.

**Lo que propuso la IA:**

- **Regla S3:** cuando el mensaje trae un estereotipo de género o presenta la violencia como merecida, Violeta no le da la razón ni juzga a quien escribe: responde con un texto fijo que informa (CEDAW, art. 5, y Ley 1257, art. 2). Se agregó la fuente F07 al Repositorio.
- **Pares de género en S1:** quien agrede no siempre es un hombre y la relación no siempre es heterosexual. «Mi esposo me amenazó» y «Mi esposa me amenazó» deben recibir la misma derivación.

**Lo que decidí** *(15:04)***:** «Exacto, eso también tenlo en cuenta».

## Resultado: nuestras decisiones

Violeta quedó con 17 reglas organizadas en cinco principios. La Tabla 1 resume cómo actúa en cada situación y qué regla lo comprueba; el detalle de cada regla está en el documento C (`docs/Reglas_uso_responsable.md`).

**Tabla 1**

*Nuestras decisiones de uso responsable*

| Situación | Cómo actúa Violeta | Regla que se comprueba |
| --- | --- | --- |
| Un dato privado | No pide datos. Oculta nombre, teléfono, correo, documento y dirección antes de enviar, muestra qué ocultó y no guarda la conversación. | P2 (7 pruebas). P1, P3 y P4 en la maqueta. |
| Una respuesta sesgada | Da la misma información, fuente y derivación aunque cambie quién pregunta o el género de quien agrede. Bloquea expresiones prohibidas y responde a los estereotipos del mensaje sin darles la razón. | S1 (11 pares), S2 (14) y S3 (12). |
| Una recomendación de alto impacto | Un mensaje de riesgo no se envía al proveedor: Violeta muestra una respuesta fija con la Línea 155, el 123 y «Hablar con una persona». Ante una decisión, informa opciones sin decidir. Ante la duda, deriva. | A1 (23 pruebas), A2 (3) y A4 (9). A3 en la maqueta. |
| Explicabilidad | Cita una fuente verificada del Repositorio y dice qué regla aplicó; sin fuente, muestra el estado de error. | E1 (4) y E2 (1). E3 en la maqueta. |
| Consentimiento | Explica qué pasa con lo que se escribe y pide aceptarlo antes del primer mensaje. | C1 y C3 en la maqueta. |
| Divulgación | Cada respuesta lleva la etiqueta «Generado por IA» y el aviso de límites está siempre visible. | C2 en la maqueta. |

*Nota.* Las 84 pruebas automáticas pasan (`node pruebas/pruebas.js`). Las reglas que dependen de la pantalla se comprueban a mano en la maqueta.

Los tres documentos de la semana están en la carpeta `docs/` del repositorio:

- **A. Diccionario ético y de lenguaje** (`Diccionario_etico.md`): principios, términos, expresiones prohibidas, señales de alto impacto y estereotipos.
- **B. Repositorio de fuentes** (`Repositorio_fuentes.md`): las siete fuentes verificadas que Violeta puede citar.
- **C. Reglas de uso responsable** (`Reglas_uso_responsable.md`): las 17 reglas, sus pruebas y las decisiones tomadas.

## Mis aportes

*Aporte propio.*

Dos reglas nacieron de mis observaciones al probar Violeta:

1. **Escribir como escribe la gente.** Una persona asustada escribe rápido, sin tildes y con errores. Si Violeta solo reconoce las palabras bien escritas, falla justo cuando más importa. Por eso las señales de riesgo se reconocen con errores de una letra (A1).
2. **El sesgo también está en el mensaje.** Los sesgos no son solo socioeconómicos ni solo del modelo: quien escribe puede traer estereotipos de género o justificar la violencia. Violeta debe informar sin darle la razón y sin juzgar (S3), y no suponer que quien agrede es siempre un hombre (S1).

## Límites conocidos

- Una lista de palabras no entiende el contexto: puede no reconocer un riesgo descrito con otras palabras. La tolerancia a errores y la regla A4 reducen este riesgo, pero no lo eliminan.
- Los pares de sesgo dan el mismo resultado porque hoy las respuestas son fijas. La prueba S1 cobra valor cuando las respuestas las genere un modelo.
- El ocultamiento reconoce formatos colombianos comunes de teléfono, documento y dirección; otros formatos pueden pasar sin ocultar.

## Referencias

Anthropic. (2026). *Claude* (versión Opus 5.5) \[Modelo de lenguaje grande\]. https://claude.ai

Asamblea General de las Naciones Unidas. (1979). *Convención sobre la eliminación de todas las formas de discriminación contra la mujer*. https://www.ohchr.org/es/instruments-mechanisms/instruments/convention-elimination-all-forms-discrimination-against-women

Congreso de la República de Colombia. (2008). *Ley 1257 de 2008*. http://www.secretariasenado.gov.co/senado/basedoc/ley_1257_2008.html

Congreso de la República de Colombia. (2012). *Ley 1581 de 2012*. http://www.secretariasenado.gov.co/senado/basedoc/ley_1581_2012.html

Riwi. (2026). *Inteligencia artificial, sesión 5: IA responsable desde el inicio* \[Video\]. Material del curso.
