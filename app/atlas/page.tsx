import { getAllFish, getFishCategories } from '@/lib/fishService';
import AtlasGrid from '@/app/atlas/AtlasGrid';

export const metadata = {
  title: 'Atlas de Peces - Pezcode',
  description: 'Explora la enciclopedia técnica más completa para el acuarista moderno.',
};

export default async function AtlasPage() {
  const initialFish = await getAllFish();
  const categories = await getFishCategories();

  return (
    <AtlasGrid initialFish={initialFish} categories={categories} />
  );
}
