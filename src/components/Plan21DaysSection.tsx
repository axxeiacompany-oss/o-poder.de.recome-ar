import { useState } from 'react';
import { Check } from 'lucide-react';
import { WEEKS_PLAN, type WeekPlan } from '../data/bookData';

const TRACKER_HABITS = ['Manhã sem tela', 'Meditação', 'Movimento', 'Noite sem tela'] as const;

export function Plan21DaysSection() {
  const [activeWeekId, setActiveWeekId] = useState<WeekPlan['id']>('semana1');
  const [checkedCells, setCheckedCells] = useState<Record<string, boolean>>({
    '1-0': true,
    '1-1': true,
    '1-2': true,
    '1-3': true,
    '2-0': true,
    '2-1': true,
    '2-3': true,
    '3-0': true,
    '3-1': true,
    '3-2': true,
  });

  const activeWeek = WEEKS_PLAN.find((w) => w.id === activeWeekId) ?? WEEKS_PLAN[0];

  const toggleCell = (day: number, habitIdx: number) => {
    const key = `${day}-${habitIdx}`;
    setCheckedCells((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="plano-21-dias" className="py-20 sm:py-24 bg-[#F2ECE0]/70 border-b border-[#0B1A33]/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#A47926]">
              CAPÍTULO 11 · PÁGINAS 37 A 44
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1A33] leading-tight text-balance">
              Plano de transformação de 21 dias, em três semanas graduais
            </h2>
            <p className="mt-4 text-base text-[#0B1A33]/75 leading-relaxed">
              Não há mágica no número 21: ele serve como intervalo realista para criar ritmo, ganhar
              confiança e sentir os primeiros efeitos sem sobrecarga.
            </p>
          </div>

          {/* Interactive Week Selector */}
          <div
            role="tablist"
            aria-label="Semanas do Plano de 21 Dias"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#E6DEC9]/80 border border-[#0B1A33]/10 self-start lg:self-auto"
          >
            {WEEKS_PLAN.map((week) => {
              const selected = week.id === activeWeekId;
              return (
                <button
                  key={week.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveWeekId(week.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#0B1A33] text-white'
                      : 'text-[#0B1A33]/75 hover:text-[#0B1A33]'
                  }`}
                >
                  {week.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Week Breakdown */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#0B1A33]/12 overflow-hidden">
            <div className="bg-[#0B1A33] text-white px-6 py-5">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#D4AC53]">
                {activeWeek.label.toUpperCase()} · {activeWeek.daysRange.toUpperCase()}
              </p>
              <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-white">
                {activeWeek.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#E2E8F0]/80">{activeWeek.focus}</p>
            </div>

            <div className="divide-y divide-[#0B1A33]/10">
              {activeWeek.days.map((item) => (
                <div
                  key={item.day}
                  className="px-6 py-4 flex items-start gap-5 odd:bg-white even:bg-[#FAF8F3]"
                >
                  <div className="w-12 shrink-0 text-center pt-0.5">
                    <span className="block text-[10px] font-semibold tracking-[0.12em] text-[#A47926]">
                      DIA
                    </span>
                    <span className="block text-xl font-bold text-[#0B1A33] tabular-nums leading-tight">
                      {item.day}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-[#0B1A33]">{item.title}</h4>
                    <p className="mt-1 text-sm text-[#0B1A33]/75 leading-relaxed">{item.action}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Sample of the Printable 21-Day Tracker (Page 44) */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-[#0B1A33]/12 p-6">
            <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-[#0B1A33]/10">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#A47926]">
                  TABELA IMPRIMÍVEL · PÁG. 44
                </p>
                <h3 className="mt-1 font-editorial text-xl font-semibold text-[#0B1A33]">
                  Acompanhamento diário
                </h3>
              </div>
              <span className="text-xs text-[#0B1A33]/55 shrink-0">Clique para testar</span>
            </div>

            <p className="mt-3 text-xs text-[#0B1A33]/75 leading-relaxed">
              O que é medido é lembrado. Regra do livro: marque cada hábito cumprido e nunca falhe
              duas vezes seguidas.
            </p>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0B1A33] text-white text-[11px]">
                    <th className="py-2.5 px-2.5 font-semibold">Dia</th>
                    {TRACKER_HABITS.map((habit) => (
                      <th key={habit} className="py-2.5 px-2 font-medium text-center leading-tight">
                        {habit}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0B1A33]/10 text-xs">
                  {[1, 2, 3, 4, 5, 6, 7].map((dayNum) => (
                    <tr
                      key={dayNum}
                      className={dayNum === 7 ? 'bg-[#F2ECE0]/85' : 'bg-white'}
                    >
                      <td className="py-2.5 px-2.5 font-semibold text-[#0B1A33] tabular-nums">
                        {dayNum}
                      </td>
                      {TRACKER_HABITS.map((habit, hIdx) => {
                        const checked = !!checkedCells[`${dayNum}-${hIdx}`];
                        return (
                          <td key={habit} className="py-1.5 px-2 text-center">
                            <button
                              type="button"
                              onClick={() => toggleCell(dayNum, hIdx)}
                              aria-label={`Dia ${dayNum} — ${habit}: ${
                                checked ? 'cumprido' : 'não marcado'
                              }`}
                              aria-pressed={checked}
                              className={`inline-flex items-center justify-center w-7 h-7 rounded border transition-colors cursor-pointer ${
                                checked
                                  ? 'bg-[#0B1A33] border-[#0B1A33] text-[#D4AC53]'
                                  : 'bg-[#FAF8F3] border-[#0B1A33]/20 text-transparent hover:border-[#0B1A33]/45'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 pt-4 border-t border-[#0B1A33]/10 flex items-center justify-between text-xs text-[#0B1A33]/70">
              <span>Inclui dias 1 a 21 completos no PDF</span>
              <span className="font-semibold text-[#A47926] tabular-nums">
                {Object.values(checkedCells).filter(Boolean).length} / 28 marcados
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
