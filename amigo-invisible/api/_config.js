// Configuración del sorteo. Acá no va ningún secreto: los links personales
// se calculan con la variable de entorno SECRETO, que vive solo en Vercel.

const PERSONAS = [
  "Vivi", "Luis", "Moncho", "Zule", "Agus", "Walter", "Luciano", "Lauty",
  "Daiana", "Marta", "Denisse", "Cris", "Flor", "Balti", "Ale", "Julio",
];

// Parejas: no se pueden tocar entre sí (en ninguno de los dos sentidos).
const PAREJAS = [
  ["Ale", "Julio"],
  ["Vivi", "Luis"],
  ["Moncho", "Zule"],
  ["Flor", "Cris"],
  ["Lauty", "Daiana"],
];

// Fijos: se regalan mutuamente sí o sí.
const FIJOS = [["Denisse", "Marta"]];

// Opciones para tildar en el pedido.
const OPCIONES = [
  "Remera", "Pantalón", "Short", "Buzo o campera", "Ropa deportiva",
  "Ropa de mar", "Zapatillas", "Ojotas", "Medias o ropa interior",
  "Gorra o lentes", "Perfume", "Mate o termo", "Libro",
  "Algo para la casa", "Algo rico", "Sorpresa",
];

module.exports = { PERSONAS, PAREJAS, FIJOS, OPCIONES };
