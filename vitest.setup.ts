import '@testing-library/jest-dom';
import dotenv from 'dotenv';
import { vi } from 'vitest';

dotenv.config({ path: '.env' });
dotenv.config({ path: '.env.local' });

// Catalog unit tests use the local backup via NODE_ENV=test.

vi.mock('next/font/google', () => ({
    Geist: () => ({ variable: '--font-geist-sans' }),
    Geist_Mono: () => ({ variable: '--font-geist-mono' }),
}));
