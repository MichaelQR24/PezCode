import { afterEach, describe, expect, it, vi } from 'vitest';
import { createCatalogClient, supabase } from './supabase';
import { fallbackFishList, fallbackFishMap, getAllFish, getFishById } from './fishService';

afterEach(() => { vi.unstubAllEnvs(); });

describe('Catalog offline isolation', () => {
    it('uses only the curated backup during unit tests', async () => {
        expect(supabase).toBeNull();
        expect(await getAllFish()).toEqual(fallbackFishList);
        expect(await getFishById('betta')).toEqual(fallbackFishMap.get('betta'));
        expect(await getFishById('unapproved-id')).toBeNull();
    });

    it('allows an explicit isolated CI build without credentials', () => {
        vi.stubEnv('NODE_ENV', 'production');
        vi.stubEnv('CI', 'true');
        vi.stubEnv('PEZCODE_CI_OFFLINE', '1');
        vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', '');
        vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', '');
        expect(createCatalogClient()).toBeNull();
    });

    it('does not silently disable the real client in normal builds', () => {
        vi.stubEnv('NODE_ENV', 'production');
        vi.stubEnv('CI', 'false');
        vi.stubEnv('PEZCODE_CI_OFFLINE', '1');
        vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', '');
        vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', '');
        expect(() => createCatalogClient()).toThrow('Faltan las variables de entorno');
    });

    it('requires configuration on trusted CI builds too', () => {
        vi.stubEnv('NODE_ENV', 'production');
        vi.stubEnv('CI', 'true');
        vi.stubEnv('PEZCODE_CI_OFFLINE', '');
        vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', '');
        vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', '');
        expect(() => createCatalogClient()).toThrow('Faltan las variables de entorno');
    });
});
