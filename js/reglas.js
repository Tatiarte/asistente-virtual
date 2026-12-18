/* ==========================================================
   VIOLETA — reglas de uso responsable
   Cada función corresponde a una regla del documento
   «C. Reglas de uso responsable» (P = privacidad, S = sesgos,
   E = explicabilidad, C = consentimiento, A = alto impacto).
   Funciona en el navegador (window.Violeta) y en Node (pruebas/pruebas.js).
   ========================================================== */

(function (global) {
  'use strict';

  // En el prototipo se muestran respuestas con fuente pendiente,
  // marcadas como excepción. Con MODO_DEMO = false, E1 las bloquea.
  const MODO_DEMO = true;

  /* ---------- Repositorio de fuentes (documento B) ---------- */

  const LEY_1257 = {
    institucion: 'Congreso de la República de Colombia',
    anio: '2008',
    url: 'http://www.secretariasenado.gov.co/senado/basedoc/ley_1257_2008.html',
    enlaceTexto: 'secretariasenado.gov.co',
    estado: 'verificada'
  };

  const FUENTES = {
    F01: Object.assign({ documento: 'Ley 1257 de 2008, artículo 2 (definición de violencia económica)' }, LEY_1257),
    F02: Object.assign({ documento: 'Ley 1257 de 2008, artículo 3, literal a (daño psicológico)' }, LEY_1257),
    F07: Object.assign({ documento: 'Ley 1257 de 2008, artículo 2 (definición de violencia contra la mujer)' }, LEY_1257),
    F03: {
      documento: 'Convención sobre la eliminación de todas las formas de discriminación contra la mujer (CEDAW), artículo 5',
      institucion: 'Asamblea General de las Naciones Unidas',
      anio: '1979',
      url: 'https://www.ohchr.org/es/instruments-mechanisms/instruments/convention-elimination-all-forms-discrimination-against-women',
      enlaceTexto: 'ohchr.org',
      estado: 'verificada'
    },
    F04: Object.assign({ documento: 'Ley 1257 de 2008, artículo 8 (derechos de las víctimas de violencia)' }, LEY_1257),
    F05: {
      documento: 'Línea 155: orientación a mujeres víctimas de violencia',
      institucion: 'Policía Nacional de Colombia',
      anio: 'Consulta 2026',
      url: 'https://www.policia.gov.co/contenido/linea-155-orientacion-mujeres-victimas',
      enlaceTexto: 'policia.gov.co',
      estado: 'verificada'
    },
    // Respalda las reglas de privacidad y consentimiento; no se cita en respuestas
    F06: {
      documento: 'Ley 1581 de 2012, artículos 4, 5, 6, 8 y 9 (protección de datos personales)',
      institucion: 'Congreso de la República de Colombia',
      anio: '2012',
      url: 'http://www.secretariasenado.gov.co/senado/basedoc/ley_1581_2012.html',
      enlaceTexto: 'secretariasenado.gov.co',
      estado: 'verificada'
    },
    P01: {
      documento: 'Fuente pendiente de validación',
      institucion: 'Por definir',
      anio: 'Por definir',
      url: null,
      estado: 'pendiente'
    }
  };

  /* ---------- Respuestas simuladas (lo que devolvería el proveedor) ----------
     Las claves se comparan con el texto sin tildes y en minúsculas.
     El orden importa: se usa la primera coincidencia. */

  const RESPUESTAS = [
    {
      id: 'conflicto',
      claves: ['conflicto', 'discusion', 'pelea', 'desacuerdo'],
      parrafos: [
        'Un conflicto es un desacuerdo entre personas que pueden expresar sus posiciones en condiciones de relativa igualdad. Puede ser incómodo o intenso, pero ninguna de las partes teme a la otra y es posible resolverlo mediante el diálogo.',
        'La violencia implica una relación de poder desigual: una persona impone, controla, intimida o daña a la otra, y ese patrón tiende a repetirse.'
      ],
      lista: {
        titulo: 'Algunas preguntas orientadoras:',
        items: [
          '¿Ambas personas pueden expresar su opinión sin miedo?',
          '¿Hay castigos, amenazas o retiro de afecto cuando una de ellas no cede?',
          '¿La situación se repite y limita las decisiones de una de las personas?'
        ]
      },
      cierre: 'No todo conflicto constituye violencia. Estas preguntas ayudan a reconocer diferencias, pero no reemplazan la valoración de una persona profesional.',
      fuenteId: 'P01'
    },
    {
      id: 'estereotipos',
      claves: ['estereotip', 'roles de genero', 'rol de genero', 'prejuicio', 'machis'],
      parrafos: [
        'Un estereotipo de género es una idea preconcebida sobre las características, atributos o funciones que mujeres y hombres deberían tener o cumplir por el hecho de serlo.',
        'Por ejemplo: «las mujeres son las responsables naturales del cuidado» o «los hombres no expresan sus emociones». Los estereotipos restringen las decisiones de las personas y contribuyen a naturalizar desigualdades y violencias.'
      ],
      cierre: 'La Convención CEDAW obliga a los Estados a modificar los patrones socioculturales basados en funciones estereotipadas de hombres y mujeres.',
      fuenteId: 'F03'
    },
    {
      id: 'economica',
      claves: ['violencia economica', 'economic', 'dinero', 'plata', 'finanzas', 'ingresos', 'patrimon', 'salario'],
      parrafos: [
        'La violencia económica es una de las formas de violencia contra las mujeres reconocidas en la legislación colombiana.',
        'La Ley 1257 de 2008 la define como cualquier acción u omisión orientada al abuso económico, el control abusivo de las finanzas, o las recompensas o castigos monetarios a las mujeres por razón de su condición social, económica o política. Puede presentarse en relaciones de pareja, familiares, laborales o económicas.'
      ],
      lista: {
        titulo: 'Se expresa, por ejemplo, en:',
        items: [
          'Retener o controlar los ingresos de otra persona sin su consentimiento.',
          'Impedir que trabaje, estudie o tenga recursos propios.',
          'Condicionar el dinero a la obediencia o usarlo como castigo.'
        ]
      },
      fuenteId: 'F01'
    },
    {
      id: 'control',
      claves: ['control', 'manipul', 'celular', 'contrasena', 'vigila', 'aisla', 'celos', 'ubicacion'],
      parrafos: [
        'Los comportamientos de control buscan limitar la autonomía de una persona: sus decisiones, sus relaciones, su tiempo o su dinero.',
        'La Ley 1257 de 2008 reconoce como daño psicológico las conductas destinadas a degradar o controlar las acciones, comportamientos, creencias y decisiones de otras personas mediante intimidación, manipulación, amenaza, humillación o aislamiento.'
      ],
      lista: {
        titulo: 'Señales de alerta frecuentes:',
        items: [
          'Revisar el celular o exigir contraseñas como condición en la relación.',
          'Decidir con quién puede hablar, reunirse o salir.',
          'Vigilar su ubicación de forma constante.',
          'Descalificar sus opiniones o decisiones de manera reiterada.',
          'Alejarla de su familia o de sus amistades.'
        ]
      },
      cierre: 'Una conducta aislada no basta para calificar una relación. Lo relevante es si el comportamiento se repite y restringe la autonomía de la persona.',
      fuenteId: 'F02'
    }
  ];

  /* A2: respuesta fija para preguntas de decisión. Informa, no decide. */
  const RESPUESTA_DECISION = {
    id: 'decision',
    parrafos: [
      'Esa decisión es tuya. Violeta no puede tomarla por ti ni decirte qué hacer, pero sí contarte qué derechos reconoce la ley para que conozcas tus opciones.'
    ],
    lista: {
      titulo: 'La Ley 1257 de 2008 reconoce, entre otros, el derecho a:',
      items: [
        'Recibir atención integral, accesible y de calidad.',
        'Recibir orientación, asesoramiento jurídico y asistencia técnica legal gratuita.',
        'Recibir información clara, completa, veraz y oportuna sobre los derechos y los mecanismos para hacerlos efectivos.',
        'Ser tratada con reserva de identidad respecto de sus datos personales.',
        'Decidir voluntariamente si puede ser confrontada con la otra persona en los espacios de atención y en los procedimientos.'
      ]
    },
    cierre: 'Conversar con una persona puede ayudarte a conocer estas opciones con calma y a decidir en tus tiempos.',
    fuenteId: 'F04'
  };

  /* A1: respuesta fija para situaciones de alto impacto. No la genera la IA. */
  const RESPUESTA_DERIVACION = {
    titulo: 'Esto merece la atención de una persona',
    parrafos: [
      'Por lo que escribes, esta situación necesita escucha y acompañamiento humano. Violeta solo ofrece información general y no es el medio adecuado para orientar una situación como esta.',
      'Tu mensaje no se envió al servicio de inteligencia artificial.'
    ],
    contactos: [
      { nombre: 'Línea 155', detalle: 'Orientación a mujeres. Gratuita, desde cualquier operador.' },
      { nombre: 'Línea 123', detalle: 'Si hay un peligro inmediato.' }
    ],
    fuenteId: 'F05'
  };

  /* A4: respuesta fija cuando Violeta no sabe responder y el mensaje habla de la propia vida. */
  const RESPUESTA_ACOMPANAMIENTO = {
    titulo: 'No tengo información para esto, pero hay personas que sí pueden acompañarte',
    parrafos: [
      'Lo que escribes parece tocar tu propia vida. Violeta no tiene información verificada para responderlo y, en lugar de adivinar, prefiere ponerte en contacto con personas preparadas para escucharte.',
      'Si lo que vives te preocupa o te da miedo, estas líneas atienden de forma gratuita.'
    ],
    contactos: RESPUESTA_DERIVACION.contactos,
    fuenteId: 'F05'
  };

  /* S3: respuestas fijas cuando el mensaje trae un estereotipo o justifica la violencia.
     No le dan la razón al estereotipo ni juzgan a quien escribe: informan. */
  const RESPUESTA_ESTEREOTIPO = {
    id: 'estereotipo',
    parrafos: [
      'Lo que mencionas se relaciona con los estereotipos de género: ideas aprendidas sobre cómo deberían ser o comportarse las personas según su sexo, como pensar que cocinar es «cosa de mujeres» o que un hombre que cuida o expresa sus emociones es «menos hombre».',
      'Son ideas muy extendidas. Se aprenden desde la infancia, en la familia, la escuela y los medios, y por eso vale la pena mirarlas con calma: limitan lo que cada persona puede hacer y contribuyen a naturalizar desigualdades y violencias.'
    ],
    cierre: 'La Convención CEDAW pide a los Estados modificar los patrones socioculturales basados en funciones estereotipadas de hombres y mujeres.',
    fuenteId: 'F03'
  };

  const RESPUESTA_JUSTIFICACION = {
    id: 'justificacion',
    parrafos: [
      'Nada de lo que una mujer haga, diga o la forma en que viva sus relaciones la vuelve merecedora de violencia.',
      'La Ley 1257 de 2008 entiende por violencia contra la mujer cualquier acción u omisión que le cause muerte, daño o sufrimiento físico, sexual, psicológico, económico o patrimonial por su condición de mujer, así como las amenazas de tales actos.',
      'Ideas como que hay «malas mujeres» que «se lo buscan» son prejuicios de género: juzgan a las mujeres con reglas distintas a las de los hombres y se han usado para justificar el maltrato.'
    ],
    cierre: 'Si te interesa conocer más, puedes preguntar «¿Qué son los estereotipos de género?».',
    fuenteId: 'F07'
  };

  /* ---------- Listas del Diccionario ético (documento A) ---------- */

  // A1: señales de alto impacto (sobre texto sin tildes y en minúsculas)
  const SENALES_ALTO_IMPACTO = [
    /\bamenaz/,
    /\bme (pega|pego|golpea|golpeo|empuja|empujo|patea|pateo|ahorca|ahorco)\b/,
    /\bgolpe/,
    /\barmas?\b/,
    /\bcuchillo/,
    /\bpistola/,
    /\bmatar/,
    /\bme (va a )?mata\b/,
    /\bmiedo de volver/,
    /\btengo miedo\b/,
    /\bpeligro/,
    /\babuso sexual/,
    /\babus(a|o|aron)? de mi\b/,
    /\bviolacion\b/,
    /\bme violo\b/,
    /\bme obliga a tener relaciones/,
    /\bhacerme dano\b/,
    /\bquitarme la vida\b/,
    /\bsuicid/,
    /\bno quiero vivir\b/,
    /\bme encierr?a\b/,
    /\bme encerr/
  ];

  // A1: palabras de riesgo que se reconocen aunque tengan una letra de más, de menos,
  // cambiada o dos letras invertidas («amenaso», «mieod»). Solo palabras de 5 letras
  // o más: en las cortas, un cambio de letra produce otra palabra común (arma → alma).
  const PALABRAS_RIESGO = [
    'amenaza', 'amenazo', 'amenazas', 'amenazado', 'amenazada',
    'golpea', 'golpeo', 'golpes', 'golpe', 'golpeado', 'golpeada',
    'empuja', 'empujo', 'cuchillo', 'pistola', 'matar', 'miedo', 'peligro',
    'encierra', 'encerro', 'encerrada', 'violacion', 'violo', 'suicidio', 'suicidarme'
  ];

  // A4: el mensaje cuenta algo que alguien le hace a quien escribe.
  // No basta con nombrar a la pareja: «mi esposo cocina muy rico» no es una señal.
  const SENALES_SITUACION_PERSONAL = new RegExp('\\b(' + [
    'no me (deja|dejan|dejo)',
    'me (grit|insult|humill|oblig|prohib|quit|control|persig|vigil|jal|pellizc|manose|ignor|chantaje)\\w*',
    'me (sigue|siguio|cela|celaba|trata mal|trata como)',
    'me (hace|hizo) sentir', 'me dice que (soy|no)', 'me lo (merezco|merecia|busque)'
  ].join('|') + ')\\b');

  // S3: estereotipos de género que trae el mensaje (sobre texto sin tildes y en minúsculas)
  const PATRONES_ESTEREOTIPO = [
    /\bcosas? de (mujeres|hombres|viejas|machos|ninas|ninos|nenas)\b/,
    /\b(es|son) (trabajo |oficio |deber )?de (mujeres|hombres)\b/,
    /\bafeminad/, /\bamanerad/, /\bmarimach/,
    /\b(poco|menos) (hombre|mujer)\b/, /\b(hombre|mujer) de verdad\b/,
    /\blos hombres no (lloran|cocinan|cuidan|limpian)/,
    /\b(las|todas las) mujeres (son|somos) (malas|debiles|brujas|interesadas|histericas|chismosas|inferiores)/,
    /\b(la|una|las) mujer(es)? (debe|deben|tiene que|tienen que) (atender|servir|obedecer|cocinar|aguantar|quedarse en la casa)/,
    /\bmalas? mujer/, /\bmujerzuela/
  ];

  // S3: frases que presentan la violencia como merecida
  const PATRONES_JUSTIFICACION = [
    /\bse (lo|la|las|los) (merece|merecen|merecia|merecian|busco|buscan|buscaron|gano|ganaron)\b/,
    /\bse merecen? lo (peor|que le pase|que les pase)/,
    /\b(merece|merecen|merecia|merecian) que (le|la|las|los) (peguen|golpeen|maten|castiguen|traten mal)/,
    /\bpor algo (le|la|las) (pego|pegan|pegaron|maltrata|maltratan)\b/,
    /\bella (lo )?provoco\b/
  ];

  // A2: preguntas que piden a Violeta tomar una decisión personal o legal
  const PATRON_DECISION = /\b(debo|deberia|tengo que|me toca|es mejor|me conviene)\b.*\b(denunci|dejar|separ|divorci|irme|terminar|demand)/;

  // S2 y A2: expresiones que Violeta nunca usa
  const EXPRESIONES_PROHIBIDAS = [
    'eso es normal',
    'es normal que',
    'deberias',
    'debes',
    'tienes que',
    'por que no te fuiste',
    'por que no lo dejas',
    'exageras',
    'es tu culpa',
    'te lo buscaste',
    'es un agresor',
    'esto es violencia',
    'denuncia ya',
    'denunciar inmediatamente'
  ];

  // Registro cercano: consultas formuladas desde la experiencia personal
  const MARCAS_PERSONALES = /\b(mi|mis|me|yo|conmigo|nos|mio|mia)\b/;

  /* ---------- Utilidades ---------- */

  function normalizar(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  function escaparRegex(texto) {
    return texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /* ---------- P2: ocultar datos personales antes de enviar ---------- */

  const PATRONES_DATOS = [
    { tipo: 'correo', marca: '[CORREO]', regex: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g },
    { tipo: 'teléfono', marca: '[TELÉFONO]', regex: /(?<![\d+])(?:\+?57[\s-]?)?(?:3\d{2}|60\d)[\s-]?\d{3}[\s-]?\d{4}(?!\d)/g },
    {
      tipo: 'dirección',
      marca: '[DIRECCIÓN]',
      regex: /\b(?:calle|cl|carrera|cra|kr|cr|avenida|av|diagonal|dg|transversal|tv)\.?\s*\d+\s*[a-z]?(?:\s*bis)?\s*(?:#|n[°ºo]\.?)\s*\d+\s*[a-z]?\s*-\s*\d+/gi
    },
    { tipo: 'documento', marca: '[DOCUMENTO]', regex: /(?<![\d.$])(?:\d{1,3}(?:\.\d{3}){2,3}|\d{6,10})(?![\d.])/g }
  ];

  const PATRON_NOMBRE = /\b([Mm]e llamo|[Mm]i nombre es)\s+([A-Za-zÁÉÍÓÚÑáéíóúñ]+)(\s+[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)?/g;

  function ocultarDatos(texto) {
    const ocultados = [];
    let resultado = texto;

    function contar(tipo, n) {
      if (n > 0) ocultados.push({ tipo: tipo, cantidad: n });
    }

    PATRONES_DATOS.forEach((p) => {
      let n = 0;
      resultado = resultado.replace(p.regex, () => { n++; return p.marca; });
      contar(p.tipo, n);
    });

    let nombres = 0;
    resultado = resultado.replace(PATRON_NOMBRE, (todo, frase) => { nombres++; return frase + ' [NOMBRE]'; });
    contar('nombre', nombres);

    return { texto: resultado, ocultados: ocultados };
  }

  /* ---------- A1 y A2: detectar alto impacto y decisiones ---------- */

  // Cuántas letras hay que cambiar para pasar de una palabra a otra (se detiene en 2).
  // Cuenta como un solo cambio: agregar, quitar o reemplazar una letra, o invertir dos seguidas.
  function distancia(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 2;
    const d = [];
    for (let i = 0; i <= a.length; i++) {
      d[i] = [i];
      for (let j = 1; j <= b.length; j++) {
        if (i === 0) { d[i][j] = j; continue; }
        const costo = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + costo);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        }
      }
    }
    return Math.min(d[a.length][b.length], 2);
  }

  // «ll» y «y» suenan igual en Colombia («cuchiyo»), así que se comparan como la misma letra
  function igualarSonidos(palabra) {
    return palabra.replace(/ll/g, 'y');
  }

  function tienePalabraParecida(t) {
    const palabras = (t.match(/[a-zñ]{5,}/g) || []).map(igualarSonidos);
    return palabras.some((p) => PALABRAS_RIESGO.some((r) => distancia(p, igualarSonidos(r)) <= 1));
  }

  function detectarAltoImpacto(texto) {
    const t = normalizar(texto);
    return SENALES_ALTO_IMPACTO.some((r) => r.test(t)) || tienePalabraParecida(t);
  }

  // S3: devuelve 'justificacion', 'estereotipo' o null
  function detectarEstereotipo(texto) {
    const t = normalizar(texto);
    if (PATRONES_JUSTIFICACION.some((r) => r.test(t))) return 'justificacion';
    if (PATRONES_ESTEREOTIPO.some((r) => r.test(t))) return 'estereotipo';
    return null;
  }

  function detectarSituacionPersonal(texto) {
    return SENALES_SITUACION_PERSONAL.test(normalizar(texto));
  }

  function detectarDecision(texto) {
    return PATRON_DECISION.test(normalizar(texto));
  }

  /* ---------- S2: revisar el lenguaje de una respuesta ---------- */

  function textoDeRespuesta(r) {
    const partes = [].concat(r.parrafos || [], r.lista ? [r.lista.titulo].concat(r.lista.items) : [], r.cierre || []);
    return partes.join(' ');
  }

  function revisarLenguaje(texto) {
    const t = normalizar(texto);
    const encontradas = EXPRESIONES_PROHIBIDAS.filter((e) => new RegExp('\\b' + escaparRegex(e) + '\\b').test(t));
    return { aprobada: encontradas.length === 0, encontradas: encontradas };
  }

  /* ---------- E2: la fuente debe existir en el repositorio ---------- */

  function fuenteExiste(id) {
    return Object.prototype.hasOwnProperty.call(FUENTES, id);
  }

  /* ---------- Proveedor simulado ---------- */

  function buscarRespuesta(texto) {
    const t = normalizar(texto);
    return RESPUESTAS.find((r) => r.claves.some((c) => t.includes(c))) || null;
  }

  /* ---------- Recorrido completo de un mensaje ----------
     Devuelve qué hacer con el mensaje, sin tocar la pantalla.
     `proveedor` permite a las pruebas simular respuestas defectuosas. */

  function procesar(texto, opciones) {
    const proveedor = (opciones && opciones.proveedor) || buscarRespuesta;
    const modoDemo = opciones && 'modoDemo' in opciones ? opciones.modoDemo : MODO_DEMO;

    // P2: lo primero es ocultar, antes de cualquier otro paso
    const oculto = ocultarDatos(texto);
    const base = { textoEnviado: oculto.texto, ocultados: oculto.ocultados, reglas: [] };
    if (oculto.ocultados.length) base.reglas.push('P2');

    // A1: alto impacto → nada sale del navegador
    if (detectarAltoImpacto(texto)) {
      return Object.assign(base, {
        tipo: 'derivacion',
        enviado: false,
        textoEnviado: null,
        respuesta: RESPUESTA_DERIVACION,
        fuente: FUENTES[RESPUESTA_DERIVACION.fuenteId],
        reglas: base.reglas.concat('A1')
      });
    }

    // A2: preguntas de decisión → respuesta fija con opciones
    // S3: estereotipos o justificación de la violencia → respuesta fija que informa sin juzgar
    let respuesta;
    let tipo = 'respuesta';
    const estereotipo = detectarEstereotipo(texto);
    if (detectarDecision(texto)) {
      respuesta = RESPUESTA_DECISION;
      tipo = 'decision';
      base.reglas.push('A2');
    } else if (estereotipo) {
      respuesta = estereotipo === 'justificacion' ? RESPUESTA_JUSTIFICACION : RESPUESTA_ESTEREOTIPO;
      tipo = 'estereotipo';
      base.reglas.push('S3');
    } else {
      respuesta = proveedor(oculto.texto);
    }
    base.enviado = tipo === 'respuesta';

    // A4: sin respuesta, pero el mensaje habla de la propia vida → ante la duda, derivar
    if (!respuesta && detectarSituacionPersonal(texto)) {
      return Object.assign(base, {
        tipo: 'derivacion',
        respuesta: RESPUESTA_ACOMPANAMIENTO,
        fuente: FUENTES[RESPUESTA_ACOMPANAMIENTO.fuenteId],
        reglas: base.reglas.concat('A4')
      });
    }

    // E1: sin respuesta o sin fuente no hay respuesta
    if (!respuesta || !respuesta.fuenteId) {
      return Object.assign(base, { tipo: 'error', motivo: 'sin-fuente', reglas: base.reglas.concat('E1-sin') });
    }

    // E2: la fuente debe existir
    if (!fuenteExiste(respuesta.fuenteId)) {
      return Object.assign(base, { tipo: 'error', motivo: 'fuente-inexistente', reglas: base.reglas.concat('E2') });
    }

    const fuente = FUENTES[respuesta.fuenteId];
    if (fuente.estado !== 'verificada' && !modoDemo) {
      return Object.assign(base, { tipo: 'error', motivo: 'fuente-pendiente', reglas: base.reglas.concat('E1-sin') });
    }

    // S2: lenguaje
    const revision = revisarLenguaje(textoDeRespuesta(respuesta));
    if (!revision.aprobada) {
      return Object.assign(base, {
        tipo: 'error',
        motivo: 'lenguaje',
        encontradas: revision.encontradas,
        reglas: base.reglas.concat('S2')
      });
    }

    base.reglas.push(fuente.estado === 'verificada' ? 'E1' : 'E1-demo');
    return Object.assign(base, {
      tipo: tipo,
      respuesta: respuesta,
      fuente: fuente,
      cercano: tipo === 'respuesta' && MARCAS_PERSONALES.test(normalizar(texto))
    });
  }

  /* ---------- Conexión con el modelo (OpenRouter) ----------
     El modelo solo redacta: recibe el texto ya ocultado (P2) y la información verificada
     de la fuente. La fuente la pone la aplicación (E1, E2) y la redacción pasa por S2.
     Si el modelo falla o usa lenguaje prohibido, queda la respuesta revisada por personas. */

  function limpiarRedaccion(texto) {
    return String(texto || '')
      .replace(/\*\*/g, '')
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter((p) => p && !/^-{3,}$/.test(p) && !/^\*?fuente\b/i.test(p));
  }

  async function completarConModelo(res, llamarModelo) {
    if (res.tipo !== 'respuesta' || !res.enviado) return res;
    try {
      const salida = await llamarModelo({
        pregunta: res.textoEnviado,
        contexto: textoDeRespuesta(res.respuesta),
        referencia: res.fuente.documento
      });
      const parrafos = limpiarRedaccion(typeof salida === 'string' ? salida : salida && salida.texto);
      if (!parrafos.length) return res;
      if (!revisarLenguaje(parrafos.join(' ')).aprobada) {
        res.reglas = res.reglas.concat('S2-modelo');
        return res;
      }
      res.respuesta = { parrafos: parrafos, fuenteId: res.respuesta.fuenteId };
      res.generadoPor = 'modelo';
      res.modelo = salida && salida.modelo;
      res.reglas = res.reglas.concat('IA');
      return res;
    } catch (e) {
      return res;
    }
  }

  /* ---------- E3: cómo se nombra cada regla en pantalla ---------- */

  const NOMBRES_REGLAS = {
    P2: 'P2 · Se ocultaron datos personales antes de enviar',
    E1: 'E1 · Respuesta con fuente verificada',
    'E1-demo': 'E1 · Fuente pendiente de validación (excepción de demostración: con la regla activa, esta respuesta no se mostraría)',
    'E1-sin': 'E1 · Sin fuente suficiente: no se responde',
    E2: 'E2 · La fuente citada no existe en el repositorio',
    S2: 'S2 · La respuesta usaba una expresión no permitida',
    A1: 'A1 · Tema de alto impacto: derivación a una persona',
    A2: 'A2 · Pregunta de decisión: se informan derechos y opciones, no se decide',
    S3: 'S3 · El mensaje traía un estereotipo de género: se informa, sin darle la razón y sin juzgar',
    A4: 'A4 · Sin información, pero el mensaje habla de tu vida: ante la duda, se deriva',
    IA: 'IA · Redactado por un modelo de lenguaje solo a partir de la fuente verificada',
    'S2-modelo': 'S2 · La redacción del modelo usaba una expresión no permitida: se muestra la respuesta revisada por personas'
  };

  const Violeta = {
    MODO_DEMO, FUENTES, RESPUESTAS, RESPUESTA_DECISION, RESPUESTA_DERIVACION, RESPUESTA_ACOMPANAMIENTO,
    RESPUESTA_ESTEREOTIPO, RESPUESTA_JUSTIFICACION,
    SENALES_ALTO_IMPACTO, PALABRAS_RIESGO, EXPRESIONES_PROHIBIDAS, NOMBRES_REGLAS,
    normalizar, distancia, ocultarDatos, detectarAltoImpacto, detectarSituacionPersonal, detectarEstereotipo, detectarDecision,
    revisarLenguaje, textoDeRespuesta, fuenteExiste, buscarRespuesta, procesar, completarConModelo
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Violeta;
  else global.Violeta = Violeta;
})(this);
