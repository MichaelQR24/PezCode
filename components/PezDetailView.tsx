'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Camera,
  Droplets,
  ExternalLink,
  Gauge,
  Info,
  Ruler,
  Thermometer,
  Utensils,
  Users,
} from 'lucide-react';
import PezPhotoPlaceholder from '@/components/PezPhotoPlaceholder';
import type { PezCatalogEntry } from '@/lib/pecesCatalog';

interface PezDetailViewProps {
  fish: PezCatalogEntry;
}

type DetailTabId = 'cuidados' | 'alimentacion' | 'convivencia' | 'fuentes';

const TABS: readonly { id: DetailTabId; label: string }[] = [
  { id: 'cuidados', label: 'Características y Cuidados' },
  { id: 'alimentacion', label: 'Alimentación' },
  { id: 'convivencia', label: 'Comportamiento y Convivencia' },
  { id: 'fuentes', label: 'Fuentes y Créditos' },
];

export default function PezDetailView({ fish }: PezDetailViewProps) {
  const [activeTab, setActiveTab] = useState<DetailTabId>('cuidados');
  const { editorialV2 } = fish;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#101e38]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-7 py-8 sm:py-10">
        {/* Enlace de retorno */}
        <Link
          href="/peces"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-800 mb-5"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Volver a Peces</span>
        </Link>

        {/* Aviso de fotografías provisionales */}
        <div className="rounded-xl bg-[#eef3f9] border border-[#dce6f2] text-slate-600 text-xs px-4 py-2.5 mb-6 flex items-center gap-2">
          <Camera className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
          <span>
            Ficha técnica basada en contenido científico Editorial V2. Las fotografías reales y sus licencias se incorporarán en la siguiente subetapa antes de cualquier publicación comercial.
          </span>
        </div>

        {/* Cabecera 2 columnas: Foto + Galería / Identificación + Parámetros */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-10">
          {/* Columna izquierda: espacio fotografía principal + galería */}
          <div>
            <div className="rounded-2xl overflow-hidden border border-[#dce4ef] shadow-sm">
              <PezPhotoPlaceholder
                speciesName={fish.commonName}
                label="Fotografía principal pendiente"
                aspectClass="aspect-[4/3]"
                variant={0}
              />
            </div>

            <div
              className="grid grid-cols-3 gap-2.5 mt-3"
              aria-label="Espacio reservado para galería fotográfica"
            >
              {[1, 2, 0].map((v, i) => (
                <div
                  key={i}
                  className="rounded-xl overflow-hidden border border-[#dce4ef]"
                >
                  <PezPhotoPlaceholder
                    speciesName={`${fish.commonName} vista ${i + 2}`}
                    variant={v as 0 | 1 | 2}
                    aspectClass="aspect-[16/10]"
                    compact
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Columna derecha: datos principales */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#52749a]">
                Familia {fish.family}
              </span>
              {fish.taxonomicScope !== 'especie' && (
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11px] font-bold">
                  Alcance: {fish.taxonomicScope === 'genero' ? 'Género' : 'Subfamilia / grupo'}
                </span>
              )}
              {fish.difficulty && (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold inline-flex items-center gap-1">
                  <Gauge className="w-3 h-3" aria-hidden="true" />
                  Dificultad: {fish.difficulty}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
              {fish.commonName}
            </h1>
            <p className="text-lg sm:text-xl italic font-semibold text-slate-500 mt-1 mb-4">
              {fish.scientificName}
            </p>

            {fish.taxonomicNote && (
              <p className="text-xs text-blue-900 bg-blue-50/80 border border-blue-200/70 rounded-xl px-3.5 py-2.5 mb-4">
                {fish.taxonomicNote}
              </p>
            )}

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              {editorialV2.leadSummary}
            </p>

            {/* Grid de parámetros verificados */}
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="bg-white border border-[#dce4ef] rounded-xl p-3.5">
                <dt className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 mb-1">
                  <Droplets className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                  Litraje orientativo
                </dt>
                <dd className="text-sm font-extrabold text-slate-900">{fish.volumeLabel}</dd>
              </div>
              <div className="bg-white border border-[#dce4ef] rounded-xl p-3.5">
                <dt className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 mb-1">
                  <Thermometer className="w-3.5 h-3.5 text-cyan-600" aria-hidden="true" />
                  Temperatura
                </dt>
                <dd className="text-sm font-extrabold text-slate-900">{fish.tempLabel}</dd>
              </div>
              <div className="bg-white border border-[#dce4ef] rounded-xl p-3.5">
                <dt className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 mb-1">
                  <Ruler className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  Tamaño adulto
                </dt>
                <dd className="text-sm font-extrabold text-slate-900">{fish.adultSizeLabel}</dd>
              </div>
              <div className="bg-white border border-[#dce4ef] rounded-xl p-3.5">
                <dt className="text-[11px] font-bold text-slate-500 mb-1">pH</dt>
                <dd className="text-sm font-extrabold text-slate-900">{fish.phLabel}</dd>
              </div>
              <div className="bg-white border border-[#dce4ef] rounded-xl p-3.5">
                <dt className="text-[11px] font-bold text-slate-500 mb-1">Dureza (GH)</dt>
                <dd className="text-sm font-extrabold text-slate-900">{fish.ghLabel}</dd>
              </div>
              <div className="bg-white border border-[#dce4ef] rounded-xl p-3.5">
                <dt className="text-[11px] font-bold text-slate-500 mb-1">Zona de nado</dt>
                <dd className="text-xs font-bold text-slate-800 leading-snug">{fish.swimmingZoneLabel}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* PESTAÑAS INTERACTIVAS DEL PROTOTIPO */}
        <div
          role="tablist"
          aria-label="Secciones de la ficha técnica"
          className="flex gap-6 border-b border-[#dce4ef] mb-6 overflow-x-auto"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3 text-sm font-bold whitespace-nowrap border-b-[3px] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-blue-600 border-blue-600'
                    : 'text-slate-500 border-transparent hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* CONTENIDO DE PESTAÑA ACTIVA */}
        <div role="tabpanel" className="max-w-4xl">
          {activeTab === 'cuidados' && (
            <div className="space-y-6">
              <div className="bg-white border border-[#dce4ef] rounded-2xl p-6">
                <h2 className="text-xl font-black text-slate-900 mb-3">
                  Parámetros y requisitos detallados
                </h2>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>
                    <strong className="text-slate-900">Acuario mínimo:</strong>{' '}
                    {editorialV2.verifiedParams.minAquarium}
                  </li>
                  <li>
                    <strong className="text-slate-900">Temperatura:</strong>{' '}
                    {editorialV2.verifiedParams.temp}
                  </li>
                  <li>
                    <strong className="text-slate-900">pH y dureza:</strong>{' '}
                    {editorialV2.verifiedParams.ph} · {editorialV2.verifiedParams.gh}
                  </li>
                  <li>
                    <strong className="text-slate-900">Talla adulta:</strong>{' '}
                    {editorialV2.verifiedParams.adultSize}
                  </li>
                </ul>
              </div>

              {editorialV2.sections.slice(0, 3).map((section) => (
                <article
                  key={section.id}
                  className="bg-white border border-[#dce4ef] rounded-2xl p-6 space-y-3"
                >
                  {section.badge && (
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-600">
                      {section.badge}
                    </span>
                  )}
                  <h3 className="text-lg font-black text-slate-900">{section.title}</h3>
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-sm text-slate-600 leading-relaxed">
                      {p}
                    </p>
                  ))}
                  {section.bulletPoints && section.bulletPoints.length > 0 && (
                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 pt-1">
                      {section.bulletPoints.map((bp, idx) => (
                        <li key={idx}>{bp}</li>
                      ))}
                    </ul>
                  )}
                  {section.callout && (
                    <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-950">
                      <strong className="block mb-1">{section.callout.title}</strong>
                      <span>{section.callout.content}</span>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}

          {activeTab === 'alimentacion' && (
            <div className="bg-white border border-[#dce4ef] rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-blue-600">
                <Utensils className="w-5 h-5" aria-hidden="true" />
                <h2 className="text-xl font-black text-slate-900">Dieta y alimentación</h2>
              </div>
              <p className="text-sm font-semibold text-slate-800">
                Perfil trófico: {fish.dietLabel}
              </p>
              {fish.feedingNote && (
                <p className="text-sm text-slate-600 leading-relaxed">
                  {fish.feedingNote}
                </p>
              )}
              {editorialV2.sections
                .filter((s) => /nutrici|dieta|aliment|trófic/i.test(`${s.title} ${s.id}`))
                .map((section) => (
                  <div key={section.id} className="pt-3 border-t border-slate-100 space-y-2.5">
                    <h3 className="text-base font-extrabold text-slate-900">{section.title}</h3>
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx} className="text-sm text-slate-600 leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </div>
                ))}
            </div>
          )}

          {activeTab === 'convivencia' && (
            <div className="bg-white border border-[#dce4ef] rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-blue-600">
                <Users className="w-5 h-5" aria-hidden="true" />
                <h2 className="text-xl font-black text-slate-900">Comportamiento y convivencia</h2>
              </div>
              <p className="text-sm text-slate-700">
                <strong className="text-slate-900">Comportamiento social:</strong>{' '}
                {fish.socialBehaviorLabel}
              </p>
              <p className="text-sm text-slate-700">
                <strong className="text-slate-900">Estrato de nado:</strong>{' '}
                {fish.swimmingZoneLabel}
              </p>
              {fish.compatibilityNote && (
                <p className="text-sm text-slate-600 leading-relaxed">
                  {fish.compatibilityNote}
                </p>
              )}
              <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600">
                <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  La compatibilidad real no depende únicamente del litraje: evalúa siempre temperatura, química del agua, tamaño adulto, temperamento y distribución por estratos.
                </span>
              </div>
            </div>
          )}

          {activeTab === 'fuentes' && (
            <div className="space-y-4">
              <div className="bg-white border border-[#dce4ef] rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-blue-600">
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                  <h2 className="text-xl font-black text-slate-900">Fuente científica</h2>
                </div>
                <p className="text-sm font-bold text-slate-900">
                  {editorialV2.citation.databaseName} — {editorialV2.citation.author}
                </p>
                <p className="text-sm text-slate-600">{editorialV2.citation.work}</p>
                <p className="text-xs text-slate-500">{editorialV2.citation.verifiedNotes}</p>
                <a
                  href={editorialV2.citation.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline"
                >
                  <span>{editorialV2.citation.label}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="bg-white border border-[#dce4ef] rounded-2xl p-6 space-y-2">
                <div className="flex items-center gap-2 text-blue-600">
                  <Camera className="w-5 h-5" aria-hidden="true" />
                  <h3 className="text-base font-black text-slate-900">Créditos fotográficos</h3>
                </div>
                <p className="text-sm text-slate-600">{fish.photoCreditNote}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
