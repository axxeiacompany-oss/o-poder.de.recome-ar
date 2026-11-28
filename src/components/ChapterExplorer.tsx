import { useState } from 'react';
import { CHAPTERS } from '../data/bookData';

export function ChapterExplorer() {
  const [selectedIndex, setSelectedIndex] = useState(1); // Start on Cap. 01 O ponto zero
  const activeChapter = CHAPTERS[selectedIndex];

  return (
    <section id="capitulos" className="py-20 sm:py-24 bg-[#FAF8F3] border-b border-[#0B1A33]/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#A47926]">
            SUMÁRIO COMENTADO · 11 CAPÍTULOS + 10 EXERCÍCIOS
          </p>
          <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1A33] leading-tight text-balance">
            Cada capítulo une clareza de conceito com um exercício escrito imediato
          </h2>
          <p className="mt-4 text-base text-[#0B1A33]/75 leading-relaxed">
            Ler sobre mudança não muda ninguém; praticar muda. Selecione qualquer capítulo abaixo para
            ver o eixo central e o exercício prático correspondente.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Clean Editorial Table of Contents */}
          <div className="lg:col-span-6 border border-[#0B1A33]/12 rounded-xl bg-white overflow-hidden">
            <div className="divide-y divide-[#0B1A33]/8">
              {CHAPTERS.map((chapter, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={chapter.number}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className={`w-full text-left px-5 py-3.5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#0B1A33] text-white'
                        : 'bg-white text-[#0B1A33] hover:bg-[#F2ECE0]/70'
                    }`}
                  >
                    <div className="flex items-baseline gap-3.5 min-w-0">
                      <span
                        className={`text-xs font-semibold tabular-nums shrink-0 ${
                          isActive ? 'text-[#D4AC53]' : 'text-[#A47926]'
                        }`}
                      >
                        {chapter.number === '00' ? 'Intro' : chapter.number}
                      </span>
                      <span className="text-sm font-medium truncate">{chapter.title}</span>
                    </div>
                    <span
                      className={`text-xs tabular-nums shrink-0 ${
                        isActive ? 'text-white/70' : 'text-[#0B1A33]/45'
                      }`}
                    >
                      {chapter.pages}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Chapter Detail Card */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="rounded-xl bg-[#0B1A33] text-white p-7 sm:p-9 border border-[#C6973B]/35">
              <div className="flex items-center justify-between gap-4 text-xs text-[#D4AC53] font-semibold tracking-[0.12em]">
                <span>
                  {activeChapter.number === '00'
                    ? 'INTRODUÇÃO'
                    : `CAPÍTULO ${activeChapter.number}`}
                </span>
                <span className="tabular-nums text-white/65 font-normal">
                  {activeChapter.pages}
                </span>
              </div>

              <h3 className="mt-3 font-editorial text-2xl sm:text-3xl font-semibold text-white leading-snug">
                {activeChapter.title}
              </h3>

              <p className="mt-3 font-editorial italic text-base text-[#E2E8F0]/90 leading-relaxed">
                “{activeChapter.epigraph}”
              </p>

              <div className="my-6 h-px bg-[#C6973B]/30" />

              <p className="text-sm sm:text-base text-[#E2E8F0]/85 leading-relaxed">
                {activeChapter.summary}
              </p>

              {activeChapter.exerciseTitle && (
                <div className="mt-7 rounded-lg bg-[#F2ECE0] text-[#0B1A33] p-5 border border-[#C6973B]/35">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#A47926]">
                    PRÁTICA DO CAPÍTULO
                  </p>
                  <p className="mt-1.5 font-editorial text-lg font-semibold text-[#0B1A33]">
                    {activeChapter.exerciseTitle}
                  </p>
                  <p className="mt-1.5 text-sm text-[#0B1A33]/80 leading-relaxed">
                    {activeChapter.exercisePrompt}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
