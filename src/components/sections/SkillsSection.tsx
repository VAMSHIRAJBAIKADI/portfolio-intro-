import { motion } from 'motion/react';
import { useState } from 'react';
import { Braces, Compass, GitBranch, Globe, Layers, Terminal } from 'lucide-react';

interface SkillCategory {
  title: string;
  accent: string;
  bgTint: string;
  icon: React.ReactNode;
  items: string[];
  description: string;
}

const DEMONSTRATED_SKILLS: SkillCategory[] = [
  {
    title: 'Programming',
    accent: '#8B5CF6',
    bgTint: 'rgba(139, 92, 246, 0.14)',
    icon: <Terminal className="w-6 h-6 text-[#8B5CF6]" />,
    items: ['Python', 'JavaScript (Basic)'],
    description: 'Core scripting, problem-solving logic, and foundational web programming.',
  },
  {
    title: 'Web Development',
    accent: '#3B82F6',
    bgTint: 'rgba(59, 130, 246, 0.14)',
    icon: <Globe className="w-6 h-6 text-[#3B82F6]" />,
    items: ['HTML5', 'CSS3', 'Next.js', 'Responsive Web Design'],
    description: 'Structuring accessible, responsive multi-device web applications.',
  },
  {
    title: 'Data & API',
    accent: '#A3E635',
    bgTint: 'rgba(163, 230, 53, 0.14)',
    icon: <Braces className="w-6 h-6 text-[#A3E635]" />,
    items: ['JSON', 'OpenAPI'],
    description: 'Working with structured data payloads and machine-readable API schemas.',
  },
  {
    title: 'Development Tools',
    accent: '#F97316',
    bgTint: 'rgba(249, 115, 22, 0.14)',
    icon: <GitBranch className="w-6 h-6 text-[#F97316]" />,
    items: ['Git', 'GitHub', 'Vercel', 'ChatGPT', 'GitHub Copilot'],
    description: 'Version control, cloud deployment, and AI-assisted development workflows.',
  },
];

const LEARNING_INTERESTS = [
  { name: 'Machine Learning', color: '#8B5CF6', shape: 'octa' },
  { name: 'Deep Learning', color: '#3B82F6', shape: 'torus' },
  { name: 'Neural Networks', color: '#A3E635', shape: 'cube' },
  { name: 'Natural Language Processing', color: '#F97316', shape: 'prism' },
  { name: 'Large Language Models', color: '#C084FC', shape: 'octa' },
  { name: 'Computer Vision', color: '#38BDF8', shape: 'torus' },
  { name: 'AI Agents', color: '#A3E635', shape: 'cube' },
] as const;

function SculpturalGlyph({ color, shape }: { color: string; shape: string }) {
  if (shape === 'octa') {
    return (
      <svg viewBox="0 0 48 48" className="w-10 h-10 shrink-0" aria-hidden="true">
        <polygon points="24,4 42,24 24,44 6,24" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="2" />
        <polygon points="24,4 42,24 24,28" fill={color} fillOpacity="0.55" />
        <line x1="6" y1="24" x2="42" y2="24" stroke={color} strokeWidth="1.5" />
      </svg>
    );
  }
  if (shape === 'torus') {
    return (
      <svg viewBox="0 0 48 48" className="w-10 h-10 shrink-0" aria-hidden="true">
        <circle cx="24" cy="24" r="16" fill="none" stroke={color} strokeWidth="7" strokeOpacity="0.3" />
        <circle cx="24" cy="24" r="16" fill="none" stroke={color} strokeWidth="2.5" />
        <circle cx="24" cy="24" r="6" fill={color} />
      </svg>
    );
  }
  if (shape === 'prism') {
    return (
      <svg viewBox="0 0 48 48" className="w-10 h-10 shrink-0" aria-hidden="true">
        <polygon points="24,6 42,38 6,38" fill={color} fillOpacity="0.24" stroke={color} strokeWidth="2" />
        <polygon points="24,6 42,38 24,30" fill={color} fillOpacity="0.55" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className="w-10 h-10 shrink-0" aria-hidden="true">
      <polygon points="24,6 40,15 40,33 24,42 8,33 8,15" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="2" />
      <polyline points="8,15 24,24 40,15" fill="none" stroke={color} strokeWidth="1.5" />
      <line x1="24" y1="24" x2="24" y2="42" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

function InteractiveSkillCard({ category, index }: { category: SkillCategory; index: number }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 9, ry: x * 9 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className="rounded-3xl bg-[#111111] border border-white/10 p-7 sm:p-8 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center border border-white/10"
            style={{ backgroundColor: category.bgTint }}
          >
            {category.icon}
          </div>
          <span className="font-mono-code text-xs text-[#A1A1AA]">0{index + 1}</span>
        </div>

        <h3 className="mt-6 font-display text-2xl font-bold text-white tracking-tight">
          {category.title}
        </h3>
        <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">{category.description}</p>
      </div>

      <ul className="mt-7 pt-5 border-t border-white/10 space-y-2.5">
        {category.items.map((item) => (
          <li key={item} className="flex items-center justify-between text-base font-medium text-white">
            <span>{item}</span>
            <span
              className="w-2.5 h-2.5 rounded-sm rotate-45 shrink-0"
              style={{ backgroundColor: category.accent }}
              aria-hidden="true"
            />
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative bg-[#0A0A0A] text-white py-24 lg:py-36 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#A3E635]">
              02. AI Engineering Skills
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight text-white text-balance">
              MY TECH
              <span className="block text-[#8B5CF6]">STACK.</span>
            </h2>
          </div>
          <p className="max-w-md text-base text-[#A1A1AA] leading-relaxed">
            Demonstrated hands-on tools and foundations I actively build with today, kept clearly
            separate from the AI fields I am currently studying.
          </p>
        </motion.div>

        {/* Core Skills Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {DEMONSTRATED_SKILLS.map((cat, idx) => (
            <InteractiveSkillCard key={cat.title} category={cat} index={idx} />
          ))}
        </div>

        {/* Distinct Subsection: Current Learning Interests */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 pt-16 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-widest uppercase text-[#F97316]">
                <Compass className="w-4 h-4" />
                <span>Exploration Roadmap · Active Study</span>
              </div>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                CURRENT LEARNING INTERESTS
              </h3>
            </div>
            <p className="max-w-md text-sm text-[#A1A1AA] leading-relaxed">
              Domains I am actively studying and experimenting with as a CSE (AI) student—distinct
              from production mastery.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LEARNING_INTERESTS.map((topic, idx) => (
              <motion.div
                key={topic.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl bg-[#111111] border border-white/10 hover:border-white/25 p-5 flex items-center gap-4 transition-colors duration-150"
              >
                <div className="transition-transform duration-200 group-hover:rotate-12 group-hover:scale-105">
                  <SculpturalGlyph color={topic.color} shape={topic.shape} />
                </div>
                <div>
                  <p className="font-display text-base font-bold text-white leading-snug">
                    {topic.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A1A1AA]">Exploring</p>
                </div>
              </motion.div>
            ))}

            <div className="rounded-2xl bg-[#111111] border border-[#8B5CF6]/35 p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/20 flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5 text-[#A3E635]" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-white leading-snug">
                  Continuous Discovery
                </p>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">Theory + Hands-On Prototypes</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
