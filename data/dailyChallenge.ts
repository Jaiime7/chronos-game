export interface Evento {
  id: string;
  texto: string;
  anio: number;
}

export const POOL_DE_EVENTOS: Evento[] = [
  { id: '1', texto: "Hundimiento del Titanic", anio: 1912 },
  { id: '2', texto: "Fin de la 2ª Guerra Mundial", anio: 1945 },
  { id: '3', texto: "Lanzamiento de Windows 95", anio: 1995 },
  { id: '4', texto: "Primer video de YouTube", anio: 2005 },
  { id: '5', texto: "Lanzamiento de TikTok", anio: 2016 },
  { id: '6', texto: "Llegada del hombre a la Luna", anio: 1969 },
  { id: '7', texto: "Caída del Muro de Berlín", anio: 1989 },
  { id: '8', texto: "Invención de la Imprenta", anio: 1440 },
  { id: '9', texto: "Descubrimiento de América", anio: 1492 },
  { id: '10', texto: "Revolución Francesa", anio: 1789 },
];

/**
 * Genera una semilla basada en la fecha actual (YYYY-MM-DD)
 */
export function getDailySeed() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

/**
 * Baraja un array de forma determinista usando una semilla
 */
function seededShuffle<T>(array: T[], seed: string): T[] {
  let seedNum = seed.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const random = () => {
    seedNum = (seedNum * 9301 + 49297) % 233280;
    return seedNum / 233280;
  };

  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function getDailyChallenge(): Evento[] {
  const seed = getDailySeed();
  // Seleccionamos 5 eventos de forma determinista
  const shuffledPool = seededShuffle(POOL_DE_EVENTOS, seed);
  return shuffledPool.slice(0, 5);
}