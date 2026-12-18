# Bitácora semana 1: construcción dialogada de Violeta

**Autora:** Tatiana Hernández Martínez

**Curso:** Inteligencia Artificial · Trayecto 2: Asistente virtual

**Entregable:** Semana 1, maqueta del asistente

**Fecha límite:** 18 de diciembre de 2026

## Cómo leer esta bitácora

Esta bitácora registra cómo construí el prompt de Violeta en diálogo con una inteligencia artificial generativa (ChatGPT; OpenAI, 2026). El prompt final se usó después para construir la maqueta con Claude (Anthropic, 2026).

El registro distingue dos voces:

- **Mi voz.** Lo que yo planteé, pedí o decidí. Durante el diálogo solo guardé las respuestas de la IA, así que mis planteamientos están **reconstruidos** a partir de lo que la IA retoma de mis mensajes (por ejemplo, «lo que propones» o «estoy de acuerdo con que construyas…»). Las reflexiones que escribí directamente, sin la IA, se marcan como **aporte propio**.
- **Voz de la IA.** Las propuestas de ChatGPT, transcritas sin cambios de contenido.

Cada momento del diálogo sigue el mismo orden: lo que planteé, lo que propuso la IA y lo que decidí.

## Introducción

La pregunta que orienta el proyecto es:

> ¿Qué puede hacer una inteligencia artificial para ayudar a una comunidad que no tiene acceso fácil a conocimientos, herramientas, recursos o acompañamiento institucional relacionados con la Ruta Violeta?

A partir de ella propuse un asistente informativo para el fortalecimiento de procesos comunitarios y la orientación en derechos de las mujeres. Su primera función es facilitar el acceso a información confiable, comprensible y verificable.

## Marco conceptual

*Aporte propio.*

### Asistente virtual

Un asistente virtual es un programa informático que entiende lenguaje natural para responder preguntas, buscar información o automatizar tareas cotidianas. Puede ser informativo, cuando presenta la información ordenada y responde consultas sencillas mediante opciones predeterminadas, o conversacional, cuando comprende preguntas formuladas libremente y responde utilizando IA. Un tercer y cuarto nivel de complejidad serían el asistente pedagógico y el asistente de acompañamiento; un quinto nivel podría ser el asistente de gestión comunitaria.

### Ruta Violeta

La Ruta Violeta es un conjunto de acciones coordinadas entre distintas instancias (instituciones, redes de apoyo y comunidad). Su fin es garantizar la atención y la protección de las personas que han vivido violencias basadas en género y sexuales (VBGS). Busca además que esas personas se estabilicen, se recuperen y recuperen sus derechos. Para lograrlo reúne mecanismos de escucha, orientación, atención, investigación y sanción, que sirven tanto para hechos recientes como pasados y sin importar el lugar donde ocurrieron (Universidad de Antioquia, s.f.).

### Atenuantes lingüísticos

Los atenuantes lingüísticos son importantes para identificar el tono con el que conversan las mujeres y la manera en que Violeta se expresa. Tenerlos en cuenta facilita la comunicación sin perder la voz con criterio.

Una pregunta guía este punto: ¿cómo se relaciona la manera en que hablamos con las posiciones de poder que ocupamos socialmente, particularmente en función del género? Y, de cara al asistente virtual, ¿cómo debe hablar Violeta?

Lakoff (1973) plantea que las formas de hablar no son neutrales: reflejan las posiciones sociales que ocupan las personas y también contribuyen a reproducirlas. Su argumento se basa en una construcción de roles de género en la que a la mujer se le ha socializado históricamente para utilizar un lenguaje menos categórico, con más expresiones de incertidumbre, mitigación y búsqueda de aprobación.

Estas formas de expresarse responden a mecanismos para gestionar las relaciones de poder. Para efectos del asistente virtual, los atenuantes lingüísticos permiten definir los criterios de lenguaje que tendrá Violeta. Así, se convierten en un instrumento de comunicación que aborda la cercanía femenina sin perder la sensación de criterio y rigor (con sus respectivas fuentes) que da confianza para conversar con Violeta.

Al mismo tiempo que los atenuantes lingüísticos marcan la forma de comunicarse de Violeta, también pueden usarse como contenido informativo.

## Diálogo de construcción del prompt

### Momento 1. El concepto de Violeta

**Lo que planteé** *(reconstruido)***:** quería un asistente informativo que reuniera información dispersa sobre derechos de las mujeres y procesos comunitarios, para personas sin acceso fácil a la Ruta Violeta.

**Lo que propuso la IA:**

> **Ruta Violeta.** Conocimiento, orientación y herramientas para construir comunidad.
>
> Un asistente informativo que facilita el acceso a conocimientos sobre derechos de las mujeres, prevención de violencias basadas en género y fortalecimiento de procesos comunitarios.
>
> Su propósito es que una persona pueda: encontrar información que normalmente está dispersa; comprender conceptos relacionados con sus derechos; conocer instituciones y mecanismos de orientación; acceder a recursos para procesos educativos y comunitarios, e identificar cuándo necesita acompañamiento humano.
>
> En esta primera versión priorizaría tres públicos: (1) mujeres que buscan información sobre sus derechos, (2) lideresas y organizaciones comunitarias y (3) personas que participan en procesos sociales y educativos. No necesitamos construir tres asistentes diferentes. Podemos ofrecer distintas puertas de entrada a una misma plataforma.

**Lo que decidí:** mantener el nombre Violeta y el enfoque informativo. Los tres públicos se redujeron después a mujeres y procesos comunitarios (Tabla 8).

### Momento 2. Identidad y personalidad

**Lo que planteé** *(reconstruido)***:** que Violeta fuera cercana y no sonara como una institución que atiende un trámite.

**Lo que propuso la IA:**

> **Nombre:** Violeta. **Naturaleza:** asistente virtual de información y orientación comunitaria. **Propósito:** facilitar el acceso a información, conocimientos y herramientas que contribuyan al fortalecimiento de procesos comunitarios y sociales, con especial atención a los derechos de las mujeres, la prevención de violencias basadas en género y la participación comunitaria.
>
> **Personalidad:** cercana y afectuosa; respetuosa y no autoritaria; pedagógica, sin ser condescendiente; comprensible, sin abusar de tecnicismos; honesta frente a sus limitaciones; cuidadosa con las experiencias de las personas.
>
> Violeta no debe hablar como una funcionaria que está atendiendo un trámite. Debe sentirse como una herramienta de acompañamiento y acceso al conocimiento. Por ejemplo, en lugar de «Seleccione una categoría para continuar», podría decir «¡Hola! Qué bueno tenerte por aquí. Cuéntame, ¿qué te gustaría conocer hoy?».

**Lo que decidí:** acepté la personalidad y le agregué un criterio propio: el uso de los atenuantes lingüísticos (ver Marco conceptual). Ese criterio se convirtió en la sección «Criterios lingüísticos» del prompt final.

### Momento 3. Identidad visual

**Lo que planteé** *(reconstruido)***:** usar una estética anarquista como lenguaje gráfico, colores visuales desde las artes comunitarias y populares.

**Lo que propuso la IA:**

> Quiero separar dos cosas: la estética anarquista que quieres utilizar como lenguaje gráfico y el enfoque conceptual del asistente. No necesitamos incorporar símbolos políticos ni contenido ideológico. Podemos recuperar elementos visuales de las expresiones gráficas comunitarias, la gráfica popular, los carteles de serigrafía, los grabados y las ilustraciones artesanales.
>
> Elementos gráficos para explorar: flores silvestres, aves pequeñas, mariposas y polillas, plantas y ramas, animales de campo, soles, montañas y caminos, e ilustraciones de personas colaborando. La intención es que Violeta transmita tranquilidad, cercanía y confianza.

**Tabla 1**

*Paleta de colores propuesta*

| Color | Uso | Código |
| --- | --- | --- |
| Blanco cálido | Fondo principal | #F8F6F0 |
| Rojo profundo | Botones y acentos | #A92732 |
| Negro carbón | Texto y elementos principales | #242424 |
| Rojo suave | Fondos secundarios | #F0DEDA |
| Gris cálido | Bordes y textos auxiliares | #77736F |

**Lo que decidí:** acepté separar la estética del contenido ideológico y la paleta. Agregué que Violeta no debe parecer una aplicación médica, una entidad gubernamental ni un portal jurídico: quiero que tenga cercanía, que se vea de acceso libre para todas las personas y que tenga la calidez de una publicación comunitaria hecha artesanalmente.

### Momento 4. La pantalla y las herramientas

**Lo que planteé** *(reconstruido)***:** que todo ocurriera en una única pantalla conversacional y que las herramientas para procesos comunitarios hicieran parte de la conversación.

**Lo que propuso la IA:** la composición de la Figura 1.

**Figura 1**

*Esquema conceptual de la única pantalla*

```
┌────────────────────────────────────────────────────┐
│  [Ilustración]  VIOLETA              [Acerca de]   │
│                 Asistente comunitaria              │
├────────────────────────────────────────────────────┤
│                                                    │
│          ¡Hola! Soy Violeta 🌿                     │
│                                                    │
│  Estoy aquí para ayudarte a encontrar              │
│  información, conocer tus derechos y descubrir     │
│  herramientas para fortalecer tu comunidad.        │
│                                                    │
│  ¿Qué te gustaría explorar hoy?                    │
│                                                    │
│  [Conocer mis derechos]                            │
│  [Aprender sobre violencias de género]             │
│  [Encontrar herramientas comunitarias]             │
│  [Consultar rutas de atención]                     │
│                                                    │
│  ┌──────────────────────────────────────────────┐  │
│  │ Escribe aquí lo que quieras consultar...     │  │
│  │                                      [Enviar]│  │
│  └──────────────────────────────────────────────┘  │
│                                                    │
│  ──────────────────────────────────────────────    │
│  Violeta es una IA y puede cometer errores.        │
│  Verifica la información y consulta sus fuentes.   │
│                                                    │
│  [♡ Hablar con una persona]                        │
└────────────────────────────────────────────────────┘
```

*Nota.* Esquema conceptual propuesto por la IA, no el diseño definitivo.

> No pondría demasiadas opciones ni elementos en la pantalla inicial. Quiero que el espacio respire. Las ilustraciones podrían aparecer en los márgenes, en el encabezado o como pequeños detalles alrededor de las respuestas. Cuando se produzca una conversación, el mensaje inicial y las sugerencias pueden dar paso al historial de mensajes.
>
> Las herramientas y guías vivirán dentro de la conversación. Esta decisión me parece importante para diferenciar a Violeta de un chatbot convencional. Por ejemplo, una persona pregunta: «Quiero trabajar con mujeres de mi barrio, pero no sé por dónde empezar». Violeta podría responder: «¡Qué bonita iniciativa! Podemos empezar identificando qué necesidades existen en tu comunidad. Te comparto tres herramientas que pueden ayudarte». Y presentar tres tarjetas (Tabla 2), cada una con un botón «Consultar guía». Esto nos permite incorporar progresivamente una biblioteca de recursos sin cambiar la estructura principal del asistente.

**Tabla 2**

*Herramientas comunitarias propuestas como tarjetas*

| Herramienta | Descripción |
| --- | --- |
| Diagnóstico participativo | Identifica necesidades y problemáticas comunitarias. |
| Guía para encuentros | Orienta la organización de reuniones comunitarias. |
| Mapeo de actores | Permite reconocer organizaciones y personas que trabajan en el territorio. |

**Lo que decidí:** mantener la pantalla única y la regla de que las guías, si aparecen, se muestren dentro de la conversación. Las herramientas comunitarias quedaron fuera del prompt final para no ampliar el alcance de la maqueta.

### Momento 5. Diccionario ético y acompañamiento humano

**Lo que planteé** *(reconstruido)***:** construir un diccionario de términos para Violeta y ofrecer siempre la opción de hablar con una persona.

**Lo que propuso la IA:**

> Esta es una de las ideas que más quiero desarrollar contigo. Propongo que no lo llamemos simplemente diccionario de términos, sino **Diccionario de lenguaje y criterios éticos de Violeta**. Tendría dos funciones.
>
> **A. Función lingüística:** establecer cómo debe comunicarse Violeta (Tabla 3). No significa que ciertas palabras estén prohibidas en todos los contextos. Por ejemplo, «víctima» puede ser un término jurídico necesario. Lo importante es comprender cuándo utilizarlo.
>
> **B. Función ética:** establecer criterios para evaluar las respuestas. Propongo comenzar con estos: (1) no revictimización: evitar expresiones que responsabilicen a las personas por las violencias que experimentan; (2) autonomía: no imponer decisiones ni presentar una única salida; (3) accesibilidad: utilizar lenguaje comprensible; (4) enfoque diferencial: reconocer que las experiencias cambian según las condiciones sociales, económicas, territoriales y culturales; (5) no discriminación: evitar prejuicios y estereotipos; (6) rigor informativo: diferenciar hechos, interpretaciones y recomendaciones; (7) transparencia: reconocer cuando no tiene información suficiente, y (8) dignidad: tratar a las personas con respeto, sin paternalismo.
>
> Este diccionario podría convertirse posteriormente en parte de las instrucciones del modelo de IA. Una precisión: el diccionario no garantizará por sí solo que la IA se comporte éticamente. Necesitaremos también reglas, pruebas de respuestas y mecanismos de revisión humana.

**Tabla 3**

*Función lingüística del diccionario: expresiones que se evitan y se prefieren*

| Evitar | Preferir |
| --- | --- |
| Víctima (como identidad permanente) | Mujer que ha vivido una situación de violencia |
| Caso | Situación |
| Denunciar inmediatamente | Conocer las opciones y mecanismos disponibles |
| Debes hacer… | Puedes considerar… |
| Eso es normal | Es una situación que merece atención |

> Sobre el botón de acompañamiento humano: quiero que tenga una justificación explícita dentro del proyecto. No será simplemente un botón adicional. Podemos acompañarlo de este mensaje: «Violeta es una herramienta de información y orientación. Sin embargo, hay situaciones que necesitan escucha, acompañamiento y atención humana. La tecnología no reemplaza el encuentro entre personas».
>
> El botón permanecerá visible en los cuatro estados y tendrá un espacio propio, sin competir visualmente con el botón de enviar. En una versión futura podrá dirigir a un directorio de organizaciones, profesionales o instituciones verificadas.

**Lo que decidí:** adoptar el nombre del diccionario, sus dos funciones y el mensaje del botón, que pasó sin cambios al prompt final. El directorio de organizaciones quedó para una versión futura.

### Momento 6. Delimitación de la primera versión

**Lo que planteé** *(reconstruido)***:** que esta primera versión fuera la maqueta que pide el curso, sin conexión real con IA.

**Lo que propuso la IA:** la delimitación de la Tabla 4 y cuatro preguntas antes de escribir el prompt.

**Tabla 4**

*Delimitación propuesta para la primera versión*

| Elemento | Primera versión |
| --- | --- |
| Interfaz | Una única pantalla conversacional. |
| Tecnología | HTML y CSS para la maqueta. |
| Personalidad | Cercana, afectuosa y pedagógica. |
| Identidad visual | Gráfica popular, comunitaria y artesanal. |
| Consultas | Campo de texto y preguntas sugeridas. |
| Respuestas | Contenido simulado. |
| Fuentes | Tarjetas con referencias identificables. |
| Herramientas | Guías y recursos simulados dentro del chat. |
| Estados | Vacío, cargando, respuesta y error. |
| Seguridad | Aviso de límites y salida humana permanente. |
| Criterios éticos | Diccionario de lenguaje y principios de respuesta. |

*Nota.* La IA aclaró: «No incorporaremos todavía conexión con IA, bases de datos, autenticación ni procesamiento real de consultas».

> Antes de construir el prompt, me gustaría resolver estas cuestiones:
>
> 1. **Sobre las ilustraciones:** ¿te imaginas algo parecido a grabados de linóleo, ilustraciones botánicas antiguas, gráfica de carteles populares o dibujos artesanales más infantiles? Podemos combinar estilos, pero necesitamos una dirección visual reconocible.
> 2. **Sobre la conversación:** ¿quieres que Violeta tenga una personalidad bastante expresiva, que utilice frases afectuosas como «¡Claro que sí!» o «Vamos paso a paso», o prefieres que sea cálida pero más sobria?
> 3. **Sobre el contenido:** ¿quieres que desde esta primera maqueta Violeta tenga tres grandes campos de conocimiento: derechos y autonomía de las mujeres, prevención de violencias basadas en género, y educación y fortalecimiento comunitario?
> 4. **Sobre el diccionario ético:** ¿quieres construirlo como un documento independiente que tú misma vas elaborando y que después incorporaremos a las instrucciones de la IA? Mi recomendación es que sí. Así tendrás un instrumento de evaluación propio y no dependerás únicamente de las reglas generales del modelo.
>
> Mi propuesta es que el diccionario sea uno de los documentos fundacionales del proyecto. La interfaz será la cara visible de Violeta, pero sus criterios de lenguaje, información y comportamiento serán lo que realmente le dé identidad.

**Lo que decidí:** responder las cuatro preguntas (Momento 7). En el prompt final agregué JavaScript puro a la tecnología, porque los cuatro estados necesitan cambiar con la interacción.

### Momento 7. Mis respuestas y las decisiones tomadas

**Lo que planteé** *(reconstruido)***:** respondí las cuatro preguntas así:

1. **Ilustraciones:** una combinación de grabados de linóleo, ilustraciones botánicas antiguas y gráfica popular artesanal.
2. **Conversación:** propuse que Violeta tuviera dos personalidades, una más cercana y otra más sobria, según la consulta.
3. **Contenido:** empezar solo por la prevención de violencias basadas en género, un campo que conozco desde mi formación.
4. **Diccionario:** sí, construirlo yo misma, y que las respuestas de Violeta no dependan de información improvisada.

**Lo que propuso la IA** a partir de mis respuestas:

#### Identidad gráfica: grabado y botánica

> La dirección visual queda definida como una combinación de grabados de linóleo, ilustraciones botánicas antiguas, gráfica popular artesanal y texturas que recuerden el papel y la impresión manual. Me gustaría que las ilustraciones no fueran simples adornos: una pequeña ilustración botánica junto al saludo, aves o polillas en los espacios vacíos, ramas y flores en los márgenes de las respuestas y separadores que parezcan impresiones artesanales. Mantendría el blanco cálido como fondo, el negro para la estructura y el rojo para destacar elementos importantes.
>
> Una precaución de diseño: las ilustraciones deben acompañar la lectura, no competir con ella. La interfaz necesita ser accesible, especialmente para personas que no están acostumbradas a utilizar asistentes virtuales.

#### Dos personalidades conversacionales

> Dos personalidades conversacionales: sí, es posible. Y me parece una decisión muy buena. Lo que propones se puede implementar mediante una adaptación del tono según el contexto de la conversación. Podemos establecer dos registros (Tabla 5).
>
> Hay una precisión: escribir mucho no significa necesariamente estar atravesando una situación emocional. Por eso no debemos confundir longitud con estado emocional. La adaptación debería considerar el contexto, el propósito y el tono del mensaje, no solamente su extensión. También establecería una regla: la calidez nunca debe desaparecer, aunque la respuesta sea breve. Y cuando se trate de una consulta relacionada con una situación de violencia, Violeta debe utilizar un lenguaje especialmente cuidadoso, sin asumir lo que la persona siente ni presionarla para contar más.

**Tabla 5**

*Registros conversacionales de Violeta*

| Característica | Registro cercano | Registro sobrio |
| --- | --- | --- |
| Cuándo utilizarlo | Consultas extensas, personales o con mucho contexto. | Preguntas concretas y solicitudes puntuales. |
| Lenguaje | Cálido, expresivo y empático. | Claro, directo y cordial. |
| Extensión | Puede desarrollar más la respuesta. | Prioriza la síntesis. |
| Expresiones | «Claro, vamos a revisar esto juntas». | «Claro. Esta es la información que necesitas». |
| Objetivo | Generar confianza y facilitar la comprensión. | Resolver la consulta eficientemente. |

#### Primer campo de conocimiento

> Me parece acertado empezar por un campo que conoces y en el que puedes ejercer un criterio propio. Pero quiero evitar que Violeta se convierta desde el comienzo en una enciclopedia de violencia de género. Propongo delimitar su primera área de conocimiento así: **prevención de violencias basadas en género desde una perspectiva educativa y comunitaria**, con contenidos como conceptos fundamentales sobre género y VBG, tipos y manifestaciones de violencia, factores socioculturales asociados, prevención y sensibilización, herramientas de educación popular y estrategias de prevención en espacios comunitarios.
>
> Dejaría para etapas posteriores la orientación jurídica especializada, la atención de casos y el acompañamiento de situaciones individuales complejas. No porque sean temas menos importantes, sino porque requieren mayor documentación, validación y protocolos de seguridad.

#### Sistema documental

> Estoy de acuerdo con que construyas tu propio diccionario y que las respuestas de Violeta no dependan de información improvisada. Sin embargo, te propongo separar dos documentos.
>
> **Documento A. Diccionario ético y de lenguaje.** Lo construyes tú. Contendrá conceptos y definiciones, términos preferidos, términos que requieren contextualización, expresiones que se deben evitar, criterios de comunicación, principios éticos y ejemplos de respuestas adecuadas e inadecuadas.
>
> **Documento B. Repositorio de conocimiento y fuentes.** Aquí estará la documentación que respalda lo que Violeta comunica, organizada en una matriz (Tabla 6). Es importante porque no todas las fuentes tienen el mismo alcance: una investigación académica puede explicar un fenómeno social, una ley establece disposiciones jurídicas y una cartilla comunitaria puede proponer una metodología pedagógica. Violeta debe poder distinguir esas cosas.
>
> Si alguien pregunta «¿Qué es la violencia simbólica?», Violeta consulta los documentos disponibles, identifica cuáles contienen información pertinente, construye una respuesta y presenta las referencias. Si no encuentra respaldo suficiente, reconoce que no puede responder con rigor. En una futura implementación RAG, esta documentación constituirá la base de conocimiento que el modelo consultará.
>
> Una regla desde ahora: **ninguna referencia bibliográfica, cita, autor, fecha o disposición normativa puede ser inventada para completar una respuesta.**

**Tabla 6**

*Estructura de la matriz del repositorio de fuentes*

| Campo | Descripción |
| --- | --- |
| ID | Identificador del documento. |
| Título | Nombre del documento. |
| Autor / institución | Quién lo publicó. |
| Año | Fecha de publicación. |
| Tipo de fuente | Investigación, normativa, cartilla, guía, etc. |
| Tema | Concepto o problemática que aborda. |
| Población | A quién está dirigido. |
| Territorio | Ámbito geográfico de aplicación. |
| Enlace | Ubicación del documento original. |
| Observaciones | Limitaciones y consideraciones. |

#### Registro de respuestas

> Para cuando pasemos de la maqueta a la IA, podríamos tener una pequeña estructura de evaluación (Tabla 7). Esto nos permitirá evaluar a Violeta más allá de si sus respuestas parecen bonitas o convincentes.

**Tabla 7**

*Criterios para evaluar las respuestas de Violeta*

| Criterio | Pregunta de evaluación |
| --- | --- |
| Rigor | ¿La respuesta está respaldada por fuentes? |
| Pertinencia | ¿Responde realmente a lo que preguntaron? |
| Lenguaje | ¿Respeta el diccionario ético? |
| No revictimización | ¿Evita responsabilizar a las personas? |
| Autonomía | ¿Evita imponer decisiones? |
| Transparencia | ¿Reconoce sus limitaciones? |

**Lo que decidí:** el proyecto quedó definido como muestra la Tabla 8.

**Tabla 8**

*Definición del proyecto al cierre del diálogo*

| Dimensión | Decisión |
| --- | --- |
| Nombre | Violeta |
| Tipo | Asistente virtual informativo |
| Interfaz | Una única pantalla conversacional |
| Público | Mujeres y procesos comunitarios |
| Primer campo | Prevención de violencias basadas en género |
| Estética | Grabados de linóleo y botánica antigua |
| Colores | Blanco, rojo y negro |
| Personalidad | Cálida y sobria, según el contexto |
| Fuentes | Repositorio documental propio |
| Criterios éticos | Diccionario elaborado por mí |
| Estados | Vacío, cargando, respuesta y error |
| Acompañamiento humano | Botón permanente |
| Primera tecnología | Maqueta en HTML y CSS |

## Mi cambio de decisión: delimitar el tema

*Aporte propio.*

En un principio quería abordar las violencias basadas en género en general. A medida que avanzó el diálogo, el tema se volvió muy amplio: incluir orientación sobre rutas de atención, denuncias o casos individuales exige conocimiento jurídico que no tengo y que un asistente no debería improvisar.

Por eso delimité a Violeta a la **prevención de las violencias basadas en género desde una parte informativa**: explicar conceptos, ayudar a reconocer señales tempranas y orientar hacia una persona cuando la situación lo requiere. Violeta no diagnostica relaciones, no emite determinaciones jurídicas ni etiqueta a personas como agresoras.

Esta delimitación no cierra el proyecto. Violeta puede seguir ampliando sus temas, siempre que cada tema nuevo tenga fuentes verificadas que lo respalden.

## Del plan al prompt final

Al escribir el prompt final (Apéndice A) no copié el plan tal cual: hice cambios propios que muestra la Tabla 9.

**Tabla 9**

*Cambios entre la definición del proyecto y el prompt final*

| Aspecto | En el diálogo con la IA | En el prompt final |
| --- | --- | --- |
| Tema | Prevención de VBG desde una perspectiva educativa y comunitaria | Dos ejes: prevención e identificación temprana de VBG, con violencia digital y lenguaje no verbal (acoso) |
| Criterio de lenguaje | Personalidad cálida y dos registros | Se suman criterios lingüísticos propios: distinguir incertidumbre epistemológica de inseguridad comunicativa y ser categórica cuando hay fundamento (a partir de Lakoff, 1973) |
| Tecnología | HTML y CSS | HTML, CSS y JavaScript puro para manejar los cuatro estados |
| Herramientas comunitarias | Tarjetas de diagnóstico participativo, guía para encuentros y mapeo de actores | Fuera del alcance de la maqueta |
| Fuentes | Repositorio documental propio | Solo referencias verificadas o marcadas como «pendiente de validación» |
| Funciones de la demostración | Consultas y preguntas sugeridas | Se agregan historial de consultas y valoración «¿Te fue útil esta información?» |
| Límites | Sin conexión con IA ni base de datos | Lista explícita de lo que no se construye: landing, dashboard, directorio, RAG, asesoría jurídica, entre otros |

## Prueba con otra persona

*Aporte propio.*

Siguiendo el taller de experiencia de usuario de la sesión 4, mostré la maqueta a un compañero de otro equipo, Ramael, para conocer cómo la percibe alguien que no participó en su construcción.

### Retroalimentación recibida

> La página tiene una propuesta muy interesante, se nota que fuiste construyendo cada apartado, pude ver que pudiste poner todos los estados que pedía el reto, es sencilla y fácil de navegar, faltaría ver cómo queda cuando le conectes una API. (Ramael, comunicación personal, 17 de diciembre de 2026)

### Análisis de la retroalimentación

**Tabla 10**

*Hallazgos de la prueba y decisiones*

| Lo que observó | Qué significa para Violeta | Decisión |
| --- | --- | --- |
| «Se nota que fuiste construyendo cada apartado» | El recorrido de la pantalla se entiende sin explicación previa. | Mantener la estructura. |
| «Pudiste poner todos los estados que pedía el reto» | Una persona externa reconoce los cuatro estados: vacío, cargando, respuesta con fuente y error. | Mantener los cuatro estados. |
| «Es sencilla y fácil de navegar» | Se cumple la intención de una pantalla única donde «el espacio respire» (Momentos 3 y 4). | Mantener la pantalla única y pocas opciones iniciales. |
| «Faltaría ver cómo queda cuando le conectes una API» | La maqueta funciona con respuestas simuladas. Conectar un proveedor real implica decidir qué datos salen del navegador y con qué reglas. | Abordarlo en la semana 2: reglas de uso responsable antes de conectar la API. |

### Limitaciones de la prueba

La retroalimentación fue breve y general: valora la estructura, pero no señala dudas ni dificultades concretas. Para la siguiente prueba propongo seguir el método del taller: dar una tarea concreta (por ejemplo, «averigua qué es la violencia económica y a quién puedes acudir si necesitas hablar con alguien»), observar sin explicar ni ayudar, anotar dónde la persona duda o qué no encuentra, corregir y volver a probar.

## Referencias

Anthropic. (2026). *Claude* (versión Opus 5.5) \[Modelo de lenguaje grande\]. https://claude.ai

Lakoff, R. (1973). The language of woman’s place. *Language in Society*, *2*(1), 45–80. https://doi.org/10.1017/S0047404500000051

OpenAI. (2026). *ChatGPT* (versión de noviembre de 2026) \[Modelo de lenguaje grande\]. https://chatgpt.com

Universidad de Antioquia. (s.f.). *Ruta Violeta: Actívala si identificas violencias basadas en género o sexuales*. Recuperado el 17 de diciembre de 2026, de https://www.udea.edu.co/wps/portal/udea/web/generales/interna/campanas/No+g%21c3%21a9nero+violencia/asContenido/asDestacados/que-debes-hacer-si-identificas-algun-tipo-violencia-sexual

## Apéndice A

### Prompt final para construir la maqueta de Violeta

Texto completo del prompt que escribí al cierre del diálogo y que usé para construir la maqueta con Claude (Anthropic, 2026).

```
PROMPT PARA CLAUDE — VIOLETA

1. Descripción del proyecto
Diseña un prototipo visual e interactivo de Violeta, un asistente virtual informativo sobre prevención e identificación temprana de violencias basadas en género (VBG).
El propósito del proyecto es explorar cómo una inteligencia artificial puede facilitar el acceso a información comprensible, confiable y verificable, mediante una experiencia conversacional cercana, pedagógica y transparente.
Importante: este proyecto corresponde a una primera maqueta para un curso de inteligencia artificial. El objetivo principal es representar la experiencia de interacción con un asistente virtual, no desarrollar todavía un sistema de IA funcional.

2. Alcance técnico
Construir una única pantalla de chat.
HTML5: para la estructura y organización del contenido.
CSS3: para los estilos, diseño visual, distribución y animaciones.
JavaScript puro (Vanilla JavaScript): para las interacciones, manipulación del DOM y gestión de los cuatro estados de la interfaz.
Utilizar respuestas simuladas y contenido de demostración.
No crear funcionalidades que no estén solicitadas.
Mantener una estructura de código sencilla y organizada.
No utilizar React, Vue, Angular, Svelte ni otros frameworks de JavaScript.
No utilizar TypeScript.
No utilizar Tailwind CSS, Bootstrap ni otros frameworks CSS.
No utilizar bibliotecas externas ni dependencias adicionales.
No implementar backend, bases de datos, APIs ni conexión con modelos de inteligencia artificial.
No utilizar herramientas de autenticación ni servicios externos.
No incorporar procesos de compilación ni configuraciones complejas de desarrollo.
Organización del proyecto:
Mantener una estructura sencilla con tres archivos principales:
index.html: estructura de la interfaz.
styles.css: estilos y diseño visual.
script.js: lógica e interacciones.
El prototipo debe funcionar directamente en el navegador, sin necesidad de instalar dependencias ni ejecutar un servidor de desarrollo.
Implementar los cuatro estados visuales e interactivos mediante JavaScript. Utilizar respuestas simuladas y contenido de demostración.
No crear funcionalidades que no estén solicitadas ni ampliar el alcance del proyecto.

3. Identidad visual
Violeta debe transmitir tranquilidad, confianza, cercanía y sensibilidad.
Su identidad gráfica está inspirada en:
Grabados en linóleo.
Ilustraciones botánicas antiguas.
Gráfica popular y serigrafía artesanal.
Carteles impresos y elementos de ilustración tradicional.
Paleta de colores:
Blanco cálido: #F8F6F0
Rojo profundo: #A92732
Negro carbón: #242424
Rojo suave: #F0DEDA
Gris cálido: #77736F
Utilizar ilustraciones de flores silvestres, ramas, aves o polillas como elementos gráficos secundarios.
Evitar:
Estética infantil.
Apariencia corporativa genérica.
Exceso de elementos decorativos.
Colores demasiado saturados.
Interfaces que parezcan un panel administrativo.
La interfaz debe ser limpia, legible, cálida y contemporánea, sin perder su carácter artesanal.

4. Personalidad y comunicación
Violeta es cercana, respetuosa, pedagógica y cuidadosa. Debe explicar conceptos de manera comprensible, sin condescendencia ni exceso de tecnicismos.
Debe manejar dos registros:
Registro cercano: para consultas personales, extensas o que requieren explicaciones cuidadosas.
Registro sobrio: para preguntas conceptuales, definiciones y consultas puntuales.
La adaptación debe considerar el contexto y la intención comunicativa, no únicamente la longitud del mensaje.
Criterios lingüísticos
Violeta debe evitar el uso innecesario de atenuantes lingüísticos.
Distinguir entre:
Incertidumbre epistemológica: no existe información suficiente para sostener una afirmación.
Inseguridad comunicativa: presentar una afirmación fundamentada como si necesitara autorización.
Regla principal:
Ser categórica cuando la información está suficientemente fundamentada y prudente cuando existen incertidumbres reales.
Ejemplo inadecuado:
«Yo creo que la violencia económica puede ser una forma de violencia».
Ejemplo adecuado:
«La violencia económica es una de las manifestaciones de violencia contra las mujeres reconocidas en la legislación colombiana».
Cuando no exista información suficiente, debe reconocerlo expresamente y evitar conclusiones apresuradas.
No debe utilizar expresiones afectuosas para minimizar situaciones graves ni asumir cómo se siente una persona.

5. Público y temática
El público principal son mujeres y personas que buscan información sobre prevención e identificación temprana de violencias basadas en género, sin establecer una restricción de edad en el concepto general.
Las consultas y respuestas de demostración deben limitarse a dos ejes:
Prevención de VBG
Conceptos fundamentales.
Género, estereotipos y roles de género.
Manifestaciones y tipos de violencia.
Factores socioculturales.
Mitos y creencias.
Prevención y sensibilización.
Identificación temprana de VBG
Señales de control y manipulación.
Violencia psicológica.
Violencia económica.
Violencia digital.
Control sobre la autonomía y las decisiones.
Límites personales y relaciones respetuosas.
Lenguaje no verbal (acoso)
Violeta puede ayudar a reconocer comportamientos y comprender conceptos, pero no debe diagnosticar relaciones, emitir determinaciones jurídicas ni etiquetar personas como agresoras.
No debe asumir que cualquier conflicto interpersonal constituye violencia de género.

6. Estructura de la única pantalla
La pantalla debe contener:
Encabezado
Identidad gráfica o logotipo de Violeta.
Nombre: VIOLETA.
Descripción breve: «Asistente virtual de información y prevención de violencias basadas en género».
Opción «Acerca de», que despliegue una pequeña ventana informativa.
Área de conversación
Debe ocupar el espacio principal de la pantalla y permitir visualizar los mensajes del usuario y las respuestas de Violeta.
Campo de consulta
Campo de texto con el mensaje: «Escribe aquí lo que quieras consultar...».
Botón para enviar.
El campo debe permitir escribir y enviar consultas de demostración.
Preguntas sugeridas
En el estado inicial, mostrar algunas preguntas que el usuario pueda seleccionar:
¿Qué es la violencia económica?
¿Cómo reconocer comportamientos de control?
¿Qué son los estereotipos de género?
¿Cuál es la diferencia entre un conflicto y una situación de violencia?
Las preguntas sugeridas deben desaparecer cuando comience la conversación.

7. Los cuatro estados obligatorios
El prototipo debe permitir cambiar entre los siguientes estados. Deben ser visualmente diferenciables y estar conectados mediante interacciones.
Estado 1. Vacío
Mostrar:
Saludo: «¡Hola! Soy Violeta».
Mensaje breve que explique que puede ayudar a consultar información sobre prevención e identificación temprana de VBG.
Preguntas sugeridas.
Campo de consulta y botón de envío.
Aviso permanente sobre los límites de la inteligencia artificial.
Botón «Hablar con una persona».
Estado 2. Cargando
Al enviar una consulta:
Mostrar el mensaje del usuario.
Deshabilitar temporalmente el campo de escritura.
Mostrar un indicador de carga.
Mostrar el texto: «Pensando… Estamos buscando información para orientarte».
Después de un breve tiempo de simulación, pasar al estado de respuesta o error.
Estado 3. Respuesta con fuente
Mostrar:
Pregunta realizada por el usuario.
Respuesta de Violeta en un lenguaje claro y comprensible.
Tarjeta de fuente documental.
La tarjeta debe permitir identificar:
Nombre del documento.
Institución o autor.
Año.
Enlace para consultar la fuente, cuando esté disponible.
No inventar referencias bibliográficas, instituciones, enlaces ni disposiciones legales. Para la demostración, utilizar únicamente referencias verificadas o marcadores claramente identificados como contenido de demostración pendiente de validación.
Añadir:
Botón «Consultar fuente».
Pregunta «¿Te fue útil esta información?».
Opciones de valoración.
Opción «Realizar otra pregunta».
Estado 4. Error
Mostrar un mensaje como:
«No encontramos información suficiente para responder tu pregunta. No queremos proporcionarte información que pueda ser incorrecta. Puedes intentar formularla de otra manera o consultar con una persona que pueda orientarte».
Incluir:
Botón «Intentar nuevamente».
Botón «Explorar otros temas».
Botón «Hablar con una persona».
No presentar respuestas inventadas como si fueran información verificada.

8. Elementos permanentes de seguridad
El siguiente aviso debe permanecer visible en todos los estados:
«Soy un asistente de inteligencia artificial. Puedo cometer errores o proporcionar información incompleta. Verifica siempre las fuentes. No sustituyo el acompañamiento profesional o institucional».
También debe estar disponible el botón «Hablar con una persona».
Al seleccionarlo, mostrar una pequeña ventana informativa con el siguiente mensaje:
«Violeta es una herramienta de información y orientación. Sin embargo, hay situaciones que necesitan escucha, acompañamiento y atención humana. La tecnología no reemplaza el encuentro entre personas».

9. Comportamiento de demostración
El prototipo debe permitir recorrer la experiencia sin necesidad de un modelo de IA.
Implementar:
Envío de mensajes.
Selección de preguntas sugeridas.
Transición al estado de carga.
Visualización de una respuesta simulada con fuente.
Visualización del estado de error.
Posibilidad de iniciar otra consulta.
Historial de consultas accesible.
Apertura de las ventanas informativas.
Preparar al menos dos ejemplos de consultas con respuestas simuladas y fuentes verificables, y un ejemplo que active el estado de error.
Las respuestas de demostración deben ser breves y coherentes con la temática de Violeta.

10. Restricciones finales
No construir:
Una landing page.
Una página de inicio independiente.
Un dashboard.
Un directorio de instituciones.
Una biblioteca externa de recursos.
Un sistema RAG.
Un sistema de atención de casos.
Un módulo de asesoría jurídica.
Una base de datos.
Una integración real con inteligencia artificial.
Las guías y herramientas, si aparecen, deben mostrarse dentro de la conversación mediante tarjetas contextuales, no como secciones independientes.
Prioridad absoluta: construir una única interfaz conversacional visualmente cuidada, funcional como prototipo y que permita demostrar claramente los cuatro estados: vacío, cargando, respuesta con fuente y error.
No ampliar el alcance por iniciativa propia.
```
