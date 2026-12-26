import { motion } from 'framer-motion';
import { Award, BadgeCheck, ExternalLink, Megaphone, Sparkles, TrendingUp, Users } from 'lucide-react';
import { AFFILIATIONS, CERTIFICATIONS } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const ICONS = [Megaphone, Users];

export function AffiliationsSection() {
  return (
    <section
      id="affiliations"
      className="relative isolate overflow-hidden bg-gradient-to-b from-background via-background/95 to-background section-padding"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-violet-500/10 blur-[100px]" />
      </div>

      <div className="section-container">
        <SectionHeading title="Affiliations" subtitle="Leadership, Community & Collaboration" />

        <p className="mx-auto mb-12 -mt-6 max-w-2xl text-center text-sm leading-7 text-muted-foreground sm:text-base">
          My involvement in campus communities and team leadership, driving engagement, marketing, and collaborative problem solving.
        </p>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          {AFFILIATIONS.map((aff, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.article
                key={aff.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl p-px"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/60 via-violet-500/15 to-primary/20 opacity-50 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-card/90 p-6 sm:p-7 shadow-xl backdrop-blur-xl">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                      <Icon size={24} />
                    </div>
                    <span className="select-none text-4xl font-bold tracking-tight text-white/[0.08] group-hover:text-primary/25 transition-colors">
                      {aff.number}
                    </span>
                  </div>

                  <div className="mt-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      <Sparkles size={12} />
                      {aff.category}
                    </span>
                    <h3 className="mt-4 text-xl font-bold text-white group-hover:text-primary transition-colors">
                      {aff.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-primary/90">{aff.role}</p>
                    <div className="my-4 h-px w-full bg-gradient-to-r from-primary/40 via-border/70 to-transparent" />
                    <p className="text-sm leading-7 text-gray-300">{aff.description}</p>
                    <div className="mt-5 flex items-center gap-2 text-xs font-medium text-gray-400 group-hover:text-primary transition-colors">
                      <span>Campus involvement</span>
                      <TrendingUp size={13} />
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Certifications Strip */}
        <div className="mx-auto max-w-5xl mt-16">
          <div className="flex items-center mb-6">
            <h3 className="text-xl font-semibold text-white flex items-center gap-2">
              <Award size={20} className="text-primary" />
              Certifications
            </h3>
            <div className="h-px bg-gradient-to-r from-primary/40 to-transparent flex-grow ml-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.a
                key={cert.title}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-morphism rounded-xl p-5 border border-white/10 hover:border-primary/40 transition-colors flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <BadgeCheck size={18} />
                    </div>
                    <ExternalLink size={15} className="text-gray-400 group-hover:text-primary transition-colors" />
                  </div>
                  <h4 className="font-semibold text-white group-hover:text-primary transition-colors text-sm sm:text-base">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-primary/90 font-medium mt-1">{cert.issuer}</p>
                  <p className="text-xs text-gray-400 leading-relaxed mt-2.5">{cert.description}</p>
                </div>
                <span className="mt-4 inline-flex items-center text-xs font-medium text-primary">
                  View Certificate
                  <ExternalLink size={12} className="ml-1.5" />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
