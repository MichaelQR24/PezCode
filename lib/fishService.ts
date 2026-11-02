import { supabase } from './supabase';
import { Fish } from '@/app/atlas/fishData';
import fishBackupData from '@/scripts/fish-data-backup.json';

export const fallbackFishList: Fish[] = (fishBackupData as unknown as Fish[]).filter((f) => Boolean(f && f.id && f.id.trim()));

export interface DbFish {
    id: string;
    title: string;
    scientific: string;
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
 * Validates whether an unknown item satisfies the minimal schema requirements of a valid DbFish.
 */
export function isValidDbFish(item: unknown): item is DbFish {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
        return false;
    }
    const candidate = item as Record<string, unknown>;
    return (
        typeof candidate.id === 'string' &&
        candidate.id.trim().length > 0 &&
        typeof candidate.title === 'string' &&
        candidate.title.trim().length > 0 &&
        typeof candidate.scientific === 'string' &&
        candidate.scientific.trim().length > 0
    );
}

/**
 * Converts a database record to the domain Fish model.
 */
export function mapDbToFish(dbFish: DbFish): Fish {
    return {
        id: dbFish.id,
        title: dbFish.title,
        scientific: dbFish.scientific,
        origin: dbFish.origin || 'Desconocido',
        popularity: dbFish.popularity || 'Común',
        params: {
            temp: dbFish.params?.temp || '22°C - 28°C',
            ph: dbFish.params?.ph || '6.5 - 7.5',
            gh: dbFish.params?.gh || '5 - 15 dGH',
        },
        aquarium: dbFish.aquarium || '50L+',
        behavior: dbFish.behavior || 'Pacífico',
        compatibility: dbFish.compatibility || 'Comunitario',
        engineerTip: dbFish.engineer_tip || '',
        citation: dbFish.citation || undefined,
        longDescription: dbFish.long_description || '',
        habitat: dbFish.habitat || '',
        feeding: dbFish.feeding || 'Omnívoro',
        difficulty: dbFish.difficulty || 'Intermedio',
        category: dbFish.category || 'Otros',
        image: dbFish.image || ''
    };
}

/**
 * Reconciles remote database records against the authoritative fallback list.
 * If the database returns partial, corrupted, or incomplete data,
 * all baseline fallback records (66 species) are guaranteed to be preserved,
 * while valid database entries enrich or supplement the catalog.
 */
export function reconcileFishCatalog(dbData: unknown[], fallbackList: Fish[] = fallbackFishList): Fish[] {
    const catalogMap = new Map<string, Fish>();

    // 1. Initialize map with the authoritative fallback list
    for (const fish of fallbackList) {
        if (fish && fish.id) {
            catalogMap.set(fish.id.trim(), { ...fish });
        }
    }

    // 2. Overlay valid remote items
    if (Array.isArray(dbData)) {
        for (const item of dbData) {
            if (isValidDbFish(item)) {
                const mapped = mapDbToFish(item);
                const existing = catalogMap.get(mapped.id);
                if (existing) {
                    catalogMap.set(mapped.id, {
                        ...existing,
                        ...mapped,
                        image: mapped.image || existing.image,
                        category: mapped.category || existing.category,
                    });
                } else {
                    catalogMap.set(mapped.id, mapped);
                }
            }
        }
    }

    return Array.from(catalogMap.values()).sort((a, b) => a.title.localeCompare(b.title));
}

export async function getAllFish(): Promise<Fish[]> {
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
    try {
        const { data, error } = await supabase
            .from('fish')
            .select('*')
            .eq('id', id)
            .single();

        if (error || !data || !isValidDbFish(data)) {
            if (error) {
                console.error(`Error fetching fish with id ${id}:`, error);
            }
            return fallbackFishList.find(f => f.id === id) || null;
        }

        return mapDbToFish(data);
    } catch (err) {
        console.error(`Unexpected error in getFishById for ${id}:`, err);
        return fallbackFishList.find(f => f.id === id) || null;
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
