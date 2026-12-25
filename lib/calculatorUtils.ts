/**
 * utilidades para cálculos relacionados con acuarios.
 * Extraído de CalculadorasContent para permitir pruebas unitarias.
 */

export const calculateVolume = (largo: number, ancho: number, alto: number): number => {
    if (largo <= 0 || ancho <= 0 || alto <= 0) return 0;
    return (largo * ancho * alto) / 1000;
};

/** Profundidad de sustrato recomendada en la guía de /calculadoras (cm). */
export const GRAVEL_DEPTH_CM = 5;
/** Densidad aparente aproximada de la grava seca (kg por litro). */
const GRAVEL_DENSITY_KG_PER_LITER = 1.5;

export const calculateGravel = (largo: number, ancho: number, profundidad: number = GRAVEL_DEPTH_CM): number => {
    if (largo <= 0 || ancho <= 0 || profundidad <= 0) return 0;
    return ((largo * ancho * profundidad) / 1000) * GRAVEL_DENSITY_KG_PER_LITER;
};

export const calculateHeaterPower = (volume: number): number => {
    if (volume <= 0) return 0;
    const watts = Math.ceil(volume);
    return watts < 5 ? 5 : watts;
};

export const calculateCO2 = (ph: number, kh: number): number => {
    if (ph <= 0 || kh <= 0) return 0;
    // Fórmula: CO2 = 3 * KH * 10^(7-pH)
    return 3 * kh * Math.pow(10, 7 - ph);
};

export const calculateBioLoad = (small: number, medium: number, large: number, volume: number): number => {
    if (volume <= 0) return 0;
    // Ponderación de carga por tamaño (cm estimados)
    // Pequeños (2cm prom) * 1.5L/cm = 3L por pez
    // Medianos (6cm prom) * 2.5L/cm = 15L por pez
    // Grandes (15cm prom) * 4L/cm = 60L por pez
    const totalRequiredVolume = (small * 3) + (medium * 15) + (large * 60);
    return (totalRequiredVolume / volume) * 100;
};
