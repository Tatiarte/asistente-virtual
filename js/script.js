/* ==========================================================
   VIOLETA — lógica del prototipo
   Estados: vacio · cargando · respuesta · error · derivacion
   Las reglas de uso responsable viven en reglas.js.
   Las respuestas informativas las redacta un modelo por OpenRouter
   (función de servidor en Netlify); sin conexión, se usan las simuladas.
   ========================================================== */

(function () {
  'use strict';

  const V = window.Violeta;
  const TIEMPO_CARGA = 1800; // ms de simulación
  const URL_MODELO = '/.netlify/functions/violeta';
  const ESPERA_MAXIMA = 20000; // ms antes de quedarse con la respuesta simulada

  const SUGERENCIAS = [
    '¿Qué es la violencia económica?',
    '¿Cómo reconocer comportamientos de control?',
    '¿Qué son los estereotipos de género?',
    '¿Cuál es la diferencia entre un conflicto y una situación de violencia?'
  ];

  const INTRO_CERCANA = 'Gracias por escribir. No puedo determinar qué ocurre en una relación concreta, pero sí explicarte qué se reconoce en estos casos para que tengas más elementos para identificarlo.';
  const CIERRE_CERCANO = 'Si quieres conversarlo con alguien, tienes disponible la opción «Hablar con una persona».';

  /* ---------- Referencias al DOM ---------- */

  const $ = (sel) => document.querySelector(sel);
  const chat = $('#chat');
  const bienvenida = $('#bienvenida');
  const contSugerencias = $('#sugerencias');
  const consentimiento = $('#consentimiento');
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
  let consentido = false; // C1: nada se envía sin aceptar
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

  function desplazarAlFinal() {
    requestAnimationFrame(() => { chat.scrollTop = chat.scrollHeight; });
  }

  function hora() {
    return new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
  }

  function setEstado(nuevo) {
    estado = nuevo;
    document.body.dataset.state = nuevo;
    const bloqueado = nuevo === 'cargando' || !consentido;
    campo.disabled = bloqueado;
    btnEnviar.disabled = bloqueado;
    contSugerencias.querySelectorAll('button').forEach((b) => { b.disabled = !consentido; });
    if (!bloqueado) campo.focus();
  }

  function enfocarCampo() {
    campo.focus();
    form.classList.remove('atencion');
    void form.offsetWidth; // reinicia la animación
    form.classList.add('atencion');
  }

  function iconoHoja() {
    const icono = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icono.setAttribute('viewBox', '0 0 32 32');
    icono.setAttribute('aria-hidden', 'true');
    icono.innerHTML =
      '<circle cx="16" cy="16" r="15" fill="#F0DEDA"/>' +
      '<path d="M16 25 V14" stroke="#242424" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M16 14 C12 13 10 10 10 7 C14 7 16 10 16 14 Z M16 14 C20 13 22 10 22 7 C18 7 16 10 16 14 Z" fill="#A92732"/>';
    return icono;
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

  // P2, P3 y A1: qué pasó con el mensaje antes de viajar
  function crearNotaEnvio(res) {
    if (res.tipo === 'derivacion' && !res.enviado) {
      return el('p', { clase: 'nota-envio', texto: 'Este mensaje no se envió al servicio de IA (regla A1).' });
    }
    if (res.tipo === 'decision') {
      return el('p', { clase: 'nota-envio', texto: 'Respuesta fija: este mensaje no se envió al servicio de IA (regla A2).' });
    }
    if (res.tipo === 'estereotipo') {
      return el('p', { clase: 'nota-envio', texto: 'Respuesta fija: este mensaje no se envió al servicio de IA (regla S3).' });
    }
    if (!res.ocultados.length) return null;

    const resumen = res.ocultados.map((o) => o.cantidad + ' ' + o.tipo + (o.cantidad > 1 ? 's' : '')).join(', ');
    return el('div', { clase: 'nota-envio' }, [
      el('p', { texto: 'Antes de enviar se ocultó: ' + resumen + ' (regla P2).' }),
      el('details', null, [
        el('summary', { texto: 'Ver lo que se envió' }),
        el('p', { clase: 'texto-enviado', texto: res.textoEnviado })
      ])
    ]);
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

  // C2 y E3: quién escribió la respuesta y qué regla se aplicó
  function crearTransparencia(generadoPorIA, reglas, etiqueta) {
    return el('div', { clase: 'transparencia' }, [
      el('span', {
        clase: 'etiqueta-origen' + (generadoPorIA ? ' etiqueta-origen--ia' : ''),
        texto: etiqueta || (generadoPorIA ? 'Generado por IA · simulado en este prototipo' : 'Respuesta fija, escrita por personas')
      }),
      el('ul', { clase: 'reglas-aplicadas', 'aria-label': 'Reglas aplicadas' },
        reglas.map((r) => el('li', { texto: V.NOMBRES_REGLAS[r] || r })))
    ]);
  }

  function crearFuente(f) {
    const pendiente = f.estado !== 'verificada';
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

    return el('aside', { clase: 'fuente' + (pendiente ? ' fuente--demo' : ''), 'aria-label': 'Fuente documental' }, [
      el('p', {
        clase: 'fuente-etiqueta',
        texto: pendiente ? 'Contenido de demostración · Sin fuente verificada' : 'Fuente documental'
      }),
      el('p', { clase: 'fuente-documento', texto: f.documento }),
      pendiente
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

  function cuerpoRespuesta(r, cercano) {
    const contenido = [];
    if (cercano) contenido.push(el('p', { clase: 'intro-cercana', texto: INTRO_CERCANA }));
    r.parrafos.forEach((p) => contenido.push(el('p', { texto: p })));
    if (r.lista) {
      contenido.push(el('p', { clase: 'lista-titulo', texto: r.lista.titulo }));
      contenido.push(el('ul', null, r.lista.items.map((i) => el('li', { texto: i }))));
    }
    if (r.cierre) contenido.push(el('p', { texto: r.cierre }));
    if (cercano) contenido.push(el('p', { texto: CIERRE_CERCANO }));
    return contenido;
  }

  function agregarRespuesta(res) {
    const contenido = cuerpoRespuesta(res.respuesta, res.cercano);
    contenido.push(crearFuente(res.fuente));
    contenido.push(crearValoracion());
    const etiqueta = res.generadoPor === 'modelo' ? `Generado por IA · ${res.modelo || 'modelo de lenguaje'}` : null;
    contenido.push(crearTransparencia(true, res.reglas, etiqueta));
    return mensajeVioleta('msg--respuesta', contenido);
  }

  // A2: informa derechos y opciones; la acción principal es hablar con una persona
  function agregarDecision(res) {
    const contenido = cuerpoRespuesta(res.respuesta, false);
    contenido.push(crearFuente(res.fuente));
    contenido.push(el('div', { clase: 'acciones' }, [
      el('button', { type: 'button', clase: 'btn btn-primario', 'data-accion': 'persona', texto: 'Hablar con una persona' }),
      el('button', { type: 'button', clase: 'btn', 'data-accion': 'otra', texto: 'Realizar otra pregunta' })
    ]));
    contenido.push(crearTransparencia(false, res.reglas));
    return mensajeVioleta('msg--decision', contenido);
  }

  // S3: informa sobre estereotipos sin darle la razón al mensaje y sin juzgar a quien escribe
  function agregarEstereotipo(res) {
    const contenido = cuerpoRespuesta(res.respuesta, false);
    contenido.push(crearFuente(res.fuente));
    contenido.push(el('div', { clase: 'acciones' }, [
      el('button', { type: 'button', clase: 'btn', 'data-accion': 'otra', texto: 'Realizar otra pregunta' })
    ]));
    contenido.push(crearTransparencia(false, res.reglas));
    return mensajeVioleta('msg--respuesta', contenido);
  }

  // A1 y A3: respuesta fija y derivación a contacto humano
  function agregarDerivacion(res) {
    const r = res.respuesta;
    const contactos = el('ul', { clase: 'contactos' }, r.contactos.map((c) =>
      el('li', null, [el('strong', { texto: c.nombre }), document.createTextNode(' · ' + c.detalle)])
    ));
    const f = res.fuente;
    return mensajeVioleta('msg--derivacion', [
      el('div', { clase: 'error-cabecera' }, [iconoHoja(), el('h4', { texto: r.titulo })]),
      ...r.parrafos.map((p) => el('p', { texto: p })),
      contactos,
      el('p', { clase: 'contactos-fuente' }, [
        document.createTextNode('Fuente: ' + f.documento + ', ' + f.institucion + ' · '),
        el('a', { href: f.url, target: '_blank', rel: 'noopener', texto: f.enlaceTexto })
      ]),
      el('div', { clase: 'acciones' }, [
        el('button', { type: 'button', clase: 'btn btn-primario', 'data-accion': 'persona', texto: 'Hablar con una persona' })
      ]),
      crearTransparencia(false, res.reglas)
    ]);
  }

  function agregarError(consulta, res) {
    const acciones = el('div', { clase: 'acciones' }, [
      el('button', { type: 'button', clase: 'btn btn-primario', 'data-accion': 'reintentar', texto: 'Intentar nuevamente' }),
      el('button', { type: 'button', clase: 'btn', 'data-accion': 'temas', texto: 'Explorar otros temas' }),
      el('button', { type: 'button', clase: 'btn', 'data-accion': 'persona', texto: 'Hablar con una persona' })
    ]);

    const msg = mensajeVioleta('msg--error', [
      el('div', { clase: 'error-cabecera' }, [iconoHoja(), el('h4', { texto: 'No encontramos información suficiente' })]),
      el('p', { texto: 'No encontramos información suficiente para responder tu pregunta. No queremos proporcionarte información que pueda ser incorrecta. Puedes intentar formularla de otra manera o consultar con una persona que pueda orientarte.' }),
      acciones,
      crearTransparencia(false, res.reglas)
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

  const MOSTRAR = {
    respuesta: agregarRespuesta,
    decision: agregarDecision,
    estereotipo: agregarEstereotipo,
    derivacion: agregarDerivacion
  };

  function enviar(texto) {
    texto = texto.trim();
    if (!texto || estado === 'cargando' || !consentido) return;

    bienvenida.hidden = true; // las sugerencias desaparecen al empezar
    campo.value = '';

    // Las reglas se aplican antes de que el mensaje viaje
    const res = V.procesar(texto);

    const msgUsuario = agregarMensajeUsuario(texto);
    const nota = crearNotaEnvio(res);
    if (nota) msgUsuario.appendChild(nota);

    function mostrar() {
      if (res.tipo === 'error') agregarError(texto, res);
      else MOSTRAR[res.tipo](res);
      setEstado(res.tipo === 'decision' || res.tipo === 'estereotipo' ? 'respuesta' : res.tipo);
      // La respuesta se lee desde la pregunta, no desde el final
      requestAnimationFrame(() => msgUsuario.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      historial.push({ texto: texto, hora: hora(), resultado: res.tipo, nodo: msgUsuario });
    }

    // A1: una situación de alto impacto no espera
    if (res.tipo === 'derivacion' && !res.enviado) { mostrar(); return; }

    setEstado('cargando');
    const cargando = agregarCargando();

    // Solo las respuestas informativas viajan al modelo, ya ocultadas
    if (res.tipo === 'respuesta' && res.enviado) {
      V.completarConModelo(res, llamarModelo).then(() => { cargando.remove(); mostrar(); });
      return;
    }
    setTimeout(() => { cargando.remove(); mostrar(); }, TIEMPO_CARGA);
  }

  // Pide la redacción a la función de servidor; si no responde, se usa la respuesta simulada
  async function llamarModelo(datos) {
    const control = new AbortController();
    const espera = setTimeout(() => control.abort(), ESPERA_MAXIMA);
    try {
      const r = await fetch(URL_MODELO, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
        signal: control.signal
      });
      if (!r.ok) throw new Error('sin conexión con el modelo');
      return await r.json();
    } finally {
      clearTimeout(espera);
    }
  }

  /* ---------- Historial ---------- */

  const ETIQUETAS_HISTORIAL = {
    respuesta: 'con fuente',
    decision: 'derechos y opciones',
    estereotipo: 'sobre estereotipos',
    derivacion: 'derivada a una persona',
    error: 'sin información'
  };

  function pintarHistorial() {
    const lista = $('#historial-lista');
    lista.innerHTML = '';
    $('#historial-vacio').hidden = historial.length > 0;

    historial.slice().reverse().forEach((h) => {
      const meta = el('span', {
        clase: 'historial-meta' + (h.resultado === 'error' || h.resultado === 'derivacion' ? ' sin-info' : ''),
        texto: h.hora + ' · ' + ETIQUETAS_HISTORIAL[h.resultado]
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

  // C1: aceptar las condiciones habilita la conversación
  $('#btn-aceptar').addEventListener('click', () => {
    consentido = true;
    consentimiento.classList.add('consentimiento--aceptado');
    consentimiento.querySelector('.consentimiento-confirmacion').hidden = false;
    $('#btn-aceptar').hidden = true;
    setEstado('vacio');
  });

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
