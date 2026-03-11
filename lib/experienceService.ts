// lib/experienceService.ts
// Servicio para guardar y leer experiencias de acuaristas desde Supabase

import { supabase } from './supabase';

export interface Experience {
  id: string;
  fish_id: string;
  nickname: string;
  years_exp: string;
  liters: string;
  difficulty: string;
  content: string;
  rating: number;
  approved: boolean;
  created_at: string;
}

export interface NewExperience {
  fish_id: string;
  nickname: string;
  years_exp: string;
  liters: string;
  difficulty: string;
  content: string;
}

/**
 * Obtiene todas las experiencias aprobadas para un pez específico.
 * Solo devuelve las filas donde approved = TRUE (controlado por RLS).
 */
export async function getApprovedExperiences(fishId: string): Promise<Experience[]> {
  const { data, error } = await supabase
    .from('experiences')
    .select('*')
    .eq('fish_id', fishId)
    .eq('approved', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error al obtener experiencias:', error.message);
    return [];
  }

  return data as Experience[];
}

/**
 * Guarda una nueva experiencia. Se guarda con approved = FALSE por defecto.
 * Tú la apruebas manualmente desde el panel de Supabase o con la query SQL.
 */
export async function submitExperience(experience: NewExperience): Promise<boolean> {
  const { error } = await supabase
    .from('experiences')
    .insert([experience]);

  if (error) {
    console.error('Error al guardar experiencia:', error.message);
    return false;
  }

  return true;
}
