import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroCharacterScene } from '../three/HeroCharacterScene';
import { MagneticButton } from '../ui/MagneticButton';

interface HeroSectionProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

export function HeroSection({ scrollProgressRef }: HeroSectionProps) {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] bg-[#050505] text-white overflow-hidden pt-16 flex flex-col justify-between"
    >
      {/* Centered Prominent Interactive 3D Character + Particle Field */}
      <div className="absolute inset-0 z-0 pointer-events-auto">
        <HeroCharacterScene scrollProgressRef={scrollProgressRef} />
      </div>

      {/* Top Editorial Frame around the 3D Character */}
      <div className="relative z-10 pointer-events-none max-w-[1600px] w-full mx-auto px-6 lg:px-12 pt-8 lg:pt-12 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <p className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#A3E635]">
            HI, I&apos;M VAMSHIRAJ.
          </p>
          <p className="mt-2 text-xs sm:text-sm font-medium tracking-wide text-[#A1A1AA]">
            Aspiring AI Engineer · Computer Science &amp; Artificial Intelligence
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:block max-w-xs text-right"
        >
          <p className="text-sm text-[#A1A1AA] leading-relaxed">
            Move your cursor to guide the neural particles, or click the character to say hello.
          </p>
        </motion.div>
      </div>

      {/* Spacer keeping center viewport unobstructed for the 3D Character */}
      <div className="relative z-10 pointer-events-none min-h-[34vh] sm:min-h-[38vh] lg:min-h-[42vh]" />

      {/* Monumental Lower Display Typography & CTAs framing the Character */}
      <div className="relative z-10 pointer-events-none max-w-[1600px] w-full mx-auto px-6 lg:px-12 pb-10 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <h1 className="font-display text-[clamp(2.85rem,7.8vw,7.25rem)] font-extrabold leading-[0.92] tracking-tight text-white text-balance">
              <span className="block">AI ENGINEER</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#A3E635]">
                IN THE MAKING.
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 pointer-events-auto bg-[#111111]/95 border border-white/15 rounded-2xl p-6"
          >
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              I&apos;m a Computer Science (Artificial Intelligence) student exploring AI, programming
              and intelligent systems while building practical digital experiences.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <MagneticButton
                onClick={() => scrollTo('#projects')}
                className="px-6 py-3 rounded-full bg-[#A3E635] hover:bg-[#bef264] text-[#050505] text-xs font-bold tracking-wide transition-colors"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton
                onClick={() => scrollTo('#about')}
                className="px-6 py-3 rounded-full border border-white/25 hover:border-white text-white text-xs font-bold tracking-wide transition-colors"
              >
                <span>ABOUT ME</span>
                <ArrowDownRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Studio Contrast Marquee Ribbon */}
      <div className="relative z-10 border-t border-white/10 bg-[#0A0A0A] py-3.5 overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex items-center gap-8 pr-8 text-xs sm:text-sm font-medium tracking-wider text-[#A1A1AA] whitespace-nowrap"
            >
              <span className="text-[#8B5CF6]">Baikadi Vamshiraj</span>
              <span aria-hidden="true">·</span>
              <span>Artificial Intelligence</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#A3E635]">Intelligent Systems</span>
              <span aria-hidden="true">·</span>
              <span>Web Architecture</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#3B82F6]">OpenAPI Prototypes</span>
              <span aria-hidden="true">·</span>
              <span>NIAT B.Tech CSE (AI)</span>
              <span aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
