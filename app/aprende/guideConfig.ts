import type { ArticleId } from './articlesData';
import type { GuideLevel, GuideTopic } from './guideTopics';

export interface GuideSource {
  label: string;
  url: string;
}

export interface GuideConfig {
  topic: GuideTopic;
  level: GuideLevel;
  /** Imagen de `public/images/home` o identificador de la especie que ilustra la guía. */
  image: { home: 'ciclado' | 'filtracion' | 'alimentacion' | 'mantenimiento' } | { species: string };
  fishIds: readonly string[];
  tool: { href: '/calculadoras' | `/calculadoras?tab=${'equipo' | 'agua' | 'peces' | 'co2'}` | '/compatibilidad' | '/diagnostico' | '/peces'; label: string };
  sources: readonly GuideSource[];
}

const UF_AMMONIA: GuideSource = { label: 'Universidad de Florida (UF/IFAS): amoníaco en sistemas acuáticos', url: 'https://ask.ifas.ufl.edu/publication/FA031' };
const UF_ICH: GuideSource = { label: 'Universidad de Florida (UF/IFAS): infección por punto blanco', url: 'https://ask.ifas.ufl.edu/publication/FA006' };
const UF_SALT: GuideSource = { label: 'Universidad de Florida (UF/IFAS): uso de la sal en acuicultura', url: 'https://ask.ifas.ufl.edu/publication/VM007' };
const MERCK_WATER: GuideSource = { label: 'Merck Veterinary Manual: problemas ambientales en sistemas acuáticos', url: 'https://merckvetmanual.com/exotic-and-laboratory-animals/aquatic-systems/environmental-diseases-of-aquatic-animals-in-aquatic-systems' };
const MERCK_CARE: GuideSource = { label: 'Merck Veterinary Manual: manejo de peces de acuario', url: 'https://www.merckvetmanual.com/exotic-and-laboratory-animals/aquarium-fish/management-of-aquarium-fish' };
const SRAC_MYCOBACTERIA: GuideSource = { label: 'SRAC 4706: infecciones por micobacterias en peces (R. Francis-Floyd, 2011)', url: 'https://www.srac.msstate.edu/pdfs/Fact%20Sheets/4706%20Myobacterial%20Infections%20of%20Fish.pdf' };
const PAR_TABLES: GuideSource = { label: 'The 2Hr Aquarist: niveles de PAR en acuarios plantados', url: 'https://www.2hraquarist.com/blogs/light-3pillars/par_for_planted_tank' };
const LIGHT_HOURS: GuideSource = { label: 'The 2Hr Aquarist: horas de luz en acuarios plantados', url: 'https://www.2hraquarist.com/blogs/light-3pillars/planted-tank-light-hours' };
const BLACK_BEARD_ALGAE: GuideSource = { label: 'The 2Hr Aquarist: control del alga pincel (BBA)', url: 'https://www.2hraquarist.com/blogs/algae-control/how-to-control-bba' };
const TEMPERATURE_SHRIMP: GuideSource = { label: 'Tropea y col. (2015), PLoS ONE: temperatura y reproducción de la gamba cherry', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4359132/' };
const DISCUS_CARE: GuideSource = { label: 'Buckley y col. (2010): alimentación de las crías con mucosa en Discos', url: 'https://researchportal.plymouth.ac.uk/en/publications/biparental-mucus-feeding-a-unique-example-of-parental-care-in-an--2/' };
const GUPPY_PROFILE: GuideSource = { label: 'Seriously Fish: Poecilia reticulata', url: 'https://www.seriouslyfish.com/species/poecilia-reticulata' };
const NEON_PROFILE: GuideSource = { label: 'Seriously Fish: Paracheirodon innesi', url: 'https://www.seriouslyfish.com/species/paracheirodon-innesi' };
const CARDINAL_PROFILE: GuideSource = { label: 'Seriously Fish: Paracheirodon axelrodi', url: 'https://www.seriouslyfish.com/species/paracheirodon-axelrodi' };
const RAM_PROFILE: GuideSource = { label: 'Seriously Fish: Mikrogeophagus ramirezi', url: 'https://www.seriouslyfish.com/species/mikrogeophagus-ramirezi' };
const STERBAI_PROFILE: GuideSource = { label: 'Seriously Fish: Hoplisoma (Corydoras) sterbai', url: 'https://www.seriouslyfish.com/species/hoplisoma-sterbai' };
const ANGELFISH_FISHBASE: GuideSource = { label: 'FishBase: Pterophyllum scalare', url: 'https://www.fishbase.se/summary/4717' };
const DISCUS_FISHBASE: GuideSource = { label: 'FishBase: Symphysodon aequifasciatus', url: 'https://www.fishbase.se/summary/Symphysodon-aequifasciatus' };
const ANGELFISH_LARVAE: GuideSource = { label: 'Korzelecka-Orkisz y col. (2012): desarrollo temprano del Escalar', url: 'https://www.scielo.br/j/ni/a/wxW7HWMjVrwshnFBKqkvQ7g/?lang=en' };

export const GUIDE_CONFIG: Readonly<Record<ArticleId, GuideConfig>> = {
  ciclado: {
    topic: 'Primeros pasos', level: 'Principiante', image: { home: 'ciclado' },
    fishIds: ['zebra', 'guppy', 'platy'],
    tool: { href: '/calculadoras', label: 'Calcular los litros de mi acuario' },
    sources: [UF_AMMONIA, MERCK_CARE, MERCK_WATER],
  },
  filtracion: {
    topic: 'Primeros pasos', level: 'Principiante', image: { home: 'filtracion' },
    fishIds: ['ancistrus', 'goldfish', 'oscar'],
    tool: { href: '/calculadoras?tab=equipo', label: 'Calcular el filtro y el calentador' },
    sources: [UF_AMMONIA, MERCK_CARE],
  },
  'aclimatacion-goteo': {
    topic: 'Primeros pasos', level: 'Principiante', image: { species: 'zebra' },
    fishIds: ['cherry', 'ramirezi', 'disco'],
    tool: { href: '/compatibilidad', label: 'Comprobar la compatibilidad' },
    sources: [
      { label: 'Universidad de Florida (UF/IFAS): transporte y aclimatación de peces ornamentales', url: 'https://ask.ifas.ufl.edu/publication/FA119' },
      UF_AMMONIA,
      MERCK_CARE,
    ],
  },
  nutricion: {
    topic: 'Primeros pasos', level: 'Principiante', image: { home: 'alimentacion' },
    fishIds: ['betta', 'goldfish', 'ancistrus'],
    tool: { href: '/peces', label: 'Ver la dieta de cada pez' },
    sources: [
      { label: 'Universidad de Florida (UF/IFAS): nutrición de los peces', url: 'https://ask.ifas.ufl.edu/publication/FA096' },
      { label: 'Veterinary World (2023): revisión sobre el ajo en la dieta de animales acuáticos', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10420702/' },
    ],
  },
  quimica: {
    topic: 'Primeros pasos', level: 'Intermedio', image: { home: 'mantenimiento' },
    fishIds: ['neon-tetra', 'ramirezi', 'molly'],
    tool: { href: '/peces', label: 'Ver los parámetros de cada pez' },
    sources: [MERCK_WATER, UF_AMMONIA, GUPPY_PROFILE],
  },
  'nano-acuarios': {
    topic: 'Primeros pasos', level: 'Intermedio', image: { species: 'killi-payaso' },
    fishIds: ['betta', 'cherry', 'killi-payaso'],
    tool: { href: '/calculadoras', label: 'Calcular los litros de mi acuario' },
    sources: [UF_AMMONIA, MERCK_WATER, TEMPERATURE_SHRIMP],
  },
  'acuario-latino': {
    topic: 'Peces y gambas', level: 'Principiante', image: { species: 'corydoras-sterbai' },
    fishIds: ['corydoras-sterbai', 'neon-tetra', 'ramirezi', 'otocinclus'],
    tool: { href: '/compatibilidad', label: 'Comprobar la compatibilidad' },
    sources: [CARDINAL_PROFILE, RAM_PROFILE, STERBAI_PROFILE],
  },
  'guia-tetras': {
    topic: 'Peces y gambas', level: 'Intermedio', image: { species: 'neon-tetra' },
    fishIds: ['neon-tetra', 'neon-verde', 'borrachito', 'pez-hacha'],
    tool: { href: '/compatibilidad', label: 'Comprobar la compatibilidad' },
    sources: [NEON_PROFILE, CARDINAL_PROFILE],
  },
  'guia-viviparios': {
    topic: 'Peces y gambas', level: 'Principiante', image: { species: 'platy' },
    fishIds: ['guppy', 'molly', 'platy', 'swordtail'],
    tool: { href: '/calculadoras', label: 'Calcular los litros de mi acuario' },
    sources: [
      GUPPY_PROFILE,
      { label: 'Seriously Fish: Poecilia sphenops', url: 'https://www.seriouslyfish.com/species/poecilia-sphenops' },
      { label: 'Seriously Fish: Xiphophorus maculatus', url: 'https://www.seriouslyfish.com/species/xiphophorus-maculatus' },
      { label: 'Seriously Fish: Xiphophorus hellerii', url: 'https://www.seriouslyfish.com/species/xiphophorus-hellerii' },
    ],
  },
  'guia-ciclidos-sudamericanos': {
    topic: 'Peces y gambas', level: 'Avanzado', image: { species: 'escalar' },
    fishIds: ['disco', 'escalar', 'ramirezi', 'oscar'],
    tool: { href: '/compatibilidad', label: 'Comprobar la compatibilidad' },
    sources: [DISCUS_FISHBASE, ANGELFISH_FISHBASE, RAM_PROFILE, DISCUS_CARE],
  },
  'guia-corydoras': {
    topic: 'Peces y gambas', level: 'Principiante', image: { species: 'corydoras-panda' },
    fishIds: ['cory', 'corydoras-panda', 'corydoras-pimienta', 'corydoras-sterbai'],
    tool: { href: '/compatibilidad', label: 'Comprobar la compatibilidad' },
    sources: [
      STERBAI_PROFILE,
      { label: 'Seriously Fish: Hoplisoma (Corydoras) paleatum', url: 'https://www.seriouslyfish.com/species/hoplisoma-paleatum' },
      { label: 'Seriously Fish: Osteogaster (Corydoras) aenea', url: 'https://www.seriouslyfish.com/species/osteogaster-aenea' },
      { label: 'Dias y col. (2024): nueva clasificación de los Corydoras', url: 'https://ueaeprints.uea.ac.uk/id/eprint/97869' },
    ],
  },
  'guia-loricariidos': {
    topic: 'Peces y gambas', level: 'Intermedio', image: { species: 'ancistrus' },
    fishIds: ['ancistrus', 'otocinclus', 'otocinclus-zebra'],
    tool: { href: '/compatibilidad', label: 'Comprobar la compatibilidad' },
    sources: [
      { label: 'Seriously Fish: Ancistrus común', url: 'https://www.seriouslyfish.com/species/ancistrus-cf-cirrhosus' },
      { label: 'FishBase: Pterygoplichthys pardalis', url: 'https://fishbase.se/summary/Pterygoplichthys-pardalis.html' },
      { label: 'German (2009): ¿digieren la madera los peces gato que la raspan?', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2762535' },
      { label: 'Wikipedia: sistema de números L', url: 'https://en.wikipedia.org/wiki/L-number' },
    ],
  },
  'gambas-neocaridinas': {
    topic: 'Peces y gambas', level: 'Principiante', image: { species: 'cherry' },
    fishIds: ['cherry', 'otocinclus'],
    tool: { href: '/compatibilidad', label: 'Comprobar la compatibilidad' },
    sources: [
      TEMPERATURE_SHRIMP,
      { label: 'Universidad de Florida (UF/IFAS): Neocaridina davidi', url: 'https://ask.ifas.ufl.edu/publication/IN1301' },
    ],
  },
  plantado: {
    topic: 'Plantas y algas', level: 'Principiante', image: { species: 'arlequin' },
    fishIds: ['otocinclus', 'cherry', 'arlequin'],
    tool: { href: '/calculadoras?tab=co2', label: 'Estimar el CO2 del acuario' },
    sources: [PAR_TABLES, LIGHT_HOURS, BLACK_BEARD_ALGAE],
  },
  'iluminacion-led': {
    topic: 'Plantas y algas', level: 'Intermedio', image: { species: 'borrachito' },
    fishIds: ['otocinclus', 'cherry', 'neon-tetra'],
    tool: { href: '/calculadoras?tab=co2', label: 'Estimar el CO2 del acuario' },
    sources: [PAR_TABLES, LIGHT_HOURS],
  },
  'control-algas': {
    topic: 'Plantas y algas', level: 'Intermedio', image: { species: 'sae' },
    fishIds: ['sae', 'otocinclus', 'ancistrus', 'cherry'],
    tool: { href: '/calculadoras?tab=co2', label: 'Estimar el CO2 del acuario' },
    sources: [
      BLACK_BEARD_ALGAE,
      LIGHT_HOURS,
      { label: 'The 2Hr Aquarist: control de cianobacterias', url: 'https://www.2hraquarist.com/blogs/algae-control/how-to-control-cynobacteria' },
    ],
  },
  ich: {
    topic: 'Salud', level: 'Intermedio', image: { species: 'molly' },
    fishIds: ['molly', 'betta', 'corydoras-panda'],
    tool: { href: '/diagnostico', label: 'Revisar los síntomas de mi pez' },
    sources: [UF_ICH, UF_SALT, MERCK_CARE],
  },
  enfermedades: {
    topic: 'Salud', level: 'Intermedio', image: { species: 'goldfish' },
    fishIds: ['betta', 'goldfish', 'disco'],
    tool: { href: '/diagnostico', label: 'Revisar los síntomas de mi pez' },
    sources: [MERCK_CARE, UF_ICH, UF_SALT, SRAC_MYCOBACTERIA],
  },
  guppys: {
    topic: 'Cría', level: 'Principiante', image: { species: 'guppy' },
    fishIds: ['guppy', 'guppy-endler', 'molly'],
    tool: { href: '/compatibilidad', label: 'Comprobar la compatibilidad' },
    sources: [
      GUPPY_PROFILE,
      { label: 'USGS: enfermedad causada por Tetrahymena corlissi (Hoffman y col., 1975)', url: 'https://www.usgs.gov/publications/a-disease-freshwater-fishes-caused-tetrahymena-corlissi-thompson-1955-and-a-key' },
      SRAC_MYCOBACTERIA,
    ],
  },
  'reproduccion-ciclidos': {
    topic: 'Cría', level: 'Avanzado', image: { species: 'disco' },
    fishIds: ['escalar', 'disco', 'ramirezi'],
    tool: { href: '/compatibilidad', label: 'Comprobar la compatibilidad' },
    sources: [ANGELFISH_LARVAE, DISCUS_CARE, ANGELFISH_FISHBASE, DISCUS_FISHBASE],
  },
};
