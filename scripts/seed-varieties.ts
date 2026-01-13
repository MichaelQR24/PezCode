import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.error('Missing Supabase environment variables in .env.local');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function seedVarieties() {
    const batchName = process.argv[2] || 'varieties-batch-1.json';
    const batchPath = path.join(process.cwd(), 'scripts', batchName);

    if (!fs.existsSync(batchPath)) {
        console.error(`Batch file ${batchName} not found`);
        return;
    }

    const varieties = JSON.parse(fs.readFileSync(batchPath, 'utf8'));

    console.log(`Starting insertion of ${varieties.length} entries from ${batchName}...`);

    for (const variety of varieties) {
        const { error } = await supabase
            .from('fish')
            .upsert(variety, { onConflict: 'id' });

        if (error) {
            console.error(`Error inserting ${variety.id}:`, error.message);
        } else {
            console.log(`Successfully inserted/updated: ${variety.title}`);
        }
    }

    console.log('Seeding complete!');
}

seedVarieties();
