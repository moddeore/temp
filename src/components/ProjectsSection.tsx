import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronRight, ChevronUp, ExternalLink, Github, Sparkles, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { LightboxModal } from './LightboxModal';
import { SectionHeading } from './SectionHeading';

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleProjects = showAll ? PROJECTS : PROJECTS.slice(0, 6);

  return (
    <section
      id="projects"
      className="section-padding bg-gradient-to-b from-background to-background/95 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionHeading title="My Projects" subtitle="Recent Work" />

        <div className="flex items-center mb-8">
          <h3 className="text-xl font-medium text-gradient-primary flex items-center">
            <Sparkles className="w-5 h-5 mr-2 text-blue-400" />
            Featured Projects
          </h3>
          <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent flex-grow ml-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
              whileHover={{ y: -8 }}
              onClick={() => setSelected(project)}
              className="glass-morphism rounded-xl overflow-hidden group cursor-pointer flex flex-col border border-white/10 hover:border-primary/40 transition-colors"
            >
              <div className="relative h-48 overflow-hidden bg-gray-900">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2">
                  {project.status ? (
                    <span className="inline-flex items-center gap-1.5 bg-amber-500/15 border border-amber-400/40 backdrop-blur-sm px-2.5 py-1 rounded-full text-[11px] font-medium text-amber-300">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-400" />
                      </span>
                      {project.status}
                    </span>
                  ) : (
                    <span />
                  )}
                  <span className="bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded text-xs border border-white/10 text-gray-200 font-mono">
                    {project.date}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h4>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed flex-grow">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="glass-morphism px-2.5 py-1 rounded-full text-xs text-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="glass-morphism px-2.5 py-1 rounded-full text-xs text-primary">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <span className="inline-flex items-center text-primary text-sm font-medium group-hover:underline">
                    View Details
                    <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="flex items-center gap-3">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs text-gray-300 hover:text-primary transition-colors"
                      >
                        <Github size={13} /> Code
                      </a>
                    )}
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs text-gray-300 hover:text-primary transition-colors"
                      >
                        {project.links.liveLabel || 'Live'} <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {PROJECTS.length > 6 && (
          <div className="flex justify-center mt-12">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowAll((s) => !s)}
              className="inline-flex items-center glass-morphism px-6 py-3 rounded-lg border border-primary/30 hover:bg-primary/10 transition-colors text-white font-medium"
            >
              {showAll ? (
                <>
                  <ChevronUp size={18} className="mr-2" />
                  Show Less Projects
                </>
              ) : (
                <>
                  <ChevronDown size={18} className="mr-2" />
                  Show More Projects ({PROJECTS.length - 6})
                </>
              )}
            </motion.button>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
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
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-950/95 border border-white/15 max-w-3xl w-full rounded-2xl overflow-y-auto max-h-[90vh] shadow-2xl"
            >
              <div className="relative h-60 sm:h-72 bg-gray-900">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-black/40 to-transparent z-10" />
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="w-full h-full object-cover object-top"
                />
                <button
                  onClick={() => {
                    setSelected(null);
                    setLightboxIndex(null);
                  }}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 z-20 glass-morphism w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <X size={18} className="text-white" />
                </button>
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl font-bold text-white">{selected.title}</h3>
                    {selected.status && (
                      <span className="inline-flex items-center gap-1.5 bg-amber-500/15 border border-amber-400/40 px-2.5 py-1 rounded-full text-xs font-medium text-amber-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                        {selected.status}
                      </span>
                    )}
                  </div>
                  <p className="text-primary font-mono text-sm mt-1">{selected.date}</p>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <p className="text-gray-200 leading-relaxed text-sm sm:text-[15px]">
                  {selected.fullDescription}
                </p>

                {selected.images.length > 0 && (
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-gray-400 mb-3">
                      Project Gallery — Click to Expand
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {selected.images.map((img, i) => (
                        <button
                          key={img}
                          onClick={() => setLightboxIndex(i)}
                          className="relative h-28 rounded-lg overflow-hidden group cursor-pointer border border-white/10"
                        >
                          <img
                            src={img}
                            alt={`${selected.title} screenshot ${i + 1}`}
                            className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-medium">
                            View #{i + 1}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="text-xs uppercase tracking-wider text-gray-400 mb-2.5">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="glass-morphism px-3 py-1 rounded-full text-xs text-gray-200 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {(selected.links.github || selected.links.live) && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {selected.links.github && (
                      <a
                        href={selected.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-morphism px-5 py-2.5 rounded-lg inline-flex items-center text-sm hover:bg-white/10 transition-colors text-white"
                      >
                        <Github size={16} className="mr-2" />
                        View Code
                      </a>
                    )}
                    {selected.links.live && (
                      <a
                        href={selected.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-morphism px-5 py-2.5 rounded-lg inline-flex items-center text-sm border border-primary/40 hover:bg-primary/15 transition-colors text-white"
                      >
                        <ExternalLink size={16} className="mr-2 text-primary" />
                        {selected.links.liveLabel ? `Live ${selected.links.liveLabel}` : 'Live Demo'}
                      </a>
                    )}
                  </div>
                )}
              </div>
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
