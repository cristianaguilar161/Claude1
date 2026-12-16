// Link personal de cada uno: nombre + firma hecha con SECRETO.
// Sin conocer SECRETO nadie puede armar el link de otra persona.
const crypto = require("crypto");
const { PERSONAS } = require("./_config");

function secreto() {
  const s = process.env.SECRETO;
  if (!s || s.length < 12) {
    throw new Error("Falta la variable de entorno SECRETO en Vercel (mínimo 12 caracteres).");
  }
  return s;
}

function slug(nombre) {
  return nombre.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
}

function codigoDe(nombre) {
  const firma = crypto.createHmac("sha256", secreto()).update(nombre).digest("hex").slice(0, 10);
  return slug(nombre) + "-" + firma;
}

function iguales(a, b) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

function personaDe(codigo) {
  codigo = String(codigo || "");
  return PERSONAS.find((p) => iguales(codigoDe(p), codigo)) || null;
}

function esAdmin(clave) {
  return iguales(String(clave || ""), secreto());
}

module.exports = { codigoDe, personaDe, esAdmin };
