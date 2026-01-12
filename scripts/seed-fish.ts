import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';
// Eliminamos la importación que causaba error
// import { fishDatabase } from '../app/atlas/fishData';

// Cargamos los datos del backup JSON
const fishDatabaseContent = fs.readFileSync(path.resolve(__dirname, 'fish-data-backup.json'), 'utf8');
const fishDatabase: any[] = JSON.parse(fishDatabaseContent);

// Cargador de variables de entorno manual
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

async function seedDatabase() {
    console.log('🚀 Iniciando migración de datos a Supabase...');
    console.log(`Especies a migrar: ${fishDatabase.length}`);

    // Formateamos los datos para que coincidan con el schema SQL
    const formattedFish = fishDatabase.map(fish => ({
        id: fish.id,
        title: fish.title,
        scientific: fish.scientific,
        origin: fish.origin,
        popularity: fish.popularity,
        params: fish.params,
        aquarium: fish.aquarium,
        behavior: fish.behavior,
        compatibility: fish.compatibility,
        engineer_tip: fish.engineerTip, // Nota: camelCase to snake_case del schema
        citation: fish.citation || null,
        long_description: fish.longDescription,
        habitat: fish.habitat,
        feeding: fish.feeding,
        difficulty: fish.difficulty,
        category: fish.category,
        image: fish.image || null
    }));

    // Insertar datos (usamos upsert por si ya existen para que no falle)
    const { data, error } = await supabase
        .from('fish')
        .upsert(formattedFish, { onConflict: 'id' });

    if (error) {
        console.error('❌ Error al migrar datos:');
        console.error(error);
        return;
    }

    console.log('✅ ¡Migración completada con éxito!');
    console.log(`${formattedFish.length} especies de peces han sido guardadas en la nube.`);
}

seedDatabase();
