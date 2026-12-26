import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, Sparkles, Trophy, Users, X } from 'lucide-react';
import { HACKATHONS, type HackathonItem } from '../data/portfolio';
import { LightboxModal } from './LightboxModal';
import { SectionHeading } from './SectionHeading';

export function HackathonsSection() {
  const [selected, setSelected] = useState<HackathonItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section
      id="hackathons"
      className="section-padding bg-gradient-to-b from-background to-background/95 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionHeading title="Hackathons & Competitions" subtitle="Problem Solving in Action" />

        <div
          className={`grid grid-cols-1 gap-8 mx-auto ${
            HACKATHONS.length === 1 ? 'max-w-xl' : 'md:grid-cols-2 max-w-5xl'
          }`}
        >
          {HACKATHONS.map((hack, idx) => (
            <motion.article
              key={hack.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              whileHover={{ y: -7 }}
              onClick={() => setSelected(hack)}
              className="glass-morphism rounded-xl overflow-hidden cursor-pointer border border-white/10 hover:border-primary/40 transition-colors flex flex-col"
            >
              <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950/60 to-slate-900 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent z-10" />
                {hack.image ? (
                  <img
                    src={hack.image}
                    alt={hack.title}
                    className="w-full h-full object-contain p-1"
                  />
                ) : (
                  <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">
                    <div className="p-4 rounded-2xl bg-primary/10 border border-primary/30 mb-3">
                      <Trophy size={34} className="text-primary" />
                    </div>
                    <p className="text-sm font-semibold text-white">{hack.achievement}</p>
                    <p className="text-xs text-gray-400 mt-1">{hack.team}</p>
                  </div>
                )}
                <span className="absolute top-3 right-3 z-20 glass-morphism px-3 py-1 rounded-full text-xs font-medium border border-primary/30 flex items-center text-white">
                  <Award size={13} className="mr-1.5 text-primary" />
                  {hack.achievement}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-white mb-2">{hack.title}</h3>
                <p className="text-gray-300 text-sm mb-5 leading-relaxed flex-grow">
                  {hack.description}
                </p>
                <div className="space-y-2 text-sm text-gray-300">
                  <div className="flex items-center">
                    <Calendar size={15} className="mr-2.5 text-primary" />
                    <span>{hack.date}</span>
                  </div>
                  <div className="flex items-center">
                    <Users size={15} className="mr-2.5 text-primary" />
                    <span>{hack.team}</span>
                  </div>
                </div>
                {hack.link && (
                  <div className="mt-4 pt-3 border-t border-white/5">
                    <a
                      href={hack.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center text-xs font-medium text-primary hover:underline"
                    >
                      View on LinkedIn <ExternalLink size={12} className="ml-1.5" />
                    </a>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setSelected(null);
              setLightboxIndex(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-950/95 border border-white/15 max-w-3xl w-full rounded-2xl overflow-y-auto max-h-[90vh] p-6 sm:p-8 relative shadow-2xl"
            >
              <button
                onClick={() => {
                  setSelected(null);
                  setLightboxIndex(null);
                }}
                aria-label="Close modal"
                className="absolute top-4 right-4 glass-morphism w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <X size={18} className="text-white" />
              </button>

              <div className="pr-10">
                <span className="inline-flex items-center glass-morphism px-3 py-1 rounded-full text-xs font-medium border border-primary/30 text-primary mb-3">
                  <Award size={14} className="mr-1.5" />
                  {selected.achievement}
                </span>
                <h3 className="text-2xl font-bold text-white">{selected.title}</h3>
                <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-300">
                  <span className="flex items-center">
                    <Calendar size={15} className="mr-1.5 text-primary" />
                    {selected.date}
                  </span>
                  <span className="flex items-center">
                    <Users size={15} className="mr-1.5 text-primary" />
                    {selected.team}
                  </span>
                </div>
              </div>

              {selected.images.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-sm font-semibold mb-3 flex items-center text-primary">
                    <Sparkles size={16} className="mr-2" />
                    Gallery — Click to Expand
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selected.images.map((img, i) => (
                      <button
                        key={img}
                        onClick={() => setLightboxIndex(i)}
                        className="relative aspect-video rounded-lg overflow-hidden bg-gray-900 border border-white/10 group"
                      >
                        <img
                          src={img}
                          alt={`${selected.title} - ${i + 1}`}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 space-y-4 text-gray-300 leading-relaxed text-sm sm:text-[15px]">
                {selected.fullDescription.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {selected.link && (
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary text-sm hover:underline mt-5"
                >
                  View Post <ExternalLink size={14} className="ml-1.5" />
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {selected && lightboxIndex !== null && (
        <LightboxModal
          images={selected.images}
          initialIndex={lightboxIndex}
          title={selected.title}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </section>
  );
}
