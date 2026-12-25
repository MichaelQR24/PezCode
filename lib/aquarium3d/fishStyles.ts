/** Dibujo orientativo de cada especie: colores y silueta aproximados, no una referencia de identificación. */
export interface FishStyle {
  /** Largo con el que se dibuja si la ficha no indica el tamaño adulto (cm). */
  drawCm: number;
  /** Altura del cuerpo respecto al largo. */
  deep: number;
  back: string;
  body: string;
  belly: string;
  fin: string;
  /** Tamaño de las aletas respecto al cuerpo. */
  fins: number;
  bars?: string;
  line?: string;
  zone: 'fondo' | 'medio' | 'superficie';
  shape: 'pez' | 'alargado' | 'gamba';
}

type StyleInput = Partial<FishStyle> & Pick<FishStyle, 'drawCm' | 'deep' | 'back' | 'body' | 'belly'>;

function style(input: StyleInput): FishStyle {
  return { fin: input.body, fins: 1, zone: 'medio', shape: 'pez', ...input };
}

const CORY = { drawCm: 5.5, deep: 0.36, zone: 'fondo' as const, fins: 0.9 };

export const FISH_STYLES: Readonly<Record<string, FishStyle>> = {
  betta: style({ drawCm: 7, deep: 0.27, back: '#1d2f8f', body: '#2f5be0', belly: '#4b87ff', fin: '#3b46d8', fins: 2.3 }),
  guppy: style({ drawCm: 5, deep: 0.24, back: '#6d7f86', body: '#b9c6c4', belly: '#e9eee6', fin: '#ff8a2a', fins: 2 }),
  'guppy-endler': style({ drawCm: 3, deep: 0.23, back: '#4d7a58', body: '#7fc06a', belly: '#d9e8c8', fin: '#ff7a1f', fins: 1.2, line: '#1c2b2b' }),
  goldfish: style({ drawCm: 18, deep: 0.42, back: '#e5631a', body: '#ff8f2e', belly: '#ffd08a', fin: '#ff9d47', fins: 1.4 }),
  'neon-tetra': style({ drawCm: 4, deep: 0.25, back: '#3a4a50', body: '#d9463f', belly: '#e9e3dc', fin: '#d8dfe2', fins: 0.7, line: '#25d9ff' }),
  'neon-verde': style({ drawCm: 2.5, deep: 0.24, back: '#39504a', body: '#b8635a', belly: '#e6e0d6', fin: '#d8dfe2', fins: 0.7, line: '#2ff0c0' }),
  escalar: style({ drawCm: 13, deep: 0.72, back: '#8d9297', body: '#d5d9da', belly: '#f1f2ee', fin: '#c6cbd0', fins: 2.2, bars: '#22272d' }),
  platy: style({ drawCm: 6, deep: 0.36, back: '#d2451d', body: '#f56a2c', belly: '#ffb27c', fin: '#f2561f', fins: 0.9 }),
  molly: style({ drawCm: 9, deep: 0.36, back: '#8d8f86', body: '#cfcfc0', belly: '#f3f1e4', fin: '#dcd8bd', fins: 1.2 }),
  oscar: style({ drawCm: 32, deep: 0.46, back: '#2b2622', body: '#5a3b2a', belly: '#b7562a', fin: '#2e2925', fins: 1.1, bars: '#c9602b' }),
  'barbo-tigre': style({ drawCm: 7, deep: 0.43, back: '#b9853d', body: '#e8b85f', belly: '#fbe7b6', fin: '#e2502a', fins: 0.9, bars: '#1f1d1b' }),
  ramirezi: style({ drawCm: 6, deep: 0.42, back: '#8a8c55', body: '#e6cf62', belly: '#f7b25d', fin: '#79b7e0', fins: 1.3, bars: '#343a3c' }),
  disco: style({ drawCm: 15, deep: 0.8, back: '#9d5330', body: '#d9844c', belly: '#edb06e', fin: '#58b0c0', fins: 0.8, bars: '#7d3f26' }),
  cory: style({ ...CORY, back: '#6d6a58', body: '#a89e80', belly: '#e9dfc6' }),
  'corydoras-panda': style({ ...CORY, back: '#c0a78a', body: '#ead8bd', belly: '#f7eedd', bars: '#2a2624' }),
  'corydoras-pimienta': style({ ...CORY, back: '#4c5648', body: '#8b957d', belly: '#dcdcc7' }),
  'corydoras-sterbai': style({ ...CORY, back: '#4b4236', body: '#867b67', belly: '#e6d9bb', fin: '#f0a03a' }),
  ancistrus: style({ drawCm: 13, deep: 0.22, back: '#3e352c', body: '#6b5b49', belly: '#a4907a', fin: '#5a4b3c', fins: 1.3, zone: 'fondo' }),
  'chupa-algas-chino': style({ drawCm: 20, deep: 0.17, back: '#5f5136', body: '#b99b5c', belly: '#ecdcb0', fins: 0.8, line: '#3f3524', zone: 'fondo' }),
  'falso-zorro-volador': style({ drawCm: 12, deep: 0.18, back: '#6f6247', body: '#c4b183', belly: '#f0e6c8', fins: 0.8, line: '#2b2720', zone: 'fondo' }),
  sae: style({ drawCm: 13, deep: 0.18, back: '#77705a', body: '#cbbd94', belly: '#f2ead2', fins: 0.8, line: '#1f1d1a', zone: 'fondo' }),
  otocinclus: style({ drawCm: 4, deep: 0.2, back: '#6c6147', body: '#c2b083', belly: '#f1ead4', fins: 0.8, line: '#38301f', zone: 'fondo' }),
  'otocinclus-zebra': style({ drawCm: 4, deep: 0.2, back: '#2f2b26', body: '#e4ddcc', belly: '#f6f2e6', fins: 0.8, bars: '#2a2724', zone: 'fondo' }),
  kuhli: style({ drawCm: 9, deep: 0.09, back: '#b0682f', body: '#e3a35a', belly: '#f7d2a0', fins: 0.6, bars: '#3a2518', zone: 'fondo', shape: 'alargado' }),
  'locha-kuhli-negra': style({ drawCm: 9, deep: 0.09, back: '#2c211c', body: '#4a372d', belly: '#6d5445', fins: 0.6, zone: 'fondo', shape: 'alargado' }),
  'ciclido-limon': style({ drawCm: 9, deep: 0.28, back: '#e6a914', body: '#ffd23c', belly: '#fff0a6', fins: 1, line: '#ffe27a' }),
  'gourami-perla': style({ drawCm: 11, deep: 0.38, back: '#8c7867', body: '#c8b7a2', belly: '#ee9a5d', fin: '#d9c7b4', fins: 1.2, line: '#3f342d', zone: 'superficie' }),
  arlequin: style({ drawCm: 4.5, deep: 0.38, back: '#b06a3c', body: '#ee9a5f', belly: '#fbd9b6', fin: '#e4673a', fins: 0.8 }),
  borrachito: style({ drawCm: 4.5, deep: 0.25, back: '#8f9a92', body: '#d9ded4', belly: '#f4f4ec', fin: '#e9ece9', fins: 0.8 }),
  'borrachito-verdadero': style({ drawCm: 4.5, deep: 0.25, back: '#8f9a92', body: '#d9ded4', belly: '#f4f4ec', fin: '#e9ece9', fins: 0.8 }),
  'pez-hacha': style({ drawCm: 4, deep: 0.5, back: '#78807a', body: '#c5ccc4', belly: '#eef0e6', fin: '#e4e8e4', fins: 0.8, line: '#3a403e', zone: 'superficie' }),
  swordtail: style({ drawCm: 10, deep: 0.26, back: '#cc3f1c', body: '#f2622b', belly: '#ffb184', fin: '#ef5522', fins: 1.1 }),
  zebra: style({ drawCm: 5, deep: 0.22, back: '#6b6d5c', body: '#d8d3a9', belly: '#f3efd8', fin: '#e6e2c4', fins: 0.8, line: '#28407e', zone: 'superficie' }),
  'killi-payaso': style({ drawCm: 4, deep: 0.2, back: '#b9a06a', body: '#e8d29a', belly: '#f7ecca', fin: '#e8663a', fins: 1, bars: '#2b2522', zone: 'superficie' }),
  cherry: style({ drawCm: 3, deep: 0.2, back: '#a81f1c', body: '#dc3a30', belly: '#f2786a', zone: 'fondo', shape: 'gamba' }),
};
