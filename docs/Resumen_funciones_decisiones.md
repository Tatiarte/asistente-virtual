# Violeta: resumen de funciones y decisiones

**Autora:** Tatiana Hernández Martínez

**Curso:** Inteligencia Artificial · Trayecto 2: Asistente virtual

**Fecha límite:** 18 de diciembre de 2026

Violeta es un asistente virtual informativo sobre prevención e identificación temprana de violencias basadas en género (VBG), pensado para comunidades populares, preuniversitarios populares y espacios de movimiento social con perspectiva de género. No diagnostica relaciones, no emite determinaciones jurídicas ni etiqueta a personas: informa con fuentes y deriva a una persona cuando la situación lo requiere.

## Funciones

| Función | Qué hace |
| --- | --- |
| Una sola pantalla conversacional | Cuatro estados: vacío (con preguntas sugeridas), cargando, respuesta con fuente y error con opción de reintentar. |
| Respuestas con fuente | Cada respuesta muestra su fuente verificada: documento, institución, año y enlace. |
| Respuestas redactadas por un modelo | Las respuestas informativas las redacta un modelo de lenguaje por OpenRouter, solo a partir de la fuente verificada. |
| Respuestas fijas escritas por personas | Situaciones de riesgo, preguntas de decisión y estereotipos en el mensaje reciben un texto fijo que el modelo no improvisa. |
| Hablar con una persona | Botón visible en todos los estados, con la Línea 155 y la Línea 123. |
| Historial | Las consultas de la sesión, solo en el navegador de quien consulta. |

## Uso por varios usuarios

- **Sin cuentas ni base de datos.** Violeta no pide registro ni datos personales (regla P1). La conversación de cada persona vive solo en su navegador y se borra al cerrar la página (P4), así que las conversaciones de distintas personas nunca se mezclan ni quedan guardadas.
- **Cada consulta viaja sola.** Al modelo solo llega el texto de la consulta actual, ya sin datos personales (P2 y P3), sin identificadores de la persona ni del dispositivo.
- **La clave del proveedor no está en la página.** Vive en una función de servidor de Netlify. Ninguna persona usuaria puede verla ni gastarla desde su navegador.
- **Costo según el número de personas.** La calculadora de Violeta (`calculadora.html`) estima el costo para 100, 1.000 y 10.000 consultas al mes frente a un presupuesto de USD 25. La entidad que publica a Violeta cubre el gasto; quien consulta nunca paga.
- **Si se llega al tope, Violeta no se apaga.** Las respuestas fijas no usan el modelo y siguen funcionando, y si el modelo no responde se muestra la respuesta revisada por personas.

## Aviso de que se está usando IA

- **Consentimiento antes de empezar** (C1). Antes del primer mensaje, Violeta explica qué pasa con lo que se escribe y pide aceptarlo.
- **Aviso permanente** (C2). Siempre visible: «Soy un asistente de inteligencia artificial. Puedo cometer errores o proporcionar información incompleta. Verifica siempre las fuentes. No sustituyo el acompañamiento profesional o institucional».
- **Etiqueta en cada respuesta.** «Generado por IA», con el nombre del modelo, cuando la redacta el modelo; «Respuesta fija, escrita por personas» cuando no.
- **Regla aplicada a la vista** (E3). Cada respuesta dice qué regla se aplicó, por ejemplo «A1 · Tema de alto impacto: derivación a una persona».

## Medidas para que el asistente no presente datos inventados como hechos

1. **Sin fuente no hay respuesta** (E1). Si la pregunta no tiene una fuente verificada en el Repositorio, Violeta no le pregunta al modelo y muestra el estado de error: «No encontramos información suficiente…».
2. **El modelo solo redacta a partir de la fuente.** Recibe la información verificada y la instrucción de usar únicamente esa información, sin agregar ejemplos, datos ni interpretaciones propias.
3. **La fuente la pone la aplicación, no el modelo** (E2). Si el modelo escribe una fuente, se elimina; la que se muestra viene del Repositorio verificado. Así el modelo no puede inventar una ley ni un autor en la referencia.
4. **Filtro de lenguaje** (S2). Si la redacción del modelo usa una expresión prohibida («eso es normal», «deberías»), no se muestra y aparece la respuesta revisada por personas.
5. **Los temas delicados no pasan por el modelo** (A1, A2, A4, S3). Riesgo, decisiones, estereotipos y situaciones personales reciben textos fijos escritos por personas, y los mensajes de riesgo nunca salen del navegador.
6. **Pruebas automáticas.** 92 casos de prueba comprueban estas reglas (`node pruebas/pruebas.js`), incluidas las de la conexión con el modelo.

## Conexión con OpenRouter y versión publicada

La versión publicada es una **demostración para el curso**: usa un modelo gratuito por OpenRouter y se prueba con preguntas de ejemplo, sin datos reales. En la matriz de selección (`docs/Matriz_proveedor.md`), la opción elegida para las comunidades es un **servidor propio** con Ministral 3 14B, porque es la única en la que las conversaciones no salen de la organización. La conexión por OpenRouter cumple la consigna del curso; la arquitectura es la misma y solo cambiaría el destino de la función de servidor.

## Límites conocidos

- Las señales de riesgo se detectan con listas de palabras: un riesgo descrito con otras palabras puede no reconocerse. La tolerancia a errores de escritura y la regla A4 («ante la duda, derivar») reducen este riesgo, pero no lo eliminan.
- En las pruebas, los modelos abiertos todavía agregaron ejemplos que no estaban en la fuente. Antes de usar Violeta con comunidades, sus respuestas deben pasar por revisión humana.
- Algunos modelos gratuitos de OpenRouter pueden guardar los mensajes. Por eso la demostración se usa solo con preguntas de ejemplo.

## Documentos relacionados

- `docs/Reglas_uso_responsable.md`: las reglas y sus pruebas.
- `docs/Diccionario_etico.md` y `docs/Repositorio_fuentes.md`: lenguaje y fuentes de Violeta.
- `docs/Matriz_proveedor.md`: la elección del modelo.
- `docs/Bitacora_semana1.md` y `docs/Bitacora_semana2.md`: el proceso de construcción.
