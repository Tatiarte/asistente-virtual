/* ==========================================================
   VIOLETA — lógica del prototipo
   Estados: vacio · cargando · respuesta · error
   Todas las respuestas son simuladas (no hay modelo de IA).
   ========================================================== */

(function () {
  'use strict';

  const TIEMPO_CARGA = 1800; // ms de simulación

  const SUGERENCIAS = [
    '¿Qué es la violencia económica?',
    '¿Cómo reconocer comportamientos de control?',
    '¿Qué son los estereotipos de género?',
    '¿Cuál es la diferencia entre un conflicto y una situación de violencia?'
  ];

  /* ---------- Fuentes ---------- */

  const LEY_1257 = {
    institucion: 'Congreso de la República de Colombia',
    anio: '2008',
    url: 'http://www.secretariasenado.gov.co/senado/basedoc/ley_1257_2008.html',
    enlaceTexto: 'secretariasenado.gov.co'
  };

  /* ---------- Respuestas simuladas ----------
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
      fuente: {
        demo: true,
        documento: 'Fuente pendiente de validación',
        institucion: 'Por definir',
        anio: 'Por definir',
        url: null
      }
    },
    {
      id: 'estereotipos',
      claves: ['estereotip', 'roles de genero', 'rol de genero', 'prejuicio'],
      parrafos: [
        'Un estereotipo de género es una idea preconcebida sobre las características, atributos o funciones que mujeres y hombres deberían tener o cumplir por el hecho de serlo.',
        'Por ejemplo: «las mujeres son las responsables naturales del cuidado» o «los hombres no expresan sus emociones». Los estereotipos restringen las decisiones de las personas y contribuyen a naturalizar desigualdades y violencias.'
      ],
      cierre: 'La Convención CEDAW obliga a los Estados a modificar los patrones socioculturales basados en funciones estereotipadas de hombres y mujeres.',
      fuente: {
        documento: 'Convención sobre la eliminación de todas las formas de discriminación contra la mujer (CEDAW), artículo 5',
        institucion: 'Asamblea General de las Naciones Unidas',
        anio: '1979',
        url: 'https://www.ohchr.org/es/instruments-mechanisms/instruments/convention-elimination-all-forms-discrimination-against-women',
        enlaceTexto: 'ohchr.org'
      }
    },
    {
      id: 'economica',
      claves: ['violencia economica', 'economic', 'dinero', 'finanzas', 'ingresos', 'patrimon', 'salario'],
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
      fuente: Object.assign({
        documento: 'Ley 1257 de 2008, artículo 2 (definición de violencia económica)'
      }, LEY_1257)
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
      fuente: Object.assign({
        documento: 'Ley 1257 de 2008, artículo 3, literal a (daño psicológico)'
      }, LEY_1257)
    }
  ];

  /* Registro cercano: consultas formuladas desde la experiencia personal */
  const MARCAS_PERSONALES = /\b(mi|mis|me|yo|conmigo|nos|mio|mia)\b/;
  const INTRO_CERCANA = 'Gracias por escribir. No puedo determinar qué ocurre en una relación concreta, pero sí explicarte qué se reconoce en estos casos para que tengas más elementos para identificarlo.';
  const CIERRE_CERCANO = 'Si quieres conversarlo con alguien, tienes disponible la opción «Hablar con una persona».';

  /* ---------- Referencias al DOM ---------- */

  const $ = (sel) => document.querySelector(sel);
  const chat = $('#chat');
  const bienvenida = $('#bienvenida');
  const contSugerencias = $('#sugerencias');
  const mensajes = $('#mensajes');
  const form = $('#form-consulta');
  const campo = $('#campo-consulta');
  const btnEnviar = $('#btn-enviar');
  const tplAvatar = $('#tpl-avatar');
  const ventanas = {
    acerca: $('#ventana-acerca'),
    persona: $('#ventana-persona'),
    historial: $('#ventana-historial')
  };

  let estado = 'vacio';
  const historial = [];

  /* ---------- Utilidades ---------- */

  function el(tag, attrs, hijos) {
    const nodo = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => {
        if (k === 'texto') nodo.textContent = attrs[k];
        else if (k === 'clase') nodo.className = attrs[k];
        else nodo.setAttribute(k, attrs[k]);
      });
    }
    (hijos || []).forEach((h) => h && nodo.appendChild(h));
    return nodo;
  }

  function normalizar(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  function desplazarAlFinal() {
    requestAnimationFrame(() => { chat.scrollTop = chat.scrollHeight; });
  }

  function hora() {
    return new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
  }

  function setEstado(nuevo) {
    estado = nuevo;
    document.body.dataset.state = nuevo;
    const bloqueado = nuevo === 'cargando';
    campo.disabled = bloqueado;
    btnEnviar.disabled = bloqueado;
    if (!bloqueado) campo.focus();
  }

  function enfocarCampo() {
    campo.focus();
    form.classList.remove('atencion');
    void form.offsetWidth; // reinicia la animación
    form.classList.add('atencion');
  }

  /* ---------- Construcción de mensajes ---------- */

  function crearBotonSugerencia(texto) {
    return el('button', { type: 'button', clase: 'sugerencia', texto: texto, 'data-pregunta': texto });
  }

  function mensajeVioleta(claseExtra, contenido) {
    const burbuja = el('div', { clase: 'burbuja' }, contenido);
    const msg = el('article', { clase: 'msg msg--violeta ' + (claseExtra || '') }, [
      tplAvatar.content.firstElementChild.cloneNode(true),
      burbuja
    ]);
    mensajes.appendChild(msg);
    desplazarAlFinal();
    return msg;
  }

  function agregarMensajeUsuario(texto) {
    const msg = el('article', { clase: 'msg msg--usuario' }, [
      el('div', { clase: 'burbuja', texto: texto })
    ]);
    mensajes.appendChild(msg);
    desplazarAlFinal();
    return msg;
  }

  function agregarCargando() {
    const semillas = el('div', { clase: 'semillas', 'aria-hidden': 'true' }, [
      el('span'), el('span'), el('span')
    ]);
    const texto = el('p', { clase: 'cargando-texto' }, [
      el('strong', { texto: 'Pensando… ' }),
      document.createTextNode('Estamos buscando información para orientarte')
    ]);
    return mensajeVioleta('msg--cargando', [semillas, texto]);
  }

  function crearFuente(f) {
    const datos = el('dl', { clase: 'fuente-datos' }, [
      el('dt', { texto: 'Institución' }), el('dd', { texto: f.institucion }),
      el('dt', { texto: 'Año' }), el('dd', { texto: f.anio }),
      el('dt', { texto: 'Enlace' }),
      el('dd', null, [
        f.url
          ? el('a', { href: f.url, target: '_blank', rel: 'noopener', texto: f.enlaceTexto })
          : document.createTextNode('No disponible')
      ])
    ]);

    const boton = f.url
      ? el('a', { clase: 'btn btn-primario', href: f.url, target: '_blank', rel: 'noopener', texto: 'Consultar fuente' })
      : el('button', { type: 'button', clase: 'btn', disabled: '', texto: 'Consultar fuente' });

    return el('aside', { clase: 'fuente' + (f.demo ? ' fuente--demo' : ''), 'aria-label': 'Fuente documental' }, [
      el('p', {
        clase: 'fuente-etiqueta',
        texto: f.demo ? 'Contenido de demostración · Sin fuente verificada' : 'Fuente documental'
      }),
      el('p', { clase: 'fuente-documento', texto: f.documento }),
      f.demo
        ? el('p', { texto: 'Esta respuesta es un ejemplo y debe validarse con una fuente documental antes de usarse.' })
        : null,
      datos,
      boton
    ]);
  }

  function crearValoracion() {
    const pregunta = el('div', { clase: 'valoracion-pregunta' }, [
      el('span', { texto: '¿Te fue útil esta información?' }),
      el('button', { type: 'button', clase: 'btn btn-valorar', 'data-valor': 'si', 'aria-pressed': 'false', texto: 'Sí' }),
      el('button', { type: 'button', clase: 'btn btn-valorar', 'data-valor': 'no', 'aria-pressed': 'false', texto: 'No del todo' })
    ]);
    const otra = el('button', { type: 'button', clase: 'btn', 'data-accion': 'otra', texto: 'Realizar otra pregunta' });
    return el('div', { clase: 'valoracion' }, [pregunta, otra]);
  }

  function agregarRespuesta(r, cercano) {
    const contenido = [];
    if (cercano) contenido.push(el('p', { clase: 'intro-cercana', texto: INTRO_CERCANA }));
    r.parrafos.forEach((p) => contenido.push(el('p', { texto: p })));
    if (r.lista) {
      contenido.push(el('p', { clase: 'lista-titulo', texto: r.lista.titulo }));
      contenido.push(el('ul', null, r.lista.items.map((i) => el('li', { texto: i }))));
    }
    if (r.cierre) contenido.push(el('p', { texto: r.cierre }));
    if (cercano) contenido.push(el('p', { texto: CIERRE_CERCANO }));
    contenido.push(crearFuente(r.fuente));
    contenido.push(crearValoracion());
    return mensajeVioleta('msg--respuesta', contenido);
  }

  function agregarError(consulta) {
    const icono = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icono.setAttribute('viewBox', '0 0 32 32');
    icono.setAttribute('aria-hidden', 'true');
    icono.innerHTML =
      '<circle cx="16" cy="16" r="15" fill="#F0DEDA"/>' +
      '<path d="M16 25 V14" stroke="#242424" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M16 14 C12 13 10 10 10 7 C14 7 16 10 16 14 Z M16 14 C20 13 22 10 22 7 C18 7 16 10 16 14 Z" fill="#A92732"/>';

    const acciones = el('div', { clase: 'acciones' }, [
      el('button', { type: 'button', clase: 'btn btn-primario', 'data-accion': 'reintentar', texto: 'Intentar nuevamente' }),
      el('button', { type: 'button', clase: 'btn', 'data-accion': 'temas', texto: 'Explorar otros temas' }),
      el('button', { type: 'button', clase: 'btn', 'data-accion': 'persona', texto: 'Hablar con una persona' })
    ]);

    const msg = mensajeVioleta('msg--error', [
      el('div', { clase: 'error-cabecera' }, [icono, el('h4', { texto: 'No encontramos información suficiente' })]),
      el('p', { texto: 'No encontramos información suficiente para responder tu pregunta. No queremos proporcionarte información que pueda ser incorrecta. Puedes intentar formularla de otra manera o consultar con una persona que pueda orientarte.' }),
      acciones
    ]);
    msg.dataset.consulta = consulta;
    return msg;
  }

  function agregarTemas() {
    mensajeVioleta('msg--temas', [
      el('p', { clase: 'temas-titulo', texto: 'Temas que puedo explicarte' }),
      el('div', { clase: 'temas' }, SUGERENCIAS.map(crearBotonSugerencia))
    ]);
  }

  /* ---------- Flujo de consulta ---------- */

  function buscarRespuesta(texto) {
    const t = normalizar(texto);
    return RESPUESTAS.find((r) => r.claves.some((c) => t.includes(c))) || null;
  }

  function enviar(texto) {
    texto = texto.trim();
    if (!texto || estado === 'cargando') return;

    bienvenida.hidden = true; // las sugerencias desaparecen al empezar
    campo.value = '';

    const msgUsuario = agregarMensajeUsuario(texto);
    setEstado('cargando');
    const cargando = agregarCargando();

    setTimeout(() => {
      cargando.remove();
      const r = buscarRespuesta(texto);
      if (r) {
        agregarRespuesta(r, MARCAS_PERSONALES.test(normalizar(texto)));
        setEstado('respuesta');
      } else {
        agregarError(texto);
        setEstado('error');
      }
      // La respuesta se lee desde la pregunta, no desde el final
      requestAnimationFrame(() => msgUsuario.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      historial.push({ texto: texto, hora: hora(), resultado: r ? 'respuesta' : 'error', nodo: msgUsuario });
    }, TIEMPO_CARGA);
  }

  /* ---------- Historial ---------- */

  function pintarHistorial() {
    const lista = $('#historial-lista');
    lista.innerHTML = '';
    $('#historial-vacio').hidden = historial.length > 0;

    historial.slice().reverse().forEach((h) => {
      const meta = el('span', {
        clase: 'historial-meta' + (h.resultado === 'error' ? ' sin-info' : ''),
        texto: h.hora + ' · ' + (h.resultado === 'error' ? 'sin información' : 'con fuente')
      });
      const boton = el('button', { type: 'button', clase: 'historial-item' }, [
        el('span', { texto: h.texto }), meta
      ]);
      boton.addEventListener('click', () => {
        ventanas.historial.close();
        h.nodo.scrollIntoView({ behavior: 'smooth', block: 'start' });
        h.nodo.classList.remove('resaltado');
        void h.nodo.offsetWidth;
        h.nodo.classList.add('resaltado');
      });
      lista.appendChild(el('li', null, [boton]));
    });
  }

  /* ---------- Eventos ---------- */

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    enviar(campo.value);
  });

  SUGERENCIAS.forEach((s) => contSugerencias.appendChild(crearBotonSugerencia(s)));

  // Delegación: sugerencias, acciones y valoraciones dentro de la conversación
  document.addEventListener('click', (e) => {
    const sugerencia = e.target.closest('[data-pregunta]');
    if (sugerencia) { enviar(sugerencia.dataset.pregunta); return; }

    const valorar = e.target.closest('.btn-valorar');
    if (valorar) {
      const caja = valorar.closest('.valoracion-pregunta');
      caja.innerHTML = '';
      caja.appendChild(el('p', {
        clase: 'valoracion-gracias',
        texto: valorar.dataset.valor === 'si'
          ? 'Gracias por tu valoración.'
          : 'Gracias. Tu valoración ayuda a mejorar las respuestas de Violeta.'
      }));
      return;
    }

    const accion = e.target.closest('[data-accion]');
    if (!accion) return;

    switch (accion.dataset.accion) {
      case 'persona':
        ventanas.persona.showModal();
        break;
      case 'otra':
        enfocarCampo();
        break;
      case 'reintentar':
        campo.value = accion.closest('.msg--error').dataset.consulta || '';
        enfocarCampo();
        campo.select();
        break;
      case 'temas':
        agregarTemas();
        break;
    }
  });

  $('#btn-acerca').addEventListener('click', () => ventanas.acerca.showModal());
  $('#btn-historial').addEventListener('click', () => {
    pintarHistorial();
    ventanas.historial.showModal();
  });

  // Cerrar ventanas al hacer clic fuera de ellas
  Object.values(ventanas).forEach((v) => {
    v.addEventListener('click', (e) => {
      if (e.target !== v) return;
      const r = v.getBoundingClientRect();
      const fuera = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      if (fuera) v.close();
    });
  });

  setEstado('vacio');
})();
