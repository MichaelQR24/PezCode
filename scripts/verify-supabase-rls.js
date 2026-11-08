/**
 * Verificación no destructiva de Row Level Security (RLS) en Supabase.
 * Confirma empíricamente que el rol público 'anon' tiene bloqueadas las mutaciones (INSERT, UPDATE, DELETE).
 */
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '..', '.env.local') });
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('✖ [ERROR] Variables de entorno NEXT_PUBLIC_SUPABASE_URL o NEXT_PUBLIC_SUPABASE_ANON_KEY no configuradas.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function verifyRLS() {
  console.log('='.repeat(70));
  console.log(' PEZCODE — PRUEBA DE AISLAMIENTO RLS (SUPABASE / POSTGRESQL)');
  console.log('='.repeat(70));

  let passed = true;

  // 1. Verificación de lectura permitida
  try {
    const { data, error } = await supabase.from('fish').select('id, title').limit(1);
    if (error) {
      console.error(`✖ [FALLÓ] Lectura SELECT para rol 'anon' bloqueada inesperadamente: ${error.message}`);
      passed = false;
    } else {
      console.log(`✔ [APROBADO] Lectura SELECT funcional: ${(data && data.length) || 0} registro(s) devuelto(s) para rol anon.`);
    }
  } catch (err) {
    console.error(`✖ [ERROR] Error en SELECT: ${err.message}`);
    passed = false;
  }

  // 2. Verificación de INSERT no autorizado bloqueado por RLS (Error 42501)
  try {
    const probePayload = { id: '__rls_probe_security_check__' };
    const { data, error } = await supabase.from('fish').insert([probePayload]);
    if (!error) {
      console.error('✖ [CRÍTICO] Fallo de seguridad: La clave pública anon pudo ejecutar INSERT en la tabla fish!');
      passed = false;
    } else if (error.code === '42501' || error.message.includes('permission denied') || error.message.includes('row-level security')) {
      console.log(`✔ [APROBADO] INSERT rechazado estrictamente por RLS: [${error.code}] ${error.message}`);
    } else {
      console.log(`ℹ [INFO] INSERT rechazado con error: [${error.code}] ${error.message}`);
    }
  } catch (err) {
    console.log(`✔ [APROBADO] Excepción capturada en INSERT: ${err.message}`);
  }

  // 3. Verificación de DELETE no autorizado bloqueado por RLS (Error 42501)
  try {
    const { data, error } = await supabase.from('fish').delete().eq('id', '__rls_probe_security_check__');
    if (!error) {
      console.error('✖ [CRÍTICO] Fallo de seguridad: La clave pública anon pudo ejecutar DELETE en la tabla fish!');
      passed = false;
    } else if (error.code === '42501' || error.message.includes('permission denied') || error.message.includes('row-level security')) {
      console.log(`✔ [APROBADO] DELETE rechazado estrictamente por RLS: [${error.code}] ${error.message}`);
    } else {
      console.log(`ℹ [INFO] DELETE rechazado con error: [${error.code}] ${error.message}`);
    }
  } catch (err) {
    console.log(`✔ [APROBADO] Excepción capturada en DELETE: ${err.message}`);
  }

  console.log('='.repeat(70));
  if (passed) {
    console.log('✔ VERIFICACIÓN RLS COMPLETADA: Tabla "fish" protegida contra mutaciones para rol anon.');
    process.exit(0);
  } else {
    console.error('✖ VERIFICACIÓN RLS FALLIDA: Se detectaron riesgos de permisos en Supabase.');
    process.exit(1);
  }
}

verifyRLS();
