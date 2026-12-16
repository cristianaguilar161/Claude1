// GET  /api/yo?k=CODIGO  -> mis datos (y mi amigo invisible si ya cargué mi pedido)
// POST /api/yo?k=CODIGO  -> guarda mi pedido { opciones: [...], nota: "" }
const { OPCIONES } = require("./_config");
const { personaDe } = require("./_links");
const { leerPedidos, guardarPedido, obtenerSorteo } = require("./_almacen");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  try {
    const nombre = personaDe(req.query.k);
    if (!nombre) return res.status(404).json({ error: "link" });

    if (req.method === "POST") {
      const cuerpo = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
      const elegidas = Array.isArray(cuerpo.opciones) ? cuerpo.opciones : [];
      const pedido = {
        opciones: OPCIONES.filter((o) => elegidas.includes(o)),
        nota: String(cuerpo.nota || "").trim().slice(0, 300),
      };
      if (!pedido.opciones.length && !pedido.nota) return res.status(400).json({ error: "vacio" });
      await guardarPedido(nombre, pedido);
    }

    const pedidos = await leerPedidos();
    const respuesta = { nombre, opciones: OPCIONES, miPedido: pedidos[nombre] || null };
    if (respuesta.miPedido) {
      const sorteo = await obtenerSorteo();
      respuesta.amigo = sorteo[nombre];
      respuesta.pedidoAmigo = pedidos[respuesta.amigo] || null;
    }
    res.status(200).json(respuesta);
  } catch (e) {
    res.status(500).json({ error: "servidor", detalle: e.message });
  }
};
