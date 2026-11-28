import { useState } from 'react';
import { BookOpen } from 'lucide-react';

const COVER_IMAGE_PATH = '/assets/aistudio/WhatsApp_Image_2026-11-28_at_20.36.05_4d1041af.jpeg';

const SINGLE_SAMPLE_PAGE = {
  kicker: 'ANTES DE COMEÇAR · PÁG. 4',
  title: 'Toda vida tem um capítulo em que o mais corajoso a fazer é virar a página.',
  body: [
    'Existe um momento, quase sempre silencioso, em que você percebe que a vida que está vivendo já não cabe em quem você se tornou.',
    'Este livro não promete que sua vida vai mudar em um fim de semana, nem que basta “pensar positivo” para que tudo se ajeite. Promete algo mais verdadeiro: que recomeçar é uma habilidade, e que habilidades se treinam com a prática diária.',
  ],
  quote: '“Não é preciso estar pronto para começar. É preciso começar para, aos poucos, ficar pronto.”',
};

export function BookCoverShowcase() {
  const [viewMode, setViewMode] = useState<'cover' | 'page'>('cover');
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex flex-col items-center lg:items-end justify-center w-full">
      {/* Segmented switcher: Capa / Folhear Página */}
      <div className="mb-5 inline-flex items-center gap-1 p-1 rounded-lg bg-white/10 border border-white/15">
        <button
          type="button"
          onClick={() => setViewMode('cover')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            viewMode === 'cover'
              ? 'bg-[#C6973B] text-[#071123]'
              : 'text-white/80 hover:text-white'
          }`}
        >
          Capa da Edição
        </button>
        <button
          type="button"
          onClick={() => setViewMode('page')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            viewMode === 'page'
              ? 'bg-[#C6973B] text-[#071123]'
              : 'text-white/80 hover:text-white'
          }`}
        >
          Folhear Página
        </button>
      </div>

      {viewMode === 'cover' ? (
        <div className="w-full max-w-[430px] rounded-xl overflow-hidden bg-[#071123] border border-[#C6973B]/45 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.65)]">
          {!imgError ? (
            <img
              src={COVER_IMAGE_PATH}
              alt="O Poder de Recomeçar — E-book completo de 45 páginas por MORTIZZZ Editorial"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto block object-cover"
            />
          ) : (
            <div className="aspect-square w-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#0E2040] to-[#071123]">
              <BookOpen className="w-10 h-10 text-[#D4AC53] mb-4" />
              <p className="text-xs font-semibold tracking-[0.2em] text-[#D4AC53]">MORTIZZZ</p>
              <p className="mt-2 font-editorial text-2xl font-semibold text-white">
                O Poder de Recomeçar
              </p>
              <p className="mt-2 text-xs text-[#E2E8F0]/75">
                E-book completo · 45 páginas
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="w-full max-w-[430px] aspect-square rounded-xl bg-[#FAF8F3] text-[#0B1A33] shadow-[0_28px_70px_-15px_rgba(0,0,0,0.65)] border border-[#C6973B]/50 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1A33]/10">
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A47926]">
                {SINGLE_SAMPLE_PAGE.kicker}
              </span>
              <span className="text-[11px] text-[#0B1A33]/50">MORTIZZZ</span>
            </div>

            <h3 className="mt-5 font-editorial text-xl font-semibold leading-snug text-[#0B1A33]">
              {SINGLE_SAMPLE_PAGE.title}
            </h3>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#0B1A33]/80">
              {SINGLE_SAMPLE_PAGE.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <blockquote className="py-3 border-y border-[#C6973B]/40 font-editorial italic text-sm text-[#0B1A33]/90 text-center">
              {SINGLE_SAMPLE_PAGE.quote}
            </blockquote>
          </div>
        </div>
      )}
    </div>
  );
}
