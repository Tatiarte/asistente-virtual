/* ==========================================================
   VIOLETA — calculadora de costos por tokens
   ========================================================== */

const PRESUPUESTO = 25;
const VOLUMENES = [100, 1000, 10000];

// Tarifas en USD por millón de tokens (API estándar, texto, sin caché)
const MODELOS = [
  { id: 'sonnet', nombre: 'Claude Sonnet 5.5', entrada: 2, salida: 10 },
  { id: 'haiku', nombre: 'Claude Haiku 5.5', entrada: 0.10, salida: 0.50 }
];
const FUENTE = 'https://platform.claude.com/docs/en/about-claude/pricing';
const FECHA = '15 de diciembre de 2026';

// Dos versiones del contexto de una misma consulta
const VERSIONES = {
  base: {
    instrucciones: 'Eres Violeta, un asistente virtual que informa sobre la prevención de violencias basadas en género en Colombia. Responde en español claro, con un tono cálido y sin juzgar. Informa las opciones, pero no decidas por la persona. No inventes leyes ni fuentes: usa solo las fuentes de esta lista y cítalas al final. No uses expresiones que normalicen la violencia, culpen a la víctima o etiqueten a alguien como agresor. Si el mensaje muestra riesgo para la vida o la integridad, recomienda la Línea 155 y la Línea 123. Si el mensaje trae un estereotipo de género, informa sin darle la razón y sin juzgar. Responde en máximo tres párrafos.\nFuentes: F01 Ley 1257 de 2008. F02 Ley 1761 de 2015. F03 Guía de prevención de VBG. F05 Línea 155 y Línea 123. F07 Ley 1257 de 2008, artículo 2.',
    mensaje: 'Ayer me explicaste qué es la violencia económica. Vivo en Medellín, tengo 34 años y trabajo en una panadería. Mi pareja me pide la clave del banco y revisa todo lo que gasto. ¿Eso también es violencia económica?',
    respuesta: 'Lo que describes puede ser una forma de violencia económica. Ocurre cuando una persona controla el dinero de otra, le pide sus claves, revisa cada gasto o le impide manejar sus propios ingresos.\n\nNo tienes que demostrar nada para pedir orientación. Si quieres hablar con alguien, la Línea 155 brinda orientación gratuita a mujeres en todo el país.\n\nFuente: Ley 1257 de 2008, artículo 2.'
  },
  ajustada: {
    instrucciones: 'Eres Violeta. Informa sobre violencias basadas en género en Colombia, en español claro y sin juzgar. No decidas por la persona ni inventes fuentes. Máximo dos párrafos.',
    mensaje: 'Mi pareja me pide la clave del banco y revisa todo lo que gasto. ¿Eso también es violencia económica?',
    respuesta: 'Puede ser violencia económica: ocurre cuando alguien controla tu dinero, te pide tus claves o revisa cada gasto.\n\nSi quieres orientación, la Línea 155 es gratuita.'
  }
};

// Casos de prueba (texto ficticio). referencia = tokenizador web de OpenAI, opción GPT-5.x & O1/3, 15 dic 2026
const PRUEBAS = [
  { caso: '1 · Corto', texto: '¿Qué es la violencia económica?', referencia: 6 },
  { caso: '2 · Con tildes y signos', texto: '¿Es normal que revise mi celular? ¡Ya no sé qué pensar!', referencia: 15 },
  { caso: '3 · Con historial', texto: VERSIONES.base.mensaje, referencia: 50 },
  { caso: '3 · Recortado', texto: VERSIONES.ajustada.mensaje, referencia: 23 }
];

/* ---------- Utilidades ---------- */

const $ = (id) => document.getElementById(id);

function estimarTokens(texto) {
  return Math.ceil([...texto].length / 4);
}

function costoPorLlamada(modelo, entrada, salida) {
  return (entrada * modelo.entrada + salida * modelo.salida) / 1000000;
}

function usd(valor, decimales) {
  return 'USD ' + valor.toLocaleString('es-CO', { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
}

function modeloElegido() {
  return MODELOS.find((m) => m.id === $('modelo').value);
}

// Lee un campo de tokens: devuelve un número o un mensaje de error (nunca convierte vacío en 0)
function leerTokens(id, nombre) {
  const valor = $(id).value.trim();
  if (valor === '') return { error: `Falta el número de tokens de ${nombre}.` };
  const numero = Number(valor);
  if (!Number.isInteger(numero) || numero < 0) return { error: `Los tokens de ${nombre} deben ser un número entero, sin negativos.` };
  return { numero };
}

/* ---------- Secciones ---------- */

function pintarModelo() {
  const m = modeloElegido();
  $('datos-modelo').innerHTML =
    `Entrada: <strong>${usd(m.entrada, 2)}</strong> · Salida: <strong>${usd(m.salida, 2)}</strong> por millón<br>` +
    `Fuente: <a href="${FUENTE}" target="_blank" rel="noopener">Anthropic · Pricing</a> · ${FECHA}`;
}

function pintarConteos() {
  [['txt-instrucciones', 'conteo-instrucciones'], ['txt-mensaje', 'conteo-mensaje'], ['txt-respuesta', 'conteo-respuesta']].forEach(([campo, salida]) => {
    const texto = $(campo).value;
    $(salida).textContent = `${[...texto].length} caracteres ≈ ${estimarTokens(texto)} tokens`;
  });
}

function calcular() {
  const entrada = leerTokens('tokens-entrada', 'entrada');
  const salida = leerTokens('tokens-salida', 'salida');
  const error = entrada.error || salida.error;

  $('error').hidden = !error;
  $('error').textContent = error || '';

  if (error) {
    $('costo-llamada').textContent = '—';
    $('tabla-volumen').innerHTML = VOLUMENES.map((v) => `<tr><td>${v.toLocaleString('es-CO')}</td><td>—</td><td>—</td></tr>`).join('');
    return;
  }

  const porLlamada = costoPorLlamada(modeloElegido(), entrada.numero, salida.numero);
  $('costo-llamada').textContent = `${usd(porLlamada, 6)} por llamada`;
  $('tabla-volumen').innerHTML = VOLUMENES.map((v) => {
    const total = porLlamada * v; // se multiplica antes de redondear
    const cabe = total <= PRESUPUESTO;
    return `<tr><td>${v.toLocaleString('es-CO')}</td><td>${usd(total, 2)}</td>` +
      `<td class="${cabe ? 'cabe' : 'no-cabe'}">${cabe ? 'Sí cabe' : 'No cabe'}</td></tr>`;
  }).join('');
}

function pintarVersiones() {
  const m = modeloElegido();
  $('tabla-versiones').innerHTML = [['base', 'A · Base'], ['ajustada', 'B · Ajustada']].map(([clave, nombre]) => {
    const v = VERSIONES[clave];
    const entrada = estimarTokens(v.instrucciones) + estimarTokens(v.mensaje);
    const salida = estimarTokens(v.respuesta);
    const porLlamada = costoPorLlamada(m, entrada, salida);
    const mes = porLlamada * 10000;
    const cabe = mes <= PRESUPUESTO;
    return `<tr><td>${nombre}</td><td>${entrada}</td><td>${salida}</td><td>${usd(porLlamada, 6)}</td>` +
      `<td>${usd(mes, 2)}</td><td class="${cabe ? 'cabe' : 'no-cabe'}">${cabe ? 'Sí' : 'No'}</td></tr>`;
  }).join('');
}

function pintarPruebas() {
  $('tabla-pruebas').innerHTML = PRUEBAS.map((p, i) => {
    return `<tr><td>${p.caso}</td><td>${p.texto}</td><td>${[...p.texto].length}</td>` +
      `<td>${estimarTokens(p.texto)}</td>` +
      `<td><input type="number" min="0" step="1" data-prueba="${i}" value="${p.referencia}" aria-label="Tokens según el tokenizador, caso ${p.caso}"></td>` +
      `<td id="dif-${i}">—</td></tr>`;
  }).join('');
  document.querySelectorAll('[data-prueba]').forEach(compararPrueba);
}

function compararPrueba(input) {
  const i = Number(input.dataset.prueba);
  const valor = input.value.trim();
  const celda = $(`dif-${i}`);
  if (valor === '' || Number(valor) <= 0) {
    celda.textContent = '—';
    return;
  }
  const referencia = Number(valor);
  const estimacion = estimarTokens(PRUEBAS[i].texto);
  const porcentaje = Math.round((estimacion - referencia) / referencia * 100);
  celda.textContent = `${porcentaje > 0 ? '+' : ''}${porcentaje} %`;
}

function cargarVersion(clave) {
  const v = VERSIONES[clave];
  $('txt-instrucciones').value = v.instrucciones;
  $('txt-mensaje').value = v.mensaje;
  $('txt-respuesta').value = v.respuesta;
  document.querySelectorAll('[data-version]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.version === clave)));
  pintarConteos();
}

function usarEstimacion() {
  $('tokens-entrada').value = estimarTokens($('txt-instrucciones').value) + estimarTokens($('txt-mensaje').value);
  $('tokens-salida').value = estimarTokens($('txt-respuesta').value);
  $('metodo').value = 'estimador';
  calcular();
  $('tokens-entrada').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// 800 de entrada y 300 de salida a USD 2 / USD 10 deben dar USD 4,60 por 1.000 consultas
function pruebaControl() {
  $('modelo').value = 'sonnet';
  $('tokens-entrada').value = 800;
  $('tokens-salida').value = 300;
  pintarModelo();
  pintarVersiones();
  calcular();
  const mil = costoPorLlamada(modeloElegido(), 800, 300) * 1000;
  const ok = Math.abs(mil - 4.6) < 0.000001;
  $('resultado-control').hidden = false;
  $('resultado-control').className = 'control ' + (ok ? 'cabe' : 'no-cabe');
  $('resultado-control').textContent = `${ok ? '✓' : '✗'} 1.000 consultas = ${usd(mil, 2)} (se esperaba USD 4,60)`;
}

/* ---------- Inicio ---------- */

$('modelo').innerHTML = MODELOS.map((m) => `<option value="${m.id}">${m.nombre}</option>`).join('');

$('modelo').addEventListener('change', () => { pintarModelo(); pintarVersiones(); calcular(); });
['tokens-entrada', 'tokens-salida'].forEach((id) => $(id).addEventListener('input', calcular));
['txt-instrucciones', 'txt-mensaje', 'txt-respuesta'].forEach((id) => $(id).addEventListener('input', pintarConteos));
document.querySelectorAll('[data-version]').forEach((b) => b.addEventListener('click', () => cargarVersion(b.dataset.version)));
$('btn-usar').addEventListener('click', usarEstimacion);
$('btn-control').addEventListener('click', pruebaControl);
$('tabla-pruebas').addEventListener('input', (e) => { if (e.target.dataset.prueba) compararPrueba(e.target); });

pintarModelo();
cargarVersion('base');
pintarVersiones();
pintarPruebas();
usarEstimacion();
window.scrollTo(0, 0);
