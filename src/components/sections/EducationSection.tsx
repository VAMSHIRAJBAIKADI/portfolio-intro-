import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative bg-[#050505] text-white py-24 lg:py-32 border-t border-white/10"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-[#0A0A0A] border border-white/10 p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-widest uppercase text-[#8B5CF6]">
              <GraduationCap className="w-4 h-4" />
              <span>05. Academic Foundation</span>
            </div>

            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white text-balance">
              B.Tech Computer Science &amp; Engineering (Artificial Intelligence)
            </h2>

            <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4 text-base sm:text-lg text-[#A1A1AA]">
              <div>
                <span className="block text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                  Institution
                </span>
                <span className="font-display text-2xl font-bold text-white">NIAT</span>
              </div>
              <div className="h-10 w-px bg-white/15 hidden sm:block" aria-hidden="true" />
              <div>
                <span className="block text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                  Expected Graduation
                </span>
                <span className="font-display text-2xl font-bold text-[#3B82F6] tabular-nums">
                  2029
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="relative rounded-3xl bg-[#111111] border border-white/15 text-white px-8 py-8 w-full max-w-xs overflow-hidden">
              <p className="text-xs font-medium uppercase tracking-widest text-[#A3E635]">
                Class of
              </p>
              <p className="mt-2 font-display text-6xl sm:text-7xl font-extrabold tracking-tighter tabular-nums text-white">
                2029
              </p>
              <p className="mt-3 text-xs text-[#A1A1AA]">
                Building core CS &amp; AI foundations at NIAT.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
