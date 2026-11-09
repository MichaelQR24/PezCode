import React from 'react';
import Link from 'next/link';
import { Tag, ArrowRight, Check } from 'lucide-react';
import type { Fish } from '@/app/atlas/fishData';

export interface VarietyCluster {
  key: string;
  title: string;
  subtitle: string;
  speciesIds: string[];
}

export const SPECIES_VARIETY_CLUSTERS: VarietyCluster[] = [
  {
    key: 'betta',
    title: 'Variedades y Morfologías de Betta splendens',
    subtitle: 'Líneas de aleta, selecciones cromáticas y morfos del pez combatiente',
    speciesIds: ['betta', 'betta-halfmoon', 'betta-crowntail', 'betta-plakat', 'betta-dumbo']
  },
  {
    key: 'barbo-tigre',
    title: 'Variedades de Barbo Tigre (Puntigrus tetrazona)',
    subtitle: 'Morfos cromáticos, líneas de selección y variantes genéticas',
    speciesIds: ['barbo-tigre', 'barbo-tigre-albino', 'barbo-tigre-verde', 'barbo-tigre-glofish']
  },
  {
    key: 'escalar',
    title: 'Variedades de Pez Ángel (Pterophyllum scalare)',
    subtitle: 'Patrones de coloración y líneas ornamentales de cíclidos de velo',
    speciesIds: ['escalar', 'escalar-azul', 'escalar-marmol']
  },
  {
    key: 'guppy',
    title: 'Variedades y Linajes de Poecilia',
    subtitle: 'Selecciones de color, aleta e híbridos de Guppy y Endler',
    speciesIds: ['guppy', 'guppy-endler', 'guppy-mosaico']
  },
  {
    key: 'disco',
    title: 'Morfos y Variedades de Pez Disco (Symphysodon)',
    subtitle: 'Patrones cromáticos de selección y variedades icónicas amazónicas',
    speciesIds: ['disco', 'disco-turquesa', 'disco-pigeon-blood']
  },
  {
    key: 'ramirezi',
    title: 'Variedades de Cíclido Ramirezi (Mikrogeophagus ramirezi)',
    subtitle: 'Selecciones morfológicas y mutaciones cromáticas de cíclidos enanos',
    speciesIds: ['ramirezi', 'ramirezi-electric-blue', 'ramirezi-golden', 'ramirezi-balon', 'ramirezi-black']
  },
  {
    key: 'cherry',
    title: 'Morfos de Color de Neocaridina davidi',
    subtitle: 'Gradientes de coloración y líneas de selección de gambas enanas',
    speciesIds: ['cherry', 'gamba-red-fire', 'gamba-blue-velvet']
  },
  {
    key: 'goldfish',
    title: 'Variedades Morfológicas de Goldfish (Carassius auratus)',
    subtitle: 'Morfologías clásicas y variedades de fantasía de agua fría',
    speciesIds: ['goldfish', 'goldfish-fantail', 'goldfish-telescopio', 'goldfish-ranchu']
  },
  {
    key: 'platy',
    title: 'Variedades de Color de Platy (Xiphophorus maculatus)',
    subtitle: 'Patrones de coloración y líneas clásicas de poecílidos vivíparos',
    speciesIds: ['platy', 'platy-sunset', 'platy-mickey-mouse']
  },
  {
    key: 'oscar',
    title: 'Patrones y Variedades de Pez Óscar (Astronotus ocellatus)',
    subtitle: 'Morfos cromáticos y líneas de selección de cíclidos gigantes',
    speciesIds: ['oscar', 'oscar-tigre', 'oscar-albino']
  },
  {
    key: 'cory',
    title: 'Especies Representativas de Corydoras',
    subtitle: 'Siluriformes bentónicos pacíficos para sustratos finos de arena',
    speciesIds: ['cory', 'corydoras-panda', 'corydoras-pimienta', 'corydoras-sterbai']
  },
  {
    key: 'neon-tetra',
    title: 'Especies del Complejo Tetra Neón',
    subtitle: 'Carácidos gregarios diminutos para biotopos de aguas blandas y ácidas',
    speciesIds: ['neon-tetra', 'neon-verde', 'tetra-neon-diamante']
  },
  {
    key: 'otocinclus',
    title: 'Especies de Otocinclus',
    subtitle: 'Loricáridos enanos especializados en pastoreo constante de microalgas',
    speciesIds: ['otocinclus', 'otocinclus-zebra']
  },
  {
    key: 'kuhli',
    title: 'Lochas Serpiente del Género Pangio',
    subtitle: 'Cobítidos bentónicos nocturnos para fondos arenosos y refugios densos',
    speciesIds: ['kuhli', 'locha-kuhli-negra']
  },
  {
    key: 'arlequin',
    title: 'Variedades de Rasbora Arlequín (Trigonostigma)',
    subtitle: 'Ciprínidos asiáticos de cardumen para acuarios comunitarios densamente plantados',
    speciesIds: ['arlequin', 'arlequin-negro']
  },
  {
    key: 'borrachito',
    title: 'Especies del Complejo Borrachito',
    subtitle: 'Carácidos bioindicadores de cardumen compacto y aguas muy oxigenadas',
    speciesIds: ['borrachito', 'borrachito-verdadero']
  },
  {
    key: 'molly',
    title: 'Variedades de Poecilia (Molly)',
    subtitle: 'Poecílidos vivíparos resistentes adaptados a aguas neutras y duras',
    speciesIds: ['molly', 'molly-negro']
  },
  {
    key: 'swordtail',
    title: 'Variedades de Pez Espada (Xiphophorus hellerii)',
    subtitle: 'Líneas ornamentales y morfos de espadas vivíparos de nado rápido',
    speciesIds: ['swordtail', 'espada-kohaku']
  },
  {
    key: 'cebra',
    title: 'Variedades de Pez Cebra (Danio rerio)',
    subtitle: 'Danio rerio nominal y líneas cromáticas de cardumen de superficie',
    speciesIds: ['zebra', 'cebra-glofish']
  },
  {
    key: 'ciclido-limon',
    title: 'Variedades de Labidochromis caeruleus',
    subtitle: 'Cíclidos mbuna del lago Malawi para acuarios rocosos alcalinos',
    speciesIds: ['ciclido-limon', 'ciclido-limon-white']
  }
];

export function getVarietyCluster(fishId: string): VarietyCluster | undefined {
  return SPECIES_VARIETY_CLUSTERS.find(c => c.speciesIds.includes(fishId));
}

interface AtlasVarietyNavProps {
  currentFishId: string;
  allFish: Fish[];
}

export function AtlasVarietyNav({ currentFishId, allFish }: AtlasVarietyNavProps) {
  const cluster = getVarietyCluster(currentFishId);
  if (!cluster || cluster.speciesIds.length <= 1) return null;

  const clusterFish = cluster.speciesIds
    .map(id => allFish.find(f => f.id === id))
    .filter((f): f is Fish => Boolean(f));

  if (clusterFish.length <= 1) return null;

  return (
    <section
      id="variedades-relacionadas"
      className="my-10 p-6 md:p-8 rounded-[2.5rem] bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 border border-slate-200/80 shadow-sm not-prose"
      aria-label={cluster.title}
    >
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/70 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
          <Tag size={12} /> Red Taxonómica y Variedades
        </div>
        <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
          {cluster.title}
        </h3>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          {cluster.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {clusterFish.map(f => {
          const isCurrent = f.id === currentFishId;
          const cleanTitle = f.title.replace(/\s*\([^)]*\)/g, '').split('/')[0].trim();
          const cleanSci = f.scientific.replace(/var\..*$/, '').replace(/\s*\/\s*.*$/, '').trim();

          if (isCurrent) {
            return (
              <div
                key={f.id}
                className="p-4 rounded-2xl border-2 border-blue-500 bg-white shadow-sm flex flex-col justify-between min-h-[110px]"
                aria-current="page"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-bold text-slate-900 text-sm">
                      {cleanTitle}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full shrink-0">
                      <Check size={10} /> Actual
                    </span>
                  </div>
                  <p className="text-xs italic text-slate-500">
                    {cleanSci}
                  </p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-slate-100 text-[11px] font-semibold text-slate-500">
                  Visualizando esta ficha
                </div>
              </div>
            );
          }

          return (
            <Link
              key={f.id}
              href={`/atlas/${f.id}`}
              className="group p-4 rounded-2xl border border-slate-200 bg-white/80 hover:bg-white hover:border-blue-400 hover:shadow-md transition-all flex flex-col justify-between min-h-[110px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors text-sm">
                    {cleanTitle}
                  </h4>
                  <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full shrink-0">
                    {f.difficulty}
                  </span>
                </div>
                <p className="text-xs italic text-slate-500 line-clamp-1">
                  {cleanSci}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600 group-hover:translate-x-0.5 transition-transform">
                <span>Ver ficha y parámetros</span>
                <ArrowRight size={13} />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

