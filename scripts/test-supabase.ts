import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';

// Función para cargar .env.local manualmente para el script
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

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

async function testConnection() {
    console.log('🔄 Probando conexión con la API de Supabase...');

    if (!supabaseUrl || !supabaseAnonKey) {
        console.error('❌ Error: No se encontraron las variables en .env.local');
        console.log('Asegúrate de que el archivo .env.local existe y tiene las claves.');
        return;
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey);

    try {
        const { data, error } = await supabase
            .from('fish')
            .select('id')
            .limit(1);

        if (error) {
            console.error('❌ Error recibido de Supabase:');
            console.error(JSON.stringify(error, null, 2));
            return;
        }

        console.log('✅ ¡Conexión exitosa!');
        console.log('La API respondió correctamente. La tabla "fish" está lista.');
    } catch (err) {
        console.error('❌ Error inesperado al intentar conectar:');
        console.error(err);
    }
}

testConnection();
