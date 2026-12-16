const { PERSONAS, PAREJAS, FIJOS } = require("./_config");

function mezclar(lista) {
  const a = lista.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function prohibido(a, b) {
  return a === b || PAREJAS.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
}

// Devuelve { quienRegala: aQuien } respetando fijos y parejas, o null si es imposible.
function sortear() {
  const resultado = {};
  for (const [a, b] of FIJOS) { resultado[a] = b; resultado[b] = a; }
  const libres = PERSONAS.filter((p) => !(p in resultado));
  const dan = mezclar(libres);
  const usados = new Set();
  function probar(i) {
    if (i === dan.length) return true;
    const d = dan[i];
    for (const r of mezclar(libres)) {
      if (usados.has(r) || prohibido(d, r)) continue;
      usados.add(r);
      resultado[d] = r;
      if (probar(i + 1)) return true;
      usados.delete(r);
    }
    delete resultado[d];
    return false;
  }
  return probar(0) ? resultado : null;
}

module.exports = { sortear, prohibido };
