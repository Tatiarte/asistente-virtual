# Violeta — B. Repositorio de fuentes

*Documento en línea: https://claude.ai/artifact/SrPtJX3Ui6yBHywN9C5nAH*

## Para qué sirve

El Repositorio es la lista cerrada de fuentes que Violeta puede citar: si una fuente no está aquí con su identificador, Violeta no la cita. Así se cumplen las reglas E1 (sin fuente no hay respuesta) y E2 (no se inventan fuentes) del documento C.

Ninguna referencia bibliográfica, cita, autor, fecha o disposición normativa puede inventarse para completar una respuesta. En el código, el Repositorio vive en `js/reglas.js`, en el objeto `FUENTES`, con los mismos identificadores de esta tabla.

## Fuentes verificadas

Siete fuentes están verificadas: se abrió el texto original y se comprobó que dice lo que Violeta cita.

| ID | Título | Autor / institución | Año | Tipo | Tema | Población | Territorio | Enlace | Observaciones |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F01 | Ley 1257 de 2008, artículo 2 | Congreso de la República de Colombia | 2008 | Normativa | Definición de violencia contra la mujer y de violencia económica | Mujeres | Colombia | [secretariasenado.gov.co](http://www.secretariasenado.gov.co/senado/basedoc/ley_1257_2008.html) | Respalda la respuesta sobre violencia económica. |
| F02 | Ley 1257 de 2008, artículo 3, literal a | Congreso de la República de Colombia | 2008 | Normativa | Daño psicológico: control, intimidación, manipulación, humillación y aislamiento | Mujeres | Colombia | [secretariasenado.gov.co](http://www.secretariasenado.gov.co/senado/basedoc/ley_1257_2008.html) | Respalda la respuesta sobre comportamientos de control. |
| F03 | Convención sobre la eliminación de todas las formas de discriminación contra la mujer (CEDAW), artículo 5 | Asamblea General de las Naciones Unidas | 1979 | Tratado internacional | Modificación de patrones socioculturales basados en funciones estereotipadas | Mujeres | Internacional | [ohchr.org](https://www.ohchr.org/es/instruments-mechanisms/instruments/convention-elimination-all-forms-discrimination-against-women) | Respalda la respuesta sobre estereotipos de género. |
| F04 | Ley 1257 de 2008, artículo 8 | Congreso de la República de Colombia | 2008 | Normativa | Derechos de las víctimas: atención integral, asesoría jurídica gratuita, información, reserva de identidad | Mujeres | Colombia | [secretariasenado.gov.co](http://www.secretariasenado.gov.co/senado/basedoc/ley_1257_2008.html) | Respalda la respuesta a preguntas de decisión (regla A2). «Víctima» se usa aquí como término jurídico. |
| F05 | Línea 155: orientación a mujeres víctimas de violencia | Policía Nacional de Colombia | Consulta 2026 | Servicio de orientación | Orientación telefónica gratuita sobre derechos y rutas de atención | Mujeres | Colombia | [policia.gov.co](https://www.policia.gov.co/contenido/linea-155-orientacion-mujeres-victimas) | Contacto de la derivación (regla A3). Verificar horario y cobertura vigentes antes de publicar. |
| F06 | Ley 1581 de 2012, artículos 4, 5, 6, 8 y 9 | Congreso de la República de Colombia | 2012 | Normativa | Protección de datos personales: principios, datos sensibles, derechos y autorización previa | Todas las personas | Colombia | [secretariasenado.gov.co](http://www.secretariasenado.gov.co/senado/basedoc/ley_1581_2012.html) | Respalda las reglas de privacidad y consentimiento; no se cita en respuestas. |
| F07 | Ley 1257 de 2008, artículo 2 (definición de violencia contra la mujer) | Congreso de la República de Colombia | 2008 | Normativa | Violencia contra la mujer: acción u omisión que causa muerte, daño o sufrimiento por su condición de mujer | Mujeres | Colombia | [secretariasenado.gov.co](http://www.secretariasenado.gov.co/senado/basedoc/ley_1257_2008.html) | Mismo artículo que F01, primer inciso. Respalda la respuesta a mensajes que justifican la violencia (regla S3). Texto comprobado el 15 de diciembre de 2026. |

## Fuentes pendientes de validación

Una respuesta de la maqueta todavía no tiene fuente verificada. Se muestra marcada como contenido de demostración; con la regla E1 activa, no se mostraría.

| ID | Tema que necesita respaldo | Respuesta que lo usa | Qué falta |
| --- | --- | --- | --- |
| P01 | Diferencia entre un conflicto y una situación de violencia | «¿Cuál es la diferencia entre un conflicto y una situación de violencia?» | Encontrar una guía institucional o investigación que defina la diferencia, abrirla y comprobar que respalda los tres criterios de la respuesta. |

## Criterios para agregar una fuente

Una fuente entra al Repositorio solo si cumple los cinco criterios; si falta uno, queda como pendiente.

1. Se abrió el documento original, no un resumen ni un fragmento de buscador.
2. El texto dice exactamente lo que la respuesta va a afirmar, en el artículo o la página indicados.
3. Se identifican la institución o autoría, el año y un enlace que funciona.
4. Se registra el tipo de fuente, porque no todas tienen el mismo alcance: una ley establece disposiciones, una investigación explica un fenómeno y una cartilla propone una metodología.
5. Se anotan sus límites en Observaciones: territorio, fecha de vigencia o población a la que se dirige.

Cada fuente nueva recibe el siguiente identificador libre (F08, F09…) y se agrega con el mismo identificador al objeto `FUENTES` de `js/reglas.js`.
