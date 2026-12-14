import { createClient } from '@supabase/supabase-js';

// Unit tests and explicitly isolated CI builds use the curated local catalog.
// Production and normal local builds still require the real public configuration.
export function createCatalogClient() {
    if (process.env.NODE_ENV === 'test' ||
        (process.env.CI === 'true' && process.env.PEZCODE_CI_OFFLINE === '1')) {
        return null;
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
        throw new Error('Faltan las variables de entorno de Supabase en .env.local');
    }

    return createClient(supabaseUrl, supabaseAnonKey);
}

export const supabase = createCatalogClient();
