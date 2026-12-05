// api.js
import { CIUDADES } from "../data/ciudades.js";
import { ciudadesDePrueba } from "../data/datos-de-prueba.js";

/**
 * Un dia del pronostico.
 * @typedef {Object} Dia
 * @property {string} fecha  "2026-12-04"
 * @property {number} lluvia  probabilidad de lluvia, 0 a 100
 * @property {number} tmax
 * @property {number} tmin
 * @property {number} viento  km/h
 */

/**
 * Una ciudad con NUESTRA forma (la misma de datos-de-prueba.js).
 * @typedef {Object} Ciudad
 * @property {string} id
 * @property {string} nombre
 * @property {string} departamento
 * @property {string} region
 * @property {number} lluvia  probabilidad de lluvia de hoy, 0 a 100
 * @property {"Baja"|"Media"|"Alta"} nivelLluvia
 * @property {number} tmax
 * @property {number} tmin
 * @property {number|null} aqi  indice de calidad del aire (US AQI) o null si no hay dato
 * @property {"Buena"|"Moderada"|"Mala"|"Sin dato"} calidadAire
 * @property {Dia[]} dias  hoy, manana y pasado manana
 */

const PRONOSTICO = "https://api.open-meteo.com/v1/forecast";
const AIRE = "https://air-quality-api.open-meteo.com/v1/air-quality";
const ZONA = "America/Bogota";

export function nivelDeLluvia(porcentaje) {
  if (porcentaje >= 60) return "Alta";
  if (porcentaje >= 30) return "Media";
  return "Baja";
}

export function calidadDelAire(aqi) {
  if (aqi === null || aqi === undefined || Number.isNaN(aqi)) return "Sin dato";
  if (aqi <= 50) return "Buena";
  if (aqi <= 100) return "Moderada";
  return "Mala";
}

function comoArreglo(datos) {
  return Array.isArray(datos) ? datos : [datos];
}

async function pedir(url) {
  const respuesta = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!respuesta.ok) throw new Error(`la API respondio ${respuesta.status}`);
  return respuesta.json();
}

export function adaptarCiudad(base, pronostico, aire) {
  const d = pronostico.daily;
  const dias = d.time.map((fecha, i) => ({
    fecha,
    lluvia: Math.round(d.precipitation_probability_max[i] ?? 0),
    tmax: Math.round(d.temperature_2m_max[i]),
    tmin: Math.round(d.temperature_2m_min[i]),
    viento: Math.round(d.wind_speed_10m_max[i] ?? 0),
  }));
  const aqi = aire?.current?.us_aqi ?? null;
  return {
    id: base.id,
    nombre: base.nombre,
    departamento: base.departamento,
    region: base.region,
    lluvia: dias[0].lluvia,
    nivelLluvia: nivelDeLluvia(dias[0].lluvia),
    tmax: dias[0].tmax,
    tmin: dias[0].tmin,
    aqi: aqi === null ? null : Math.round(aqi),
    calidadAire: calidadDelAire(aqi),
    dias,
  };
}

/** @returns {Promise<Ciudad[]>} */
export async function obtenerCiudades() {
  try {
    const lat = CIUDADES.map((c) => c.lat).join(",");
    const lon = CIUDADES.map((c) => c.lon).join(",");
    const comun = `latitude=${lat}&longitude=${lon}&timezone=${encodeURIComponent(ZONA)}`;

    const urlPronostico =
      `${PRONOSTICO}?${comun}&forecast_days=3` +
      `&daily=precipitation_probability_max,temperature_2m_max,temperature_2m_min,wind_speed_10m_max`;
    const pronosticos = comoArreglo(await pedir(urlPronostico));
    if (pronosticos.length !== CIUDADES.length) throw new Error("la API devolvio menos ciudades de las pedidas");

    let aires = [];
    try {
      aires = comoArreglo(await pedir(`${AIRE}?${comun}&current=us_aqi`));
    } catch (error) {
      console.warn(`[api] Sin calidad del aire (${error.message}).`);
    }

    return CIUDADES.map((base, i) => adaptarCiudad(base, pronosticos[i], aires[i]));
  } catch (error) {
    console.warn(`[api] No se pudo leer Open-Meteo (${error.message}). Uso los datos de prueba.`);
    return ciudadesDePrueba;
  }
}
