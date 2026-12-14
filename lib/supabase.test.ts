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

    it('allows an explicit isolated CI build without credentials in the browser too', () => {
        vi.stubEnv('NODE_ENV', 'production');
        vi.stubEnv('CI', '');
        vi.stubEnv('PEZCODE_CI_OFFLINE', '');
        vi.stubEnv('PEZCODE_CATALOG_OFFLINE', '1');
        vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', '');
        vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', '');
        expect(createCatalogClient()).toBeNull();
    });

    it.each([
        ['false', '1', '0'],
        ['true', '', '0'],
        ['true', '1', '1'],
    ])('resolves the bundled build flag from CI=%s and requested mode=%s', async (ci, requested, expected) => {
        vi.stubEnv('CI', ci);
        vi.stubEnv('PEZCODE_CI_OFFLINE', requested);
        vi.resetModules();
        const { default: config } = await import('../next.config');
        expect(config.env?.PEZCODE_CATALOG_OFFLINE).toBe(expected);
    });

    it('requires configuration when the resolved build mode is normal', () => {
        vi.stubEnv('NODE_ENV', 'production');
        vi.stubEnv('PEZCODE_CATALOG_OFFLINE', '0');
        vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', '');
        vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', '');
        expect(() => createCatalogClient()).toThrow('Faltan las variables de entorno');
    });
});
