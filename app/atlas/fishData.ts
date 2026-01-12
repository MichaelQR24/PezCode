// app/atlas/fishData.ts

export interface Fish {
  id: string;
  title: string;
  scientific: string;
  origin: string;
  popularity: string;
  params: {
    temp: string;
    ph: string;
    gh: string;
  };
  aquarium: string;
  behavior: string;
  compatibility: string;
  engineerTip: string;
  citation?: {
    author: string;
    work: string;
    link: string;
    label: string;
  };
  longDescription: string;
  habitat: string;
  feeding: string;
  difficulty: 'Fácil' | 'Intermedio' | 'Experto';
  category: string;
  image?: string;
}