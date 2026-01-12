
import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';

function loadEnv() {
    const envPath = path.resolve(process.cwd(), '.env.local');
    if (fs.existsSync(envPath)) {
        const envFile = fs.readFileSync(envPath, 'utf8');
        envFile.split('\n').forEach(line => {
            const [key, ...value] = line.split('=');
            if (key && value) {
                process.env[key.trim()] = value.join('=').trim().replace(/^["']|["']$/g, '');
            }
        });
    }
}

loadEnv();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkMolly() {
    const { data, error } = await supabase
        .from('fish')
        .select('*')
        .eq('id', 'molly')
        .single();

    if (error) {
        console.error('Error:', error);
        // Try searching by title if id is different
        const { data: data2 } = await supabase.from('fish').select('*').ilike('title', '%molly%');
        console.log('Search matches:', data2);
        return;
    }

    console.log('Molly Data:', data);
}

checkMolly();
