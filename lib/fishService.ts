import { supabase } from './supabase';
import { Fish } from '@/app/atlas/fishData';
import fishBackupData from '@/scripts/fish-data-backup.json';

export const fallbackFishList: Fish[] = (fishBackupData as unknown as Fish[]).filter((f) => Boolean(f && f.id && f.id.trim()));

// Mapa interno de búsqueda por ID para acceso O(1) y validación de especies curadas
export const fallbackFishMap = new Map<string, Fish>(
    fallbackFishList.map(fish => [fish.id.trim(), fish])
);

export interface DbFish {
    id: string;
    title?: string;
    scientific?: string;
    origin?: string;
    popularity?: string;
    params?: {
        temp?: string;
        ph?: string;
        gh?: string;
    };
    aquarium?: string;
    behavior?: string;
    compatibility?: string;
    engineer_tip?: string;
    citation?: {
        author: string;
        work: string;
        link: string;
        label: string;
    } | null;
    long_description?: string;
    habitat?: string;
    feeding?: string;
    difficulty?: 'Fácil' | 'Intermedio' | 'Experto';
    category?: string;
    image?: string;
}

/**
 * Valida si un objeto posee la estructura mínima para ser considerado un registro de DbFish.
 */
export function isValidDbFish(item: unknown): item is DbFish {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
        return false;
    }
    const candidate = item as Record<string, unknown>;
    return (
        typeof candidate.id === 'string' &&
        candidate.id.trim().length > 0
    );
}

/**
 * Determina si un ID corresponde a una especie editorialmente validada en el catálogo canónico (66 especies).
 */
export function isVettedFishId(id: string): boolean {
    if (!id || typeof id !== 'string') return false;
    return fallbackFishMap.has(id.trim());
}

/**
 * Reconcilia campo por campo un registro de base de datos contra el registro de respaldo confiable.
 * NUNCA inventa parámetros biológicos por defecto; si un campo en la base de datos está ausente,
 * vacío o no es una cadena válida, se conserva estrictamente el dato del respaldo taxonómico de esa especie.
 */
export function reconcileFishFields(fallback: Fish, dbFish: DbFish): Fish {
    const isNonEmptyStr = (val: unknown): val is string =>
        typeof val === 'string' && val.trim().length > 0;

    const tip = dbFish.engineer_tip || (dbFish as unknown as { engineerTip?: string }).engineerTip;
    const desc = dbFish.long_description || (dbFish as unknown as { longDescription?: string }).longDescription;

    // Fusión estricta campo por campo de parámetros físico-químicos
    const params = {
        temp: isNonEmptyStr(dbFish.params?.temp) ? dbFish.params.temp.trim() : fallback.params.temp,
        ph: isNonEmptyStr(dbFish.params?.ph) ? dbFish.params.ph.trim() : fallback.params.ph,
        gh: isNonEmptyStr(dbFish.params?.gh) ? dbFish.params.gh.trim() : fallback.params.gh,
    };

    // Validación de dificultad admitida
    const difficulty = (dbFish.difficulty && ['Fácil', 'Intermedio', 'Experto'].includes(dbFish.difficulty))
        ? dbFish.difficulty
        : fallback.difficulty;

    return {
        id: fallback.id,
        title: isNonEmptyStr(dbFish.title) ? dbFish.title.trim() : fallback.title,
        scientific: isNonEmptyStr(dbFish.scientific) ? dbFish.scientific.trim() : fallback.scientific,
        origin: isNonEmptyStr(dbFish.origin) ? dbFish.origin.trim() : fallback.origin,
        popularity: isNonEmptyStr(dbFish.popularity) ? dbFish.popularity.trim() : fallback.popularity,
        params,
        aquarium: isNonEmptyStr(dbFish.aquarium) ? dbFish.aquarium.trim() : fallback.aquarium,
        behavior: isNonEmptyStr(dbFish.behavior) ? dbFish.behavior.trim() : fallback.behavior,
        compatibility: isNonEmptyStr(dbFish.compatibility) ? dbFish.compatibility.trim() : fallback.compatibility,
        engineerTip: isNonEmptyStr(tip) ? tip.trim() : fallback.engineerTip,
        citation: dbFish.citation !== undefined && dbFish.citation !== null ? dbFish.citation : fallback.citation,
        longDescription: isNonEmptyStr(desc) ? desc.trim() : fallback.longDescription,
        habitat: isNonEmptyStr(dbFish.habitat) ? dbFish.habitat.trim() : fallback.habitat,
        feeding: isNonEmptyStr(dbFish.feeding) ? dbFish.feeding.trim() : fallback.feeding,
        difficulty,
        category: isNonEmptyStr(dbFish.category) ? dbFish.category.trim() : fallback.category,
        image: isNonEmptyStr(dbFish.image) ? dbFish.image.trim() : fallback.image,
    };
}

/**
 * Convierte un registro de base de datos al modelo Fish utilizando el respaldo correspondiente a esa especie.
 * Si el ID no pertenece al catálogo curado, retorna un objeto mínimo sin parámetros inventados.
 */
export function mapDbToFish(dbFish: DbFish, fallback?: Fish): Fish {
    const speciesFallback = fallback || (dbFish.id ? fallbackFishMap.get(dbFish.id.trim()) : undefined);

    if (speciesFallback) {
        return reconcileFishFields(speciesFallback, dbFish);
    }

    // Fallback de contingencia si se mapea una especie no curada
    const tip = dbFish.engineer_tip || (dbFish as unknown as { engineerTip?: string }).engineerTip || '';
    const desc = dbFish.long_description || (dbFish as unknown as { longDescription?: string }).longDescription || '';

    return {
        id: dbFish.id || 'desconocido',
        title: dbFish.title || 'Sin Título',
        scientific: dbFish.scientific || 'Especie no identificada',
        origin: dbFish.origin || 'Desconocido',
        popularity: dbFish.popularity || 'Común',
        params: {
            temp: dbFish.params?.temp || '',
            ph: dbFish.params?.ph || '',
            gh: dbFish.params?.gh || '',
        },
        aquarium: dbFish.aquarium || '',
        behavior: dbFish.behavior || '',
        compatibility: dbFish.compatibility || '',
        engineerTip: tip,
        citation: dbFish.citation || undefined,
        longDescription: desc,
        habitat: dbFish.habitat || '',
        feeding: dbFish.feeding || '',
        difficulty: dbFish.difficulty || 'Intermedio',
        category: dbFish.category || 'Otros',
        image: dbFish.image || ''
    };
}

/**
 * Reconcilia registros remotos de Supabase contra la lista canónica de 66 especies.
 * Garantías:
 * 1. Todos los 66 registros de respaldo conservan sus datos fidedignos si Supabase falla o entrega campos ausentes.
 * 2. La reconciliación opera campo por campo.
 * 3. Nunca se inventan parámetros biológicos (temperatura, pH, dureza).
 * 4. IDs inesperados no se añaden al catálogo publicado sin validación editorial previa.
 */
export function reconcileFishCatalog(dbData: unknown[], fallbackList: Fish[] = fallbackFishList): Fish[] {
    const catalogMap = new Map<string, Fish>();

    // 1. Inicializar el catálogo con las 66 especies curadas del respaldo
    for (const fish of fallbackList) {
        if (fish && fish.id && fish.id.trim().length > 0) {
            catalogMap.set(fish.id.trim(), { ...fish, params: { ...fish.params } });
        }
    }

    // 2. Sobreponer datos válidos campo por campo ÚNICAMENTE para IDs aprobados
    if (Array.isArray(dbData)) {
        for (const item of dbData) {
            if (!isValidDbFish(item)) {
                continue;
            }

            const cleanId = item.id.trim();
            const existing = catalogMap.get(cleanId);

            // Regla de Integridad: Rechazar IDs no curados para no publicar especies no verificadas
            if (!existing) {
                console.warn(`[reconcileFishCatalog] ID no verificado editorialmente ignorado: '${cleanId}'`);
                continue;
            }

            // Fusión campo por campo
            const reconciled = reconcileFishFields(existing, item);
            catalogMap.set(cleanId, reconciled);
        }
    }

    return Array.from(catalogMap.values()).sort((a, b) => a.title.localeCompare(b.title));
}

export async function getAllFish(): Promise<Fish[]> {
    if (!supabase) return fallbackFishList;
    try {
        const { data, error } = await supabase
            .from('fish')
            .select('*')
            .order('title', { ascending: true });

        if (error || !data || !Array.isArray(data) || data.length === 0) {
            if (error) {
                console.error('Error fetching all fish:', error);
            }
            return fallbackFishList;
        }

        return reconcileFishCatalog(data, fallbackFishList);
    } catch (err) {
        console.error('Unexpected error in getAllFish:', err);
        return fallbackFishList;
    }
}

export async function getFishByCategory(category: string): Promise<Fish[]> {
    try {
        const allFish = await getAllFish();
        return allFish.filter(f => f.category === category);
    } catch (err) {
        console.error(`Error in getFishByCategory for ${category}:`, err);
        return fallbackFishList.filter(f => f.category === category);
    }
}

export async function getFishById(id: string): Promise<Fish | null> {
    const cleanId = (id || '').trim();
    const fallback = fallbackFishMap.get(cleanId);

    // Si el ID no pertenece al catálogo curado de 66 especies, retorna null (no publicado)
    if (!fallback) {
        return null;
    }
    if (!supabase) return fallback;

    try {
        const { data, error } = await supabase
            .from('fish')
            .select('*')
            .eq('id', cleanId)
            .single();

        if (error || !data || !isValidDbFish(data)) {
            if (error && error.code !== 'PGRST116') {
                console.error(`Error fetching fish with id ${cleanId}:`, error);
            }
            return fallback;
        }

        return reconcileFishFields(fallback, data);
    } catch (err) {
        console.error(`Unexpected error in getFishById for ${cleanId}:`, err);
        return fallback;
    }
}

export async function getFishCategories(): Promise<string[]> {
    try {
        const allFish = await getAllFish();
        const categories = allFish.map(f => f.category);
        return Array.from(new Set(categories)).sort();
    } catch (err) {
        console.error('Error fetching categories:', err);
        const categories = fallbackFishList.map(f => f.category);
        return Array.from(new Set(categories)).sort();
    }
}
