import type { CompatibilityFish, CompatibilityResult } from '@/lib/compatibility';
import type { PezCatalogEntry } from '@/lib/pecesFilters';

export interface ExplorerFish extends CompatibilityFish, Pick<PezCatalogEntry, 'behaviors' | 'adultSizeMaxCm' | 'varieties'> {
  /** Especie o variedad elegida: decide la imagen y la dirección. Las reglas usan `slug`, que siempre es la especie. */
  chosenSlug: string;
  /** Nombre de la especie, aunque se haya elegido una variedad. */
  speciesName: string;
  href: string;
}

export interface Mate { fish: ExplorerFish; result: CompatibilityResult }

/** Busca por especie o por variedad. Una variedad conserva los datos y las reglas de su especie. */
export function findFish(species: readonly ExplorerFish[], slug: string | null): ExplorerFish | null {
  for (const fish of species) {
    if (fish.slug === slug) return fish;
    const variety = fish.varieties.find((item) => item.slug === slug);
    if (variety) {
      return {
        ...fish,
        chosenSlug: variety.slug,
        commonName: variety.name,
        href: variety.hasPage ? `/peces/${variety.slug}` : `/peces/${fish.slug}#${variety.slug}`,
      };
    }
  }
  return null;
}
