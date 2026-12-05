// favoritos.js
const CLAVE = "climacampus:favoritos";

/** @returns {string[]} los id de las ciudades guardadas */
export function leerFavoritos() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(guardado) ? guardado : [];
  } catch {
    return [];
  }
}

/** @param {string[]} ids */
function guardarFavoritos(ids) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(ids));
  } catch {
  }
}

/**
 * Si la ciudad estaba guardada la quita; si no, la agrega.
 * @param {string} id
 * @returns {boolean} true si quedo guardada
 */
export function alternarFavorito(id) {
  const ids = leerFavoritos();
  const nuevos = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  guardarFavoritos(nuevos);
  document.dispatchEvent(new CustomEvent("favoritos:cambio", { detail: nuevos }));
  return nuevos.includes(id);
}
