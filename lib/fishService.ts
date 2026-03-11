import { supabase } from './supabase';
import { Fish } from '@/app/atlas/fishData';

export async function getAllFish(): Promise<Fish[]> {
    const { data, error } = await supabase
        .from('fish')
        .select('*')
        .order('title', { ascending: true });

    if (error) {
        console.error('Error fetching all fish:', error);
        return [];
    }

    return (data as DbFish[]).map(mapDbToFish);
}

export async function getFishByCategory(category: string): Promise<Fish[]> {
    const { data, error } = await supabase
        .from('fish')
        .select('id, title, scientific, difficulty, image, category')
        .eq('category', category)
        .order('title', { ascending: true });

    if (error) {
        console.error(`Error fetching fish by category ${category}:`, error);
        return [];
    }

    return (data as DbFish[]).map(mapDbToFish);
}

export async function getFishById(id: string): Promise<Fish | null> {
    const { data, error } = await supabase
        .from('fish')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        console.error(`Error fetching fish with id ${id}:`, error);
        return null;
    }

    return mapDbToFish(data);
}

export async function getFishCategories(): Promise<string[]> {
    const { data, error } = await supabase
        .from('fish')
        .select('category');

    if (error) {
        console.error('Error fetching categories:', error);
        return [];
    }

    const categories = data.map(f => f.category);
    return Array.from(new Set(categories)).sort();
}

interface DbFish {
    id: string;
    title: string;
    scientific: string;
    origin: string;
    popularity: string;
    params: {
        temp: string;
        ph: string;
        gh: string;
    };
    aquarium: string;
    behavior: string;
    compatibility: string;
    engineer_tip: string;
    citation: {
        author: string;
        work: string;
        link: string;
        label: string;
    } | null;
    long_description: string;
    habitat: string;
    feeding: string;
    difficulty: 'Fácil' | 'Intermedio' | 'Experto';
    category: string;
    image: string;
}

function mapDbToFish(dbFish: DbFish): Fish {
    return {
        id: dbFish.id,
        title: dbFish.title,
        scientific: dbFish.scientific,
        origin: dbFish.origin,
        popularity: dbFish.popularity,
        params: dbFish.params,
        aquarium: dbFish.aquarium,
        behavior: dbFish.behavior,
        compatibility: dbFish.compatibility,
        engineerTip: dbFish.engineer_tip,
        citation: dbFish.citation || undefined,
        longDescription: dbFish.long_description,
        habitat: dbFish.habitat,
        feeding: dbFish.feeding,
        difficulty: dbFish.difficulty,
        category: dbFish.category,
        image: dbFish.image
    };
}
