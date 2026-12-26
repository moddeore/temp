import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  Cloud,
  Code2,
  Compass,
  Database,
  LineChart,
  Server,
  Sparkles,
  Star,
} from 'lucide-react';
import { SKILL_DOMAINS, SKILLS, type SkillDomain, type SkillItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const DOMAIN_ICONS: Record<string, typeof Brain> = {
  'ai-ml': Brain,
  languages: Code2,
  'backend-fullstack': Server,
  data: LineChart,
  databases: Database,
  'cloud-concepts': Cloud,
  exploring: Compass,
};

function getStrokeColor(level: number) {
  if (level >= 90) return '#2dd4bf';
  if (level >= 80) return '#3dc8ff';
  if (level >= 70) return '#a78bfa';
  return '#fbbf24';
}

function SkillGauge({
  skill,
  domain,
  isHovered,
  onHover,
  onLeave,
}: {
  skill: SkillItem;
  domain: SkillDomain;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const Icon = DOMAIN_ICONS[domain.id] || Sparkles;
  const r = 44;
  const circumference = 2 * Math.PI * r;
  const dash = (circumference * skill.level) / 100;

  return (
    <motion.div
      className="flex flex-col items-center cursor-default"
      whileHover={{ y: -4, scale: 1.04 }}
      onHoverStart={onHover}
      onHoverEnd={onLeave}
    >
      <div className="relative w-20 h-20">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="7"
          />
          <motion.circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke={getStrokeColor(skill.level)}
            strokeWidth="7"
            strokeLinecap="round"
            initial={{ strokeDasharray: `0 ${circumference}` }}
            whileInView={{ strokeDasharray: `${dash} ${circumference}` }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            style={{ opacity: isHovered ? 1 : 0.8 }}
          />
        </svg>
        <div
          className={`absolute inset-2.5 rounded-full flex items-center justify-center bg-gray-900 border transition-all ${
            isHovered ? 'border-white/30 shadow-lg' : 'border-white/10'
          }`}
        >
          <div className={`p-2 rounded-full bg-gradient-to-br ${domain.color} text-white`}>
            <Icon size={18} />
          </div>
        </div>
        <div
          className={`absolute -top-1 -right-1 bg-gradient-to-r ${domain.color} text-white text-[11px] font-bold rounded-full w-7 h-7 flex items-center justify-center shadow-lg border border-white/20`}
        >
          {skill.level}
        </div>
      </div>

      <h4
        className={`mt-2.5 text-center font-medium text-xs sm:text-sm leading-tight transition-colors ${
          isHovered ? 'text-white' : 'text-gray-300'
        }`}
      >
        {skill.name}
      </h4>
      <div className="mt-1.5 flex justify-center gap-1">
        {[1, 2, 3, 4, 5].map((dot) => (
          <span
            key={dot}
            className={`h-1 w-1 rounded-full ${
              dot <= Math.ceil(skill.level / 20)
                ? `bg-gradient-to-r ${domain.color}`
                : 'bg-white/15'
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionHeading title="My Skills" subtitle="Technical Stack" />
        <p className="text-gray-400 max-w-2xl mx-auto text-center -mt-6 mb-12 text-sm sm:text-base">
          Explore my technical expertise across AI/ML, Backend APIs, Full-Stack Web Development, Data Processing, and Cloud/DevOps.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {SKILL_DOMAINS.map((domain, idx) => {
            const Icon = DOMAIN_ICONS[domain.id] || Sparkles;
            const domainSkills = SKILLS.filter((s) => s.category === domain.id);
            const avg = domainSkills.length
              ? Math.round(domainSkills.reduce((acc, s) => acc + s.level, 0) / domainSkills.length)
              : 0;

            return (
              <motion.div
                key={domain.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className={`p-px rounded-2xl bg-gradient-to-br ${domain.color} shadow-xl h-full ${
                  idx === SKILL_DOMAINS.length - 1 && SKILL_DOMAINS.length % 2 === 1
                    ? 'md:col-span-2 md:max-w-2xl md:mx-auto md:w-full'
                    : ''
                }`}
              >
                <div className="bg-gray-950/95 rounded-2xl h-full overflow-hidden">
                  <div className="p-6 relative overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${domain.color} opacity-10`} />
                    <div className="flex items-center relative z-10">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${domain.color} mr-4 shadow-lg`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-grow">
                        <h3
                          className={`text-lg sm:text-xl font-bold bg-gradient-to-r ${domain.lightColor} bg-clip-text text-transparent flex flex-wrap items-center gap-2`}
                        >
                          {domain.name}
                          <span className="inline-flex items-center bg-white/10 px-2 py-0.5 rounded-full text-xs font-medium text-white">
                            <Star className="w-3 h-3 mr-1 text-yellow-400" fill="currentColor" />
                            {avg}%
                          </span>
                        </h3>
                        <p className="text-xs text-gray-400 mt-1">{domain.description}</p>
                      </div>
                    </div>
                    <div className="mt-4 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                      {domainSkills.map((skill) => (
                        <SkillGauge
                          key={skill.name}
                          skill={skill}
                          domain={domain}
                          isHovered={hovered === skill.name}
                          onHover={() => setHovered(skill.name)}
                          onLeave={() => setHovered(null)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
