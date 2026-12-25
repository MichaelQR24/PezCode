export interface CalculatorSource {
  label: string;
  url: string;
}

export const GLASS_SOURCE: CalculatorSource = { label: 'Wikipedia: propiedades físicas del vidrio (densidad)', url: 'https://en.wikipedia.org/wiki/List_of_physical_properties_of_glass' };
export const HEATER_SOURCE: CalculatorSource = { label: 'Aquarium Co-Op: cómo elegir la potencia del calentador', url: 'https://www.aquariumcoop.com/blogs/aquarium/heater-wattage' };
export const OXYGEN_SOURCE: CalculatorSource = { label: 'Universidad de Florida (UF/IFAS): oxígeno disuelto para peces', url: 'https://ask.ifas.ufl.edu/publication/FA002' };
export const FILTER_SOURCES: readonly CalculatorSource[] = [
  { label: 'OASE: caudal recomendado del filtro', url: 'https://www.oase.com/en/aquarium/inspiration-guides/all-about-aquarium-filters-an-essential-for-your-tank' },
  { label: 'Aqueon: cómo elegir el filtro', url: 'https://www.aqueon.com/articles/how-to-choose-the-best-filter-for-you-and-your-tank' },
];
export const WATER_SOURCES: readonly CalculatorSource[] = [
  { label: 'Merck Veterinary Manual: manejo de peces de acuario', url: 'https://www.merckvetmanual.com/exotic-and-laboratory-animals/aquarium-fish/management-of-aquarium-fish' },
];
export const CO2_SOURCES: readonly CalculatorSource[] = [
  { label: 'Practical Fishkeeping: el CO2 y sus límites para los peces', url: 'https://www.practicalfishkeeping.co.uk/features/co2-striking-the-balance/' },
  { label: 'Aquarium Science: relación entre KH, pH y CO2', url: 'https://aquariumscience.org/index.php/15-6-2-kh-ph-co2-relationships' },
];
