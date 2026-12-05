import { motion } from 'motion/react';
import { FloatingObjectsCanvas } from '../three/FloatingObjectsCanvas';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-[#050505] text-white py-24 lg:py-36 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Oversized Contrasting Typography & Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs font-semibold tracking-widest uppercase text-[#8B5CF6]">
                01. About Me
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight text-white text-balance">
                BEYOND THE
                <span className="block text-[#3B82F6]">ALGORITHM.</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 space-y-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-[#A1A1AA]"
            >
              <p className="font-semibold text-white">
                I&apos;m Baikadi Vamshiraj, a B.Tech Computer Science and Engineering (Artificial
                Intelligence) student at NIAT.
              </p>
              <p>
                I&apos;m interested in artificial intelligence, software development and building
                intelligent technology solutions.
              </p>
              <p>
                I enjoy learning new technologies, experimenting with ideas and turning concepts
                into working projects.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-8"
            >
              <div>
                <p className="text-xs font-medium text-[#A1A1AA]">Discipline</p>
                <p className="mt-1.5 font-display text-lg font-bold text-white">
                  CSE (Artificial Intelligence)
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#A1A1AA]">Institution</p>
                <p className="mt-1.5 font-display text-lg font-bold text-[#A3E635]">NIAT</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#A1A1AA]">Focus</p>
                <p className="mt-1.5 font-display text-lg font-bold text-white">
                  AI &amp; Web Systems
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Colorful 3D Floating Objects Interactive Canvas on Pure Black Stage */}
          <div className="lg:col-span-5 relative min-h-[400px] lg:min-h-[560px] rounded-3xl bg-[#0A0A0A] border border-white/10 overflow-hidden">
            <FloatingObjectsCanvas />
            <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs font-medium text-[#A1A1AA] pointer-events-none">
              <span>Interactive 3D Artifacts</span>
              <span className="font-mono-code text-white/75">Move cursor to orbit</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
