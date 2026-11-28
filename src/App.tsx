import { useState } from 'react';
import { ArrowRight, ChevronDown, Check, ShieldCheck } from 'lucide-react';
import {
  BOOK_SPECS,
  CAKTO_CHECKOUT_URL,
  FAQ_ITEMS,
  SILENT_VILLAINS,
  TESTIMONIALS,
} from './data/bookData';
import { BookCoverShowcase } from './components/BookCoverShowcase';
import { ChapterExplorer } from './components/ChapterExplorer';
import { Plan21DaysSection } from './components/Plan21DaysSection';

export default function App() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#0B1A33]">
      {/* Top Bar Contract: 3 exact zones separated by gap-8 */}
      <header className="sticky top-0 z-40 h-16 bg-[#0B1A33]/95 backdrop-blur-sm border-b border-[#C6973B]/25">
        <div className="max-w-6xl mx-auto h-full px-6 flex items-center justify-between gap-8">
          <a
            href="#inicio"
            className="font-editorial text-lg font-semibold tracking-[0.2em] text-[#D4AC53] whitespace-nowrap shrink-0"
          >
            MORTIZZZ
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#E2E8F0]"
          >
            <a
              href="#o-livro"
              className="hover:text-[#D4AC53] transition-colors whitespace-nowrap shrink-0"
            >
              O Livro
            </a>
            <a
              href="#capitulos"
              className="hover:text-[#D4AC53] transition-colors whitespace-nowrap shrink-0"
            >
              Capítulos
            </a>
            <a
              href="#plano-21-dias"
              className="hover:text-[#D4AC53] transition-colors whitespace-nowrap shrink-0"
            >
              Plano 21 Dias
            </a>
            <a
              href="#perguntas"
              className="hover:text-[#D4AC53] transition-colors whitespace-nowrap shrink-0"
            >
              Perguntas
            </a>
          </nav>

          <div className="shrink-0">
            <a
              href="#oferta"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold rounded-lg bg-[#C6973B] hover:bg-[#D4AC53] text-[#071123] transition-colors whitespace-nowrap shrink-0"
            >
              Garantir exemplar
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* SECTION 1: HERO (Midnight Navy matching book cover) */}
        <section
          id="inicio"
          className="bg-[#0B1A33] text-white border-b border-[#C6973B]/25 pt-12 pb-16 sm:pt-16 sm:pb-20"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Column: Value Proposition */}
              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-[0.14em] text-[#D4AC53]">
                  MORTIZZZ EDITORIAL · EDIÇÃO DIGITAL 2026 · 45 PÁGINAS
                </p>

                <h1 className="mt-4 font-editorial text-[clamp(2.25rem,4vw,3.65rem)] font-semibold leading-[1.1] tracking-tight text-white text-balance max-w-2xl">
                  Recomeçar não é voltar ao início. É começar de novo com tudo o que você já aprendeu.
                </h1>

                <p className="mt-6 text-base sm:text-lg text-[#E2E8F0]/85 leading-relaxed max-w-xl">
                  <strong className="font-semibold text-white">O Poder de Recomeçar</strong> é um
                  manual prático de disciplina sem punição, hábitos que não dependem de motivação,
                  meditação matinal guiada e um plano completo de 21 dias para recuperar o comando
                  do seu dia.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={CAKTO_CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#C6973B] hover:bg-[#D4AC53] text-[#071123] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Adquirir edição digital</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#capitulos"
                    className="inline-flex items-center px-5 py-3.5 rounded-lg border border-white/20 hover:border-[#D4AC53]/70 text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    Conhecer os capítulos
                  </a>
                </div>

                <p className="mt-5 text-xs text-[#E2E8F0]/65">
                  Entrega automática pela Cakto · PDF de alta definição · Garantia de 7 dias
                </p>
              </div>

              {/* Right Column: Interactive Cover & Page Spread */}
              <div className="lg:col-span-5">
                <BookCoverShowcase />
              </div>
            </div>

            {/* Full-Width 4-Column Specification Strip below Hero Split */}
            <div className="mt-14 pt-10 border-t border-white/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {BOOK_SPECS.map((spec) => (
                <div key={spec.value}>
                  <p className="font-editorial text-2xl font-semibold text-[#D4AC53] tabular-nums">
                    {spec.value}
                  </p>
                  <p className="mt-1.5 text-sm text-[#E2E8F0]/75 leading-relaxed">
                    {spec.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: THE MECHANISM ("Por que paramos" — Cap. 1 & 2) */}
        <section id="o-livro" className="py-20 sm:py-24 bg-[#FAF8F3] border-b border-[#0B1A33]/10">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-24">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#A47926]">
                  CAPÍTULO 2 · POR QUE PARAMOS
                </p>
                <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1A33] leading-tight text-balance">
                  O obstáculo raramente é falta de vontade. Quase sempre é falta de um sistema.
                </h2>
                <p className="mt-4 text-base text-[#0B1A33]/75 leading-relaxed">
                  A maioria das pessoas trata a mudança como um evento dramático: a virada do ano, a
                  segunda-feira perfeita, a promessa de acordar às cinco. Quando a empolgação passa
                  no terceiro dia, a culpa ocupa o lugar.
                </p>
                <blockquote className="mt-7 py-4 border-y border-[#C6973B]/45 font-editorial italic text-lg text-[#0B1A33]">
                  “Você não sobe ao nível das suas metas. Você cai ao nível dos seus sistemas.”
                </blockquote>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {SILENT_VILLAINS.map((villain) => (
                  <article
                    key={villain.number}
                    className="rounded-xl bg-white p-6 border border-[#0B1A33]/10 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-xs font-semibold tracking-[0.14em] text-[#A47926] tabular-nums">
                        VILÃO {villain.number}
                      </span>
                      <h3 className="mt-2 font-editorial text-xl font-semibold text-[#0B1A33]">
                        {villain.title}
                      </h3>
                      <p className="mt-3 text-sm text-[#0B1A33]/75 leading-relaxed">
                        {villain.description}
                      </p>
                    </div>
                    <p className="mt-5 pt-4 border-t border-[#0B1A33]/8 text-xs font-semibold text-[#0B1A33]">
                      {villain.remedy}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE CHAPTER & EXERCISE EXPLORER */}
        <ChapterExplorer />

        {/* SECTION 4: INTERACTIVE 21-DAY ROADMAP & TRACKER */}
        <Plan21DaysSection />

        {/* SECTION 5: READER PROOF & HONEST FIT */}
        <section className="py-20 sm:py-24 bg-[#FAF8F3] border-b border-[#0B1A33]/10">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A47926]">
                EXPERIÊNCIA REAL DE LEITORES
              </p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1A33] leading-tight text-balance">
                Construído para caber em uma vida real, não em uma rotina idealizada
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.name}
                  className="rounded-xl bg-white p-6 border border-[#0B1A33]/10 flex flex-col justify-between"
                >
                  <div className="space-y-3 text-sm leading-relaxed text-[#0B1A33]/80">
                    <p>
                      <span className="font-semibold text-[#0B1A33]">Antes: </span>
                      {item.before}
                    </p>
                    <p>
                      <span className="font-semibold text-[#0B1A33]">O ajuste: </span>
                      {item.change}
                    </p>
                    <p>
                      <span className="font-semibold text-[#0B1A33]">Resultado: </span>
                      {item.outcome}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#0B1A33]/10">
                    <p className="text-sm font-semibold text-[#0B1A33]">{item.name}</p>
                    <p className="text-xs text-[#0B1A33]/60">{item.role}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Honest Alignment Box (True to Chapter 0 "Apoio, não substituição") */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl bg-[#F2ECE0]/80 p-7 border border-[#0B1A33]/10">
                <h3 className="font-editorial text-xl font-semibold text-[#0B1A33]">
                  Este livro é para você se:
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#0B1A33]/80">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#A47926] shrink-0 mt-0.5" />
                    <span>Você já começou dezenas de planos na segunda-feira e parou na quinta.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#A47926] shrink-0 mt-0.5" />
                    <span>Quer reduzir a dependência do celular ao acordar e antes de dormir.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#A47926] shrink-0 mt-0.5" />
                    <span>Prefere um roteiro prático de 21 dias a centenas de páginas teóricas.</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl bg-white p-7 border border-[#0B1A33]/10">
                <h3 className="font-editorial text-xl font-semibold text-[#0B1A33]">
                  Transparência editorial
                </h3>
                <p className="mt-4 text-sm text-[#0B1A33]/80 leading-relaxed">
                  Como destaca a própria introdução da obra, este livro não promete transformar sua
                  vida em um fim de semana nem substitui acompanhamento psicológico, psiquiátrico ou
                  médico. É um guia educativo e estruturado para treinar disciplina diária com
                  honestidade e constância.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: CONVERSION / OFFER BLOCK */}
        <section id="oferta" className="py-20 sm:py-24 bg-[#0B1A33] text-white border-b border-[#C6973B]/25">
          <div className="max-w-5xl mx-auto px-6">
            <div className="rounded-2xl bg-[#071123] border border-[#C6973B]/45 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AC53]">
                  EDIÇÃO DIGITAL OFICIAL · ENTREGA IMEDIATA
                </p>
                <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-white leading-tight text-balance">
                  Comece o seu Plano de 21 Dias ainda hoje
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#E2E8F0]/80 leading-relaxed">
                  Ao garantir seu exemplar de <strong className="text-white">O Poder de Recomeçar</strong>,
                  você recebe acesso imediato ao pacote editorial completo em PDF:
                </p>

                <ul className="mt-6 space-y-3 text-sm text-[#E2E8F0]/90">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#D4AC53] shrink-0 mt-0.5" />
                    <span>Livro completo em PDF de alta definição (45 páginas · 11 capítulos)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#D4AC53] shrink-0 mt-0.5" />
                    <span>Caderno guiado com os 10 Exercícios Práticos estruturados</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#D4AC53] shrink-0 mt-0.5" />
                    <span>Roteiro da Meditação Matinal de 10 Minutos + Protocolo do Retorno</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#D4AC53] shrink-0 mt-0.5" />
                    <span>Tabela de Acompanhamento de 21 Dias pronta para imprimir ou usar no tablet</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-5 rounded-xl bg-[#FAF8F3] text-[#0B1A33] p-7 border border-[#C6973B]/40">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#A47926]">
                  ENTREGA AUTOMÁTICA VIA CAKTO
                </p>

                <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#0B1A33]">
                  Edição Digital em PDF
                </h3>
                <p className="mt-2 text-sm text-[#0B1A33]/75 leading-relaxed">
                  Após a confirmação na Cakto, você recebe automaticamente no seu e-mail o acesso ao
                  livro e à tabela imprimível de acompanhamento.
                </p>

                <a
                  href={CAKTO_CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg bg-[#0B1A33] hover:bg-[#13284B] text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Garantir minha cópia na Cakto</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AC53]" />
                </a>

                <div className="mt-5 pt-4 border-t border-[#0B1A33]/10 flex items-start gap-2.5 text-xs text-[#0B1A33]/75">
                  <ShieldCheck className="w-4 h-4 text-[#A47926] shrink-0 mt-0.5" />
                  <span>
                    Pagamento protegido e garantia de 7 dias processados diretamente pela
                    plataforma Cakto.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: FAQ */}
        <section id="perguntas" className="py-20 sm:py-24 bg-[#FAF8F3]">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A47926]">
                DÚVIDAS FREQUENTES
              </p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1A33] text-balance">
                Perguntas antes de começar
              </h2>
            </div>

            <div className="mt-10 divide-y divide-[#0B1A33]/12 border-y border-[#0B1A33]/12">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-editorial text-lg font-semibold text-[#0B1A33]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#A47926] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm text-[#0B1A33]/75 leading-relaxed">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* QUIET EDITORIAL FOOTER */}
      <footer className="bg-[#071123] text-[#E2E8F0]/75 border-t border-[#C6973B]/25 py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-editorial text-base font-semibold tracking-[0.2em] text-[#D4AC53]">
              MORTIZZZ
            </p>
            <p className="mt-2 text-xs text-[#E2E8F0]/60 max-w-md leading-relaxed">
              Disciplina, presença e recomeços, um dia de cada vez. Conteúdo educativo que não
              substitui acompanhamento psicológico, psiquiátrico ou médico.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs">
            <a href="#o-livro" className="hover:text-white transition-colors">
              O Livro
            </a>
            <a href="#capitulos" className="hover:text-white transition-colors">
              Capítulos
            </a>
            <a href="#plano-21-dias" className="hover:text-white transition-colors">
              Plano 21 Dias
            </a>
            <a
              href={CAKTO_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4AC53] hover:text-white transition-colors"
            >
              Adquirir exemplar
            </a>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#E2E8F0]/50">
          <p>Copyright © 2026 MORTIZZZ. Todos os direitos reservados.</p>
          <p>O Poder de Recomeçar — Entrega oficial via Cakto</p>
        </div>
      </footer>
    </div>
  );
}
