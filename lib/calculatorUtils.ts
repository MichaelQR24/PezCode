/**
 * utilidades para cálculos relacionados con acuarios.
 * Extraído de CalculadorasContent para permitir pruebas unitarias.
 */

export const calculateVolume = (largo: number, ancho: number, alto: number): number => {
    if (largo <= 0 || ancho <= 0 || alto <= 0) return 0;
    return (largo * ancho * alto) / 1000;
};

export const calculateGravel = (largo: number, ancho: number): number => {
    if (largo <= 0 || ancho <= 0) return 0;
    return (largo * ancho) / 500;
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
