// datos-de-prueba.js
import { CIUDADES } from "./ciudades.js";

const nivel = (p) => (p >= 60 ? "Alta" : p >= 30 ? "Media" : "Baja");
const calidad = (a) => (a <= 50 ? "Buena" : a <= 100 ? "Moderada" : "Mala");

export const ciudadesDePrueba = CIUDADES.map((base, i) => {
  const lluvia = (i * 17 + 10) % 100;
  const aqi = 20 + ((i * 23) % 100);
  const tmax = 22 + (i % 9);
  const dias = [0, 1, 2].map((n) => ({
    fecha: `2026-12-0${4 + n}`,
    lluvia: (lluvia + n * 15) % 100,
    tmax: tmax + n,
    tmin: tmax - 8,
    viento: 8 + ((i + n) % 12),
  }));
  return {
    id: base.id,
    nombre: base.nombre,
    departamento: base.departamento,
    region: base.region,
    lluvia,
    nivelLluvia: nivel(lluvia),
    tmax,
    tmin: tmax - 8,
    aqi,
    calidadAire: calidad(aqi),
    dias,
  };
});
