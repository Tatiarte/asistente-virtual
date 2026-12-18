/* ==========================================================
   VIOLETA — función de servidor que conecta con OpenRouter
   La clave vive en Netlify (OPENROUTER_API_KEY) y nunca llega al navegador.
   Recibe la pregunta ya ocultada (P2) y la información verificada de la fuente;
   los mensajes de riesgo (A1) nunca llegan aquí.
   ========================================================== */

const INSTRUCCIONES =
  'Eres Violeta. Respondes en español claro y sin juzgar, en un máximo de dos párrafos cortos. ' +
  'Usa ÚNICAMENTE la información verificada que te damos. Si algo no está en ella, no lo digas. ' +
  'No agregues ejemplos, datos ni interpretaciones propias. Usa los mismos términos de la información: ' +
  'no cambies quién, por qué ni bajo qué condición. No decidas por la persona. ' +
  'No escribas la fuente: la aplicación la muestra.';

const MAX_PREGUNTA = 1000;
const MAX_CONTEXTO = 3000;

export default async (req) => {
  if (req.method !== 'POST') return new Response('Método no permitido', { status: 405 });

  const clave = process.env.OPENROUTER_API_KEY;
  const modelo = process.env.OPENROUTER_MODEL;
  if (!clave || !modelo) return Response.json({ error: 'sin-configurar' }, { status: 503 });

  let datos;
  try {
    datos = await req.json();
  } catch (e) {
    return Response.json({ error: 'solicitud-invalida' }, { status: 400 });
  }

  const { pregunta, contexto, referencia } = datos || {};
  const valida = typeof pregunta === 'string' && typeof contexto === 'string' &&
    pregunta.trim() && pregunta.length <= MAX_PREGUNTA && contexto.length <= MAX_CONTEXTO;
  if (!valida) return Response.json({ error: 'solicitud-invalida' }, { status: 400 });

  // OPENROUTER_MODEL puede traer varios modelos separados por comas: si el primero está saturado,
  // OpenRouter pasa al siguiente
  const modelos = modelo.split(',').map((m) => m.trim()).filter(Boolean);
  const pedir = () => fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${clave}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': process.env.URL || 'https://github.com/Tatiarte/asistente-virtual',
      'X-Title': 'Violeta'
    },
    body: JSON.stringify({
      models: modelos,
      max_tokens: 1000,
      temperature: 0.2,
      // Algunos modelos «piensan» antes de responder y gastan ahí los tokens: se les pide no hacerlo
      reasoning: { enabled: false },
      messages: [
        { role: 'system', content: INSTRUCCIONES },
        { role: 'user', content: `Información verificada (${referencia || 'Repositorio de Violeta'}): ${contexto}\n\nPregunta: ${pregunta}` }
      ]
    })
  });

  // Los modelos gratuitos se saturan a ratos (429): se reintenta una vez
  let respuesta = await pedir();
  if (respuesta.status === 429) {
    await new Promise((listo) => setTimeout(listo, 1500));
    respuesta = await pedir();
  }

  // El motivo del proveedor ayuda a diagnosticar (clave, modelo, límite); la clave nunca se devuelve
  if (!respuesta.ok) {
    const detalle = await respuesta.json().catch(() => ({}));
    return Response.json({
      error: 'proveedor',
      estado: respuesta.status,
      motivo: detalle.error && detalle.error.message
    }, { status: 502 });
  }

  const json = await respuesta.json();
  const texto = json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content;
  if (!texto) {
    const eleccion = json.choices && json.choices[0];
    return Response.json({
      error: 'sin-respuesta',
      modelo: json.model,
      fin: eleccion && eleccion.finish_reason
    }, { status: 502 });
  }

  return Response.json({ texto, modelo: json.model || modelos[0] });
};
