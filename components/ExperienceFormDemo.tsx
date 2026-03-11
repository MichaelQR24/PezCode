'use client';

import { useState } from 'react';
import { CheckCircle, ChevronRight, ChevronLeft, Star } from 'lucide-react';

// ──────────────────────────────────────────────────────────────────────────────
//  Reseñas demo — cada una tiene fish_id.
//  Cuando conectes Supabase, esto vendrá de:
//    SELECT * FROM experiences WHERE fish_id = '{fishId}' AND approved = true
// ──────────────────────────────────────────────────────────────────────────────
const ALL_MOCK_REVIEWS = [
  {
    id: 1,
    fish_id: 'betta',
    nickname: 'MarisaAcuario',
    years: '1-3 años',
    liters: '20-40L',
    rating: 5,
    content:
      'Tengo mi Betta Halfmoon en un 30L plantado con Cryptocoryne desde hace dos años. Al principio no ponía calentador y se volvió lento e inapetente. Desde que mantengo 27°C estables es otro pez: colores brillantes y come con entusiasmo cada mañana.',
  },
  {
    id: 2,
    fish_id: 'betta',
    nickname: 'CarlosPezCode',
    years: '3+ años',
    liters: '40-80L',
    rating: 4,
    content:
      'El mayor error fue ponerlo con un Gourami creyendo que se llevarían bien. En 48h el Betta tenía las aletas dañadas. En solitario con plantas flotantes es increíblemente expresivo — me sigue por el cristal.',
  },
  {
    id: 3,
    fish_id: 'guppy',
    nickname: 'TropicalPetsMX',
    years: '1-3 años',
    liters: '40-80L',
    rating: 5,
    content:
      'Los Guppys son perfectos para empezar. En dos meses ya tenía crías nadando. El truco es tener plantas densas para que los alevines sobrevivan a los adultos. Ahora tengo tres generaciones distintas.',
  },
  {
    id: 4,
    fish_id: 'guppy',
    nickname: 'AquaRookie',
    years: '< 1 año',
    liters: '20-40L',
    rating: 4,
    content:
      'Mi primer pez y no pudo ser mejor elección. Resistentes al cambio de parámetros, coloridos y muy activos. Lo único que no esperaba es lo rápido que se reproducen — en un mes el acuario se llenó.',
  },
];

const STEPS = [
  {
    id: 1,
    question: '¿Cuánto tiempo llevas cuidando este pez?',
    field: 'years',
    options: ['< 1 año', '1-3 años', '3+ años'],
    emoji: '🗓️',
  },
  {
    id: 2,
    question: '¿En cuántos litros lo tienes?',
    field: 'liters',
    options: ['< 20L', '20-40L', '40-80L', '80L+'],
    emoji: '🪣',
  },
  {
    id: 3,
    question: '¿Cómo calificarías la dificultad?',
    field: 'difficulty',
    options: ['Muy difícil 😰', 'Difícil 😕', 'Normal 😊', 'Fácil 😄', 'Muy fácil 🤩'],
    emoji: '📊',
  },
];

interface FormData {
  years: string;
  liters: string;
  difficulty: string;
  content: string;
  nickname: string;
  consent: boolean;
}

interface Props {
  fishTitle: string;
  fishId: string;
}

export default function ExperienceFormDemo({ fishTitle, fishId }: Props) {
  // Filtra reseñas solo para ESTE pez — igual que hará Supabase con fish_id
  const reviews = ALL_MOCK_REVIEWS.filter(r => r.fish_id === fishId);

  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>({
    years: '', liters: '', difficulty: '', content: '', nickname: '', consent: false,
  });
  const [wordCount, setWordCount] = useState(0);

  const currentStep = STEPS[step - 1];

  function selectOption(field: keyof FormData, value: string) {
    setForm(prev => ({ ...prev, [field]: value }));
    setTimeout(() => setStep(s => s + 1), 300);
  }

  function handleContentChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    const text = e.target.value;
    setForm(prev => ({ ...prev, content: text }));
    setWordCount(text.trim() === '' ? 0 : text.trim().split(/\s+/).length);
  }

  function handleSubmit() {
    // En producción: INSERT INTO experiences (fish_id, ...) VALUES (fishId, ...)
    console.log('Guardando para fish_id:', fishId, form);
    setStep(STEPS.length + 2);
  }

  const minWords = 30;
  const canSubmit = wordCount >= minWords && form.nickname.trim().length >= 2 && form.consent;

  return (
    <div className="mb-16">
      {/* Cabecera */}
      <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-8 md:p-10 rounded-[2.5rem] mb-8 text-white relative overflow-hidden">
        <div className="absolute -right-8 -top-8 opacity-10 text-[160px]">🐟</div>
        <div className="relative z-10">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-blue-200 mb-2">Comunidad Pezcode</p>
          <h2 className="text-3xl md:text-4xl font-black mb-3">Experiencias con el {fishTitle}</h2>
          <p className="text-blue-100 max-w-xl">
            {reviews.length > 0
              ? `${reviews.length} acuarista${reviews.length > 1 ? 's' : ''} ya compartió su experiencia. ¿Y tú?`
              : `¡Sé el primero en compartir tu experiencia con el ${fishTitle}!`}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* ── Formulario Wizard ── */}
        <div>
          {step === 0 && (
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl text-center">
              <div className="text-6xl mb-6">🎙️</div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">¿Tienes experiencia con el {fishTitle}?</h3>
              <p className="text-slate-500 mb-8 leading-relaxed">4 preguntas rápidas + tu historia. Menos de 2 minutos.</p>
              <button
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-3 bg-blue-600 text-white font-black py-4 px-10 rounded-2xl shadow-lg hover:bg-blue-700 transition-all hover:scale-105 active:scale-95"
              >
                Compartir mi experiencia <ChevronRight size={20} />
              </button>
            </div>
          )}

          {step >= 1 && step <= STEPS.length && (
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl">
              <div className="flex items-center gap-2 mb-8">
                {[...STEPS, { id: 4 }].map((_, i) => (
                  <div key={i} className={`h-2 flex-1 rounded-full transition-all duration-500 ${i < step ? 'bg-blue-500' : 'bg-slate-200'}`} />
                ))}
                <span className="text-xs text-slate-400 font-bold whitespace-nowrap ml-2">{step}/{STEPS.length + 1}</span>
              </div>
              <div className="text-4xl mb-4">{currentStep.emoji}</div>
              <h3 className="text-2xl font-black text-slate-900 mb-8">{currentStep.question}</h3>
              <div className="grid grid-cols-1 gap-3">
                {currentStep.options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => selectOption(currentStep.field as keyof FormData, opt)}
                    className={`w-full py-4 px-6 rounded-2xl font-bold text-left transition-all duration-200 border-2 ${
                      form[currentStep.field as keyof FormData] === opt
                        ? 'bg-blue-600 text-white border-blue-600 scale-[1.02]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {step > 1 && (
                <button onClick={() => setStep(s => s - 1)} className="mt-6 text-slate-400 text-sm flex items-center gap-1 hover:text-slate-600">
                  <ChevronLeft size={16} /> Volver
                </button>
              )}
            </div>
          )}

          {step === STEPS.length + 1 && (
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl">
              <div className="flex items-center gap-2 mb-6">
                {[...STEPS, { id: 4 }].map((_, i) => (
                  <div key={i} className="h-2 flex-1 rounded-full bg-blue-500" />
                ))}
                <span className="text-xs text-slate-400 font-bold whitespace-nowrap ml-2">{STEPS.length + 1}/{STEPS.length + 1}</span>
              </div>
              <div className="text-4xl mb-4">✍️</div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">Cuéntanos tu historia</h3>
              <p className="text-slate-400 text-sm mb-6">¿Qué aprendiste? ¿Qué harías diferente? Mín. {minWords} palabras.</p>
              <textarea
                value={form.content}
                onChange={handleContentChange}
                placeholder={`Ej: "Tengo mi ${fishTitle} desde hace... Al principio..."`}
                rows={5}
                className="w-full border-2 border-slate-200 rounded-2xl p-4 text-slate-700 resize-none focus:outline-none focus:border-blue-400 transition-colors text-sm"
              />
              <div className={`text-xs mt-1 mb-6 font-bold ${wordCount >= minWords ? 'text-emerald-600' : 'text-slate-400'}`}>
                {wordCount}/{minWords} palabras {wordCount >= minWords ? '✓ ¡Suficiente!' : ''}
              </div>
              <input
                type="text"
                value={form.nickname}
                onChange={e => setForm(p => ({ ...p, nickname: e.target.value }))}
                placeholder="Tu apodo (ej: AquaristoPro)"
                className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-slate-700 focus:outline-none focus:border-blue-400 text-sm mb-4"
              />
              <label className="flex items-start gap-3 cursor-pointer mb-6">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={e => setForm(p => ({ ...p, consent: e.target.checked }))}
                  className="mt-1 w-4 h-4 accent-blue-600"
                />
                <span className="text-xs text-slate-500 leading-relaxed">
                  Acepto que Pezcode publique mi experiencia con el {fishTitle} de forma anónima con mi apodo.
                </span>
              </label>
              <div className="flex gap-3">
                <button onClick={() => setStep(s => s - 1)} className="py-3 px-6 rounded-2xl border-2 border-slate-200 text-slate-500 font-bold hover:border-slate-300">
                  ← Volver
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!canSubmit}
                  className={`flex-1 py-3 px-6 rounded-2xl font-black transition-all ${canSubmit ? 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-[1.02]' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
                >
                  Enviar mi experiencia 🚀
                </button>
              </div>
            </div>
          )}

          {step === STEPS.length + 2 && (
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl text-center">
              <CheckCircle size={64} className="text-emerald-500 mx-auto mb-6" />
              <h3 className="text-2xl font-black text-slate-900 mb-3">¡Gracias, {form.nickname}! 🎉</h3>
              <p className="text-slate-500 leading-relaxed mb-6">
                Tu experiencia con el {fishTitle} está en revisión. Cuando sea aprobada, aparecerá aquí.
              </p>
              <button
                onClick={() => { setStep(0); setForm({ years: '', liters: '', difficulty: '', content: '', nickname: '', consent: false }); setWordCount(0); }}
                className="text-blue-600 font-bold text-sm hover:underline"
              >
                Compartir otra experiencia
              </button>
            </div>
          )}
        </div>

        {/* ── Reseñas de ESTE pez — filtradas por fishId ── */}
        <div className="space-y-5">
          <h3 className="text-lg font-black text-slate-700 flex items-center gap-2 px-1">
            {reviews.length > 0 ? (
              <>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
                {reviews.length} experiencia{reviews.length > 1 ? 's' : ''} sobre el {fishTitle}
              </>
            ) : (
              <>
                <span className="w-2 h-2 rounded-full bg-slate-300 inline-block" />
                Aún no hay experiencias para el {fishTitle}
              </>
            )}
          </h3>

          {reviews.map((review) => (
            <div key={review.id} className="bg-white p-7 rounded-[2rem] border border-slate-100 shadow-lg hover:shadow-xl transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-black text-blue-600 text-sm">
                    {review.nickname.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 text-sm">{review.nickname}</p>
                    <p className="text-xs text-slate-400">{review.years} · {review.liters}</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className={i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'} />
                  ))}
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">{review.content}</p>
            </div>
          ))}

          {reviews.length === 0 && (
            <div className="border-2 border-dashed border-slate-200 rounded-[2rem] p-10 text-center text-slate-400 text-sm">
              <p className="text-3xl mb-3">💬</p>
              <p className="font-bold text-slate-500 mb-1">¡Sé el primero!</p>
              <p>No hay experiencias con el {fishTitle} todavía.<br />¡La tuya podría ser la primera!</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
