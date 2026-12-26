import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Sparkles, TrendingUp } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative isolate overflow-hidden bg-gradient-to-b from-background via-background/95 to-background section-padding"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-24 h-80 w-80 rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-violet-500/10 blur-[110px]" />
      </div>

      <div className="section-container">
        <SectionHeading title="Experience" subtitle="My Professional Journey" />

        <p className="mx-auto mb-12 -mt-6 max-w-2xl text-center text-sm leading-7 text-muted-foreground sm:text-base">
          Building reliable backend systems, REST APIs, and data-driven software through hands-on engineering experience.
        </p>

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute bottom-8 left-5 top-8 w-px overflow-hidden bg-border/50 sm:left-7">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              style={{ transformOrigin: 'top' }}
              className="h-full w-full bg-gradient-to-b from-primary via-violet-500 to-primary/20"
            />
          </div>

          <div className="space-y-10">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: 32, y: 16 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.15 }}
                className="relative pl-12 sm:pl-16"
              >
                <div className="absolute left-0 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-background shadow-[0_0_20px_rgba(61,200,255,0.2)] sm:left-2 sm:h-12 sm:w-12">
                  <Briefcase size={19} className="text-primary" />
                </div>

                <motion.article
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25 }}
                  className="group relative rounded-2xl p-px"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/50 via-violet-500/15 to-primary/20 opacity-50 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-card/90 p-5 sm:p-7 shadow-xl backdrop-blur-xl">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-primary">
                        <Sparkles size={13} />
                        {exp.category}
                      </span>
                      {exp.current && (
                        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400">
                          <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                          </span>
                          Most Recent
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl group-hover:text-primary transition-colors">
                          {exp.role}
                        </h3>
                        <p className="mt-1.5 text-base font-semibold text-primary/90 sm:text-lg">
                          {exp.company}
                        </p>
                      </div>
                      <div className="hidden sm:block rounded-xl border border-white/10 bg-background/70 p-3 text-gray-400 group-hover:text-primary transition-colors">
                        <TrendingUp size={20} />
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-2">
                        <Calendar size={15} className="text-primary" />
                        {exp.duration}
                      </span>
                      <span className="flex items-center gap-2">
                        <MapPin size={15} className="text-primary" />
                        {exp.location}
                      </span>
                    </div>

                    <div className="my-5 h-px w-full bg-gradient-to-r from-primary/50 via-violet-500/30 to-transparent" />

                    <ul className="space-y-3">
                      {exp.description.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-6 text-gray-300 sm:text-[15px]"
                        >
                          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_8px_rgba(61,200,255,0.7)]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6">
                      <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-400">
                        Technologies
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/10 bg-background/70 px-3 py-1.5 text-xs font-medium text-gray-200 hover:border-primary/40 hover:text-primary transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
