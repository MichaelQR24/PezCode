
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

async function exportFish() {
    const { data, error } = await supabase
        .from('fish')
        .select('*')
        .order('title', { ascending: true });

    if (error) {
        console.error('Error fetching fish:', error);
        return;
    }

    // Adapt database fish to frontend Fish interface if needed
    // The seed script used snake_case for db, let's map back to camelCase
    const mappedFish = data.map((dbFish: any) => ({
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
        citation: dbFish.citation,
        longDescription: dbFish.long_description,
        habitat: dbFish.habitat,
        feeding: dbFish.feeding,
        difficulty: dbFish.difficulty,
        category: dbFish.category,
        image: dbFish.image
    }));

    const outputPath = path.resolve(process.cwd(), 'scripts/fish-data-backup.json');
    fs.writeFileSync(outputPath, JSON.stringify(mappedFish, null, 2));

    console.log(`✅ Exportadas ${mappedFish.length} especies a scripts/fish-data-backup.json`);
}

exportFish();
