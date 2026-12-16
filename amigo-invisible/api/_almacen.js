// Guarda pedidos y sorteo en Redis (Upstash, conectado desde Vercel > Storage).
// Sin Redis configurado y fuera de Vercel usa memoria, solo para probar en local.

const URL_REDIS = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN_REDIS = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const CLAVE_PEDIDOS = "amigo:pedidos";
const CLAVE_SORTEO = "amigo:sorteo";

const { sortear } = require("./_sorteo");
const memoria = { pedidos: {}, sorteo: null };
const enMemoria = !URL_REDIS && !process.env.VERCEL;

async function redis(...comando) {
  if (!URL_REDIS || !TOKEN_REDIS) {
    throw new Error("Falta conectar la base Redis (Upstash) al proyecto en Vercel.");
  }
  const r = await fetch(URL_REDIS, {
    method: "POST",
    headers: { Authorization: "Bearer " + TOKEN_REDIS, "Content-Type": "application/json" },
    body: JSON.stringify(comando),
  });
  const datos = await r.json();
  if (!r.ok || datos.error) throw new Error("Redis: " + (datos.error || r.status));
  return datos.result;
}

// { nombre: { opciones: [...], nota: "" } }
async function leerPedidos() {
  if (enMemoria) return { ...memoria.pedidos };
  const plano = (await redis("HGETALL", CLAVE_PEDIDOS)) || [];
  const pedidos = {};
  for (let i = 0; i < plano.length; i += 2) pedidos[plano[i]] = JSON.parse(plano[i + 1]);
  return pedidos;
}

async function guardarPedido(nombre, pedido) {
  if (enMemoria) { memoria.pedidos[nombre] = pedido; return; }
  await redis("HSET", CLAVE_PEDIDOS, nombre, JSON.stringify(pedido));
}

// El sorteo se hace una sola vez (SET NX) y después siempre se lee el guardado.
async function obtenerSorteo() {
  if (enMemoria) return (memoria.sorteo = memoria.sorteo || sortear());
  let guardado = await redis("GET", CLAVE_SORTEO);
  if (!guardado) {
    const nuevo = sortear();
    if (!nuevo) throw new Error("Con estas restricciones no hay sorteo posible.");
    await redis("SET", CLAVE_SORTEO, JSON.stringify(nuevo), "NX");
    guardado = await redis("GET", CLAVE_SORTEO);
  }
  return JSON.parse(guardado);
}

async function reiniciar() {
  if (enMemoria) { memoria.pedidos = {}; memoria.sorteo = null; return; }
  await redis("DEL", CLAVE_PEDIDOS, CLAVE_SORTEO);
}

module.exports = { leerPedidos, guardarPedido, obtenerSorteo, reiniciar };
