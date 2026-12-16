// Panel del organizador: /api/admin?clave=SECRETO
// Muestra el link de cada persona y quién ya cargó su pedido (nunca a quién le tocó quién).
// Con &reiniciar=si borra pedidos y sorteo para empezar de cero.
const { PERSONAS } = require("./_config");
const { codigoDe, esAdmin } = require("./_links");
const { leerPedidos, reiniciar } = require("./_almacen");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  try {
    if (!esAdmin(req.query.clave)) return res.status(404).send("No encontrado");
    if (req.query.reiniciar === "si") {
      await reiniciar();
      return res.status(200).send("Listo: se borraron los pedidos y el sorteo.");
    }
    const base = "https://" + req.headers.host;
    const pedidos = await leerPedidos();
    const lineas = PERSONAS.map((p) =>
      (pedidos[p] ? "[x] " : "[ ] ") + p.padEnd(9) + base + "/?k=" + codigoDe(p));
    const faltan = PERSONAS.filter((p) => !pedidos[p]).length;
    res.status(200).send(
      "AMIGO INVISIBLE - links personales ([x] = ya cargó su pedido)\n\n" +
      lineas.join("\n") +
      "\n\nFaltan cargar: " + faltan + " de " + PERSONAS.length +
      "\nPara borrar todo y sortear de nuevo, agregá &reiniciar=si a esta dirección.\n");
  } catch (e) {
    res.status(500).send("Error: " + e.message);
  }
};
