import { Metadata } from 'next';
import LearnSystem from '@/components/LearnSystem'; // Asegúrate de que la ruta sea correcta

export const metadata: Metadata = {
  title: 'Aprende Acuariofilia - Pezcode',
  description: 'Biblioteca de recursos educativos sobre cuidado de peces, enfermedades y mantenimiento.',
};

export default function AprendePage() {
  return (
    <div className="min-h-screen bg-[#fafbfc]">
      <div className="container mx-auto px-4 py-12">
        {/* Aquí cargamos todo el sistema interactivo */}
        <LearnSystem />
      </div>
    </div>
  );
}