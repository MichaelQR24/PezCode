import data from '@/scripts/short-varieties.json';

/** Variedad con imagen y texto corto. Se muestra dentro de la ficha de su especie y no tiene página propia. */
export interface ShortVariety {
  id: string;
  speciesId: string;
  name: string;
  /** Cómo reconocerla. */
  trait: string;
  /** Un dato útil para quien la tiene o la quiere. */
  note: string;
}

export const SHORT_VARIETIES: readonly ShortVariety[] = data;

export function getShortVarieties(speciesId: string): ShortVariety[] {
  return SHORT_VARIETIES.filter((variety) => variety.speciesId === speciesId);
}
