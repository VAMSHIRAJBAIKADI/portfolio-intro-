import { motion } from 'motion/react';
import { useState } from 'react';
import { FutureNetwork3D } from '../three/FutureNetwork3D';

interface DomainItem {
  title: string;
  accent: string;
  note: string;
}

const EXPLORATION_DOMAINS: DomainItem[] = [
  {
    title: 'Artificial Intelligence',
    accent: '#8B5CF6',
    note: 'Understanding foundational reasoning, search, and how intelligent software augments human workflows.',
  },
  {
    title: 'Machine Learning',
    accent: '#3B82F6',
    note: 'Studying statistical patterns, supervised modeling, and data-driven generalization.',
  },
  {
    title: 'Deep Learning',
    accent: '#A3E635',
    note: 'Exploring multi-layered neural architectures and representation learning fundamentals.',
  },
  {
    title: 'Intelligent Agents',
    accent: '#F97316',
    note: 'Investigating tool-using autonomous workflows, structured planning, and specification validation.',
  },
  {
    title: 'Computer Vision',
    accent: '#38BDF8',
    note: 'Learning how models interpret visual structure, spatial geometry, and real-world scenes.',
  },
  {
    title: 'LLM Applications',
    accent: '#C084FC',
    note: 'Building practical interfaces around language models, structured schemas, and OpenAPI tooling.',
  },
];

export function ExploringSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = EXPLORATION_DOMAINS[activeIndex];

  return (
    <section
      id="exploring"
      className="relative bg-[#0A0A0A] text-white py-24 lg:py-36 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#F97316]">
            04. What I&apos;m Exploring
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight text-white text-balance">
            THE FUTURE I WANT
            <span className="block text-[#A3E635]">TO BUILD.</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Interactive Domain Selector List */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              {EXPLORATION_DOMAINS.map((domain, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={domain.title}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`w-full text-left rounded-2xl px-6 py-5 border transition-all duration-200 flex items-center justify-between gap-4 ${
                      isActive
                        ? 'bg-[#111111] border-white/30'
                        : 'bg-[#050505] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="w-3 h-3 rounded-full shrink-0 transition-transform duration-200"
                        style={{
                          backgroundColor: domain.accent,
                          transform: isActive ? 'scale(1.35)' : 'scale(1)',
                        }}
                        aria-hidden="true"
                      />
                      <span className="font-display text-xl sm:text-2xl font-bold text-white">
                        {domain.title}
                      </span>
                    </div>
                    <span className="font-mono-code text-xs text-[#A1A1AA]">0{idx + 1}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl bg-[#111111] border border-white/10 p-6">
              <p
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: current.accent }}
              >
                Active Exploration Focus · {current.title}
              </p>
              <p className="mt-2 text-base text-[#A1A1AA] leading-relaxed">{current.note}</p>
            </div>
          </div>

          {/* Interconnected 3D Node Network */}
          <div className="lg:col-span-6 relative min-h-[400px] lg:min-h-[540px] rounded-3xl bg-[#0A0A0A] border border-white/10 overflow-hidden">
            <FutureNetwork3D activeIndex={activeIndex} />
            <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs text-[#A1A1AA] pointer-events-none">
              <span>Interconnected 3D Exploration Graph</span>
              <span className="font-mono-code text-white/75">Select a domain to focus</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
