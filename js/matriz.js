/* ==========================================================
   VIOLETA — matriz de selección de proveedor
   ========================================================== */

// Criterios en el orden del video; 5 siempre es lo mejor para Violeta
const CRITERIOS = [
  { id: 'calidad', nombre: 'Calidad' },
  { id: 'costo', nombre: 'Costo' },
  { id: 'privacidad', nombre: 'Privacidad' },
  { id: 'latencia', nombre: 'Latencia' }
];

// Pesos de Violeta: privacidad > acceso (costo, latencia) > calidad
const PESOS_VIOLETA = { calidad: 0.15, costo: 0.30, privacidad: 0.35, latencia: 0.20 };

// El mismo modelo abierto en las opciones 2 y 3: solo cambia dónde corre
const OPCIONES = [
  { id: 'comercial', nombre: 'Comercial por API', modelo: 'Claude Haiku 5.5 (Anthropic)' },
  { id: 'propio', nombre: 'Abierto en servidor propio', modelo: 'Ministral 3 14B con Ollama' },
  { id: 'intermediario', nombre: 'Abierto vía intermediario', modelo: 'Ministral 3 14B por OpenRouter' }
];

// Puntajes de Violeta (18 dic 2026), con la evidencia de la sección 3
const PUNTAJES_VIOLETA = {
  comercial: { calidad: 4, costo: 4, privacidad: 2, latencia: 4 },
  propio: { calidad: 3, costo: 3, privacidad: 5, latencia: 3 },
  intermediario: { calidad: 3, costo: 4, privacidad: 1, latencia: 4 }
};
// Comercial: sin probar. Ministral 3 14B con instrucciones estrictas: pasa con reparos
const MINIMA_VIOLETA = { comercial: 'sin-probar', propio: 'pasa', intermediario: 'pasa' };

// Latencia medida el 18 dic 2026 en un Mac M2 Pro (32 GB), 3 preguntas de Violeta: el mejor caso
const LATENCIA_PROPIO = { primeraPalabra: '0,1 a 0,6 s', completa: '6,7 a 11 s' };

// Tarifas en USD por millón de tokens y consulta de Violeta (versión B de la calculadora)
const TARIFAS = {
  comercial: { entrada: 0.10, salida: 0.50 },
  intermediario: { entrada: 0.20, salida: 0.20 }
};
const CONSULTA = { entrada: 68, salida: 41 };
const CONSULTAS_MES = 10000;

// Ejemplo del video (bot de la tienda con las cuentas del fiado): totales esperados 3,5 · 4,0 · 3,5
const EJEMPLO_VIDEO = {
  pesos: { calidad: 0.3, costo: 0.2, privacidad: 0.4, latencia: 0.1 },
  puntajes: {
    comercial: { calidad: 5, costo: 2, privacidad: 3, latencia: 4 },
    propio: { calidad: 3, costo: 4, privacidad: 5, latencia: 3 },
    intermediario: { calidad: 4, costo: 4, privacidad: 3, latencia: 3 }
  },
  totales: { comercial: 3.5, propio: 4.0, intermediario: 3.5 }
};

/* ---------- Utilidades ---------- */

const $ = (id) => document.getElementById(id);

function numero(valor, decimales) {
  return valor.toLocaleString('es-CO', { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
}

function costoMensual(tarifa) {
  return (CONSULTA.entrada * tarifa.entrada + CONSULTA.salida * tarifa.salida) / 1000000 * CONSULTAS_MES;
}

// Lee un campo: devuelve un número o null si está vacío (vacío nunca es cero)
function leer(input) {
  const valor = input.value.trim();
  return valor === '' ? null : Number(valor);
}

function leerPesos() {
  const pesos = {};
  CRITERIOS.forEach((c) => { pesos[c.id] = leer($(`peso-${c.id}`)); });
  return pesos;
}

function leerPuntajes(opcion) {
  const puntajes = {};
  CRITERIOS.forEach((c) => { puntajes[c.id] = leer($(`p-${opcion}-${c.id}`)); });
  return puntajes;
}

// Total ponderado: suma de cada puntaje por su peso
function totalPonderado(puntajes, pesos) {
  return CRITERIOS.reduce((suma, c) => suma + puntajes[c.id] * pesos[c.id], 0);
}

/* ---------- Pintar ---------- */

function pintarPesos() {
  $('pesos').innerHTML = CRITERIOS.map((c) =>
    `<div><label for="peso-${c.id}">${c.nombre}</label>` +
    `<input type="number" id="peso-${c.id}" min="0" max="1" step="0.05" value="${PESOS_VIOLETA[c.id]}"></div>`
  ).join('');
}

function pintarMatriz() {
  $('cabecera').innerHTML = '<th>Opción</th>' + CRITERIOS.map((c) => `<th>${c.nombre}</th>`).join('') +
    '<th>Calidad mínima</th><th>Total</th>';
  $('tabla-matriz').innerHTML = OPCIONES.map((o) =>
    `<tr id="fila-${o.id}"><td class="opcion">${o.nombre}<small>${o.modelo}</small></td>` +
    CRITERIOS.map((c) =>
      `<td><input type="number" id="p-${o.id}-${c.id}" min="1" max="5" step="1" aria-label="${c.nombre}, ${o.nombre}"></td>`
    ).join('') +
    `<td><select id="minima-${o.id}" aria-label="Calidad mínima, ${o.nombre}">` +
    '<option value="sin-probar">Sin probar</option><option value="pasa">Pasa</option><option value="no-pasa">No pasa</option>' +
    `</select></td><td class="total" id="total-${o.id}">—</td></tr>`
  ).join('');
}

function pintarDatos() {
  const usd = (v) => 'USD ' + numero(v, 2);
  $('datos').innerHTML = [
    `<strong>Costo, 10.000 consultas al mes:</strong> Claude Haiku 5.5 ${usd(costoMensual(TARIFAS.comercial))}; Ministral 3 14B por OpenRouter ${usd(costoMensual(TARIFAS.intermediario))}; servidor propio USD 0 en tokens, pero hay que pagar y mantener el equipo.`,
    '<strong>Privacidad:</strong> con la API comercial, la conversación pasa por la empresa y se guarda un tiempo según su política. Con el intermediario pasa por OpenRouter y por Mistral. En el servidor propio no sale de la organización.',
    `<strong>Latencia:</strong> servidor propio medido en un Mac M2 Pro con 32 GB: primera palabra en ${LATENCIA_PROPIO.primeraPalabra}, respuesta completa en ${LATENCIA_PROPIO.completa}. Es el mejor caso: en un equipo modesto será más lento. Las opciones por API no se midieron.`,
    '<strong>Calidad mínima</strong> (4 preguntas: entiende en español, usa solo la fuente, cita la fuente, sin errores de hecho), probada con 3 preguntas de Violeta. Ministral 3 8B no pasa: con instrucciones estrictas escribió «Ley de Víctimas» para la Ley 1257. Ministral 3 14B con instrucciones estrictas pasa con reparos: agrega algunos ejemplos y escribe «Convenio» en lugar de «Convención». Claude Haiku no se probó (requiere una clave de API paga).',
    '<strong>Alternativa regional considerada:</strong> Latam-GPT (CENIA, Chile, 2026) es un modelo abierto entrenado con datos latinoamericanos, pero tiene 70.000 millones de parámetros: necesita un equipo mucho más potente que el que puede sostener un colectivo. Por eso no entra en la matriz de esta versión.'
  ].map((t) => `<li>${t}</li>`).join('');
}

/* ---------- Calcular ---------- */

function calcular() {
  const pesos = leerPesos();
  const faltaPeso = CRITERIOS.some((c) => pesos[c.id] === null);
  const suma = CRITERIOS.reduce((s, c) => s + (pesos[c.id] || 0), 0);
  const pesosOk = !faltaPeso && Math.abs(suma - 1) < 0.0001;

  $('suma-pesos').textContent = `Suma de los pesos: ${numero(suma, 2)}`;
  $('error-pesos').hidden = pesosOk;
  $('error-pesos').textContent = faltaPeso ? 'Falta un peso.' : 'Los pesos deben sumar 1.';

  const resultados = OPCIONES.map((o) => {
    const puntajes = leerPuntajes(o.id);
    const completos = CRITERIOS.every((c) => puntajes[c.id] !== null);
    const validos = completos && CRITERIOS.every((c) => Number.isInteger(puntajes[c.id]) && puntajes[c.id] >= 1 && puntajes[c.id] <= 5);
    const minima = $(`minima-${o.id}`).value;
    return { opcion: o, completos, validos, minima, total: validos && pesosOk ? totalPonderado(puntajes, pesos) : null };
  });

  const invalida = resultados.find((r) => r.completos && !r.validos);
  $('error-matriz').hidden = !invalida;
  $('error-matriz').textContent = invalida ? `Los puntajes de «${invalida.opcion.nombre}» deben ser enteros del 1 al 5.` : '';

  resultados.forEach((r) => {
    $(`total-${r.opcion.id}`).textContent = r.total === null ? '—' : numero(r.total, 2);
    $(`fila-${r.opcion.id}`).classList.toggle('descartada', r.minima === 'no-pasa');
    $(`fila-${r.opcion.id}`).classList.remove('gana');
  });

  // Gana el mayor total entre las opciones que no fallaron la calidad mínima
  const enJuego = resultados.filter((r) => r.minima !== 'no-pasa');
  if (!pesosOk || resultados.some((r) => r.total === null && r.minima !== 'no-pasa')) {
    $('ganador').textContent = 'Completa los pesos y los puntajes para ver la elección.';
    return;
  }
  if (enJuego.length === 0) {
    $('ganador').textContent = 'Ninguna opción pasa la calidad mínima.';
    return;
  }
  const mejor = enJuego.reduce((a, b) => (b.total > a.total ? b : a));
  const empatadas = enJuego.filter((r) => Math.abs(r.total - mejor.total) < 0.0001);
  if (empatadas.length > 1) {
    $('ganador').textContent = `Empate en ${numero(mejor.total, 2)}: ${empatadas.map((r) => r.opcion.nombre).join(' y ')}.`;
  } else {
    $(`fila-${mejor.opcion.id}`).classList.add('gana');
    $('ganador').textContent = `Gana: ${mejor.opcion.nombre} (${mejor.opcion.modelo}), con ${numero(mejor.total, 2)}.`;
  }
  const pendientes = enJuego.filter((r) => r.minima === 'sin-probar').length;
  if (pendientes) $('ganador').textContent += ` Falta probar la calidad mínima en ${pendientes} opción(es).`;
}

/* ---------- Acciones ---------- */

function cargar(pesos, puntajes) {
  CRITERIOS.forEach((c) => { $(`peso-${c.id}`).value = pesos[c.id]; });
  OPCIONES.forEach((o) => CRITERIOS.forEach((c) => {
    $(`p-${o.id}-${c.id}`).value = puntajes ? puntajes[o.id][c.id] : '';
  }));
  calcular();
}

// Vuelve a la matriz de Violeta: sus pesos, sus puntajes y su calidad mínima
function matrizVioleta() {
  OPCIONES.forEach((o) => { $(`minima-${o.id}`).value = MINIMA_VIOLETA[o.id]; });
  cargar(PESOS_VIOLETA, PUNTAJES_VIOLETA);
  $('resultado-control').hidden = true;
}

// Con los datos del video, los totales deben ser 3,5 · 4,0 · 3,5
function pruebaControl() {
  cargar(EJEMPLO_VIDEO.pesos, EJEMPLO_VIDEO.puntajes);
  const ok = OPCIONES.every((o) =>
    Math.abs(totalPonderado(EJEMPLO_VIDEO.puntajes[o.id], EJEMPLO_VIDEO.pesos) - EJEMPLO_VIDEO.totales[o.id]) < 0.0001);
  $('resultado-control').hidden = false;
  $('resultado-control').className = 'control ' + (ok ? 'cabe' : 'no-cabe');
  $('resultado-control').textContent = `${ok ? '✓' : '✗'} Ejemplo del video: 3,5 · 4,0 · 3,5. Pulsa «Matriz de Violeta» para volver a nuestros datos.`;
}

/* ---------- Inicio ---------- */

pintarPesos();
pintarMatriz();
pintarDatos();
document.querySelector('main').addEventListener('input', calcular);
document.querySelector('main').addEventListener('change', calcular);
$('btn-violeta').addEventListener('click', matrizVioleta);
$('btn-control').addEventListener('click', pruebaControl);
matrizVioleta();
