import '@testing-library/jest-dom';
import dotenv from 'dotenv';
import { vi } from 'vitest';

dotenv.config({ path: '.env' });
dotenv.config({ path: '.env.local' });

if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://vkdgvrirckzbgseadwsy.supabase.co';
}
if (!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZrZGd2cmlyY2t6YmdzZWFkd3N5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgxNjg1MjUsImV4cCI6MjA4Mzc0NDUyNX0.hAHYO4ErFVRbE1uFLQFQFH3LCye1hQFVrcY5Xo3D4VI';
}

vi.mock('next/font/google', () => ({
    Geist: () => ({ variable: '--font-geist-sans' }),
    Geist_Mono: () => ({ variable: '--font-geist-mono' }),
}));
