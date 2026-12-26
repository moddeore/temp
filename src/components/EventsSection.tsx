import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronDown, ChevronUp, ExternalLink, MapPin, Trophy, Users } from 'lucide-react';
import { EVENTS, type EventItem } from '../data/portfolio';
import { LightboxModal } from './LightboxModal';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './TiltCard';

export function EventsSection() {
  const [selected, setSelected] = useState<EventItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section
      id="events"
      className="section-padding bg-gradient-to-b from-background to-background/90 relative overflow-hidden"
    >
      <div className="section-container relative z-10">
        <SectionHeading title="Events & Speaking" subtitle="Sharing Knowledge & Community" />

        {selected ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <button
              onClick={() => setSelected(null)}
              className="mb-4 inline-flex items-center text-primary hover:underline text-sm"
            >
              <ChevronUp size={16} className="mr-1" />
              Back to events
            </button>

            <TiltCard glowOnHover={false}>
              {selected.image ? (
                <div
                  className="relative aspect-video mb-6 overflow-hidden rounded-lg bg-gray-900 cursor-pointer"
                  onClick={() => setLightboxIndex(0)}
                >
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className="w-full h-full object-contain"
                  />
                </div>
              ) : (
                <div className="relative aspect-video mb-6 overflow-hidden rounded-lg bg-gradient-to-br from-slate-900 via-indigo-950/60 to-slate-900 flex flex-col items-center justify-center text-center px-6">
                  <div className="p-4 rounded-2xl bg-primary/10 border border-primary/30 mb-3">
                    <Trophy size={36} className="text-primary" />
                  </div>
                  <p className="text-sm font-semibold text-white">{selected.eventType.replace('_', ' ')}</p>
                  <p className="text-xs text-gray-400 mt-1">{selected.date}</p>
                </div>
              )}

              <span className="inline-flex items-center glass-morphism px-3 py-1 rounded-full text-xs font-medium text-primary border border-primary/25 mb-3">
                <Users size={13} className="mr-1.5" />
                {selected.eventType.replace('_', ' ')}
              </span>

              <h3 className="text-2xl font-bold text-white mb-4">{selected.title}</h3>

              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-300 mb-6">
                <span className="flex items-center">
                  <Calendar size={15} className="mr-2 text-primary" />
                  {selected.date}
                </span>
                <span className="flex items-center">
                  <MapPin size={15} className="mr-2 text-primary" />
                  {selected.location}
                </span>
                <span className="flex items-center">
                  <Users size={15} className="mr-2 text-primary" />
                  {selected.audience}
                </span>
              </div>

              <div className="space-y-4 text-gray-300 text-sm sm:text-[15px] leading-relaxed">
                {selected.fullDescription.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {selected.images.length > 0 && (
                <div className="mt-8">
                  <h4 className="text-base font-semibold text-white mb-4">Event Gallery</h4>
                  <div
                    className={`grid gap-3 ${
                      selected.galleryAspect === 'portrait' && selected.images.length <= 3
                        ? 'grid-cols-2 sm:grid-cols-3 max-w-xl'
                        : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5'
                    }`}
                  >
                    {selected.images.map((img, i) => (
                      <button
                        key={img}
                        onClick={() => setLightboxIndex(i)}
                        className={`relative rounded-lg overflow-hidden bg-gray-900 border border-white/10 hover:border-primary/50 transition-colors group ${
                          selected.galleryAspect === 'portrait' ? 'aspect-[9/16]' : 'aspect-square'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${selected.title} - ${i + 1}`}
                          className={`w-full h-full group-hover:scale-105 transition-transform duration-300 ${
                            selected.galleryAspect === 'portrait' ? 'object-contain' : 'object-cover'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selected.link && (
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary text-sm hover:underline mt-6"
                >
                  View on LinkedIn <ExternalLink size={14} className="ml-1.5" />
                </a>
              )}
            </TiltCard>
          </motion.div>
        ) : (
          <div
            className={`grid grid-cols-1 gap-8 max-w-5xl mx-auto ${
              EVENTS.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {EVENTS.map((ev, idx) => (
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={EVENTS.length === 1 ? 'md:col-span-2 lg:col-span-3 max-w-xl mx-auto w-full' : ''}
              >
                <TiltCard
                  className="cursor-pointer hover:border-primary/40 h-full"
                  onClick={() => setSelected(ev)}
                >
                  <div className="flex flex-col h-full">
                    <div className="relative aspect-video mb-4 overflow-hidden rounded-lg bg-gradient-to-br from-slate-900 via-indigo-950/60 to-slate-900 flex items-center justify-center shrink-0">
                      {ev.image ? (
                        <img
                          src={ev.image}
                          alt={ev.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">
                          <div className="p-3.5 rounded-2xl bg-primary/10 border border-primary/30 mb-2.5">
                            <Trophy size={30} className="text-primary" />
                          </div>
                          <p className="text-xs font-medium text-gray-300">Chess Tournament &amp; Speaking</p>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                      <span className="absolute bottom-3 left-3 z-20 glass-morphism px-3 py-1 rounded-full text-xs font-medium flex items-center text-white capitalize">
                        <Users size={13} className="mr-1.5 text-primary" />
                        {ev.eventType.replace('_', ' ')}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-white mb-2 line-clamp-2">{ev.title}</h3>
                    <p className="text-gray-300 text-sm mb-4 leading-relaxed line-clamp-3 flex-grow">{ev.description}</p>

                    <div className="space-y-2 text-sm text-gray-300 mb-4">
                      <div className="flex items-center">
                        <Calendar size={15} className="mr-2 text-primary shrink-0" />
                        <span>{ev.date}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin size={15} className="mr-2 text-primary shrink-0" />
                        <span>{ev.location}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/5 mt-auto">
                      <span className="inline-flex items-center text-primary text-sm hover:underline">
                        {ev.images.length > 0
                          ? `View Details & Gallery (${ev.images.length} photos)`
                          : 'View Details'}
                        <ChevronDown size={14} className="ml-1" />
                      </span>
                      {ev.link && (
                        <a
                          href={ev.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center text-xs font-medium text-primary hover:underline"
                        >
                          LinkedIn <ExternalLink size={12} className="ml-1" />
                        </a>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        )}
      </div>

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
