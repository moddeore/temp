import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface LightboxModalProps {
  images: string[];
  initialIndex: number;
  title?: string;
  onClose: () => void;
}

export function LightboxModal({ images, initialIndex, title, onClose }: LightboxModalProps) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    setIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && images.length > 1) {
        setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
      }
      if (e.key === 'ArrowRight' && images.length > 1) {
        setIndex((i) => (i + 1) % images.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [images.length, onClose]);

  const prev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setIndex((i) => (i + 1) % images.length);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[70] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <button
          onClick={onClose}
          aria-label="Close gallery"
          className="absolute top-4 right-4 z-50 bg-white/10 hover:bg-white/20 rounded-full p-2.5 transition-colors"
        >
          <X size={24} className="text-white" />
        </button>

        <div
          className="relative w-full max-w-6xl flex-1 flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          {images.length > 1 && (
            <button
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-2 sm:left-4 z-40 bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors backdrop-blur-sm"
            >
              <ChevronLeft size={26} className="text-white" />
            </button>
          )}

          <motion.img
            key={images[index]}
            src={images[index]}
            alt={title ? `${title} - ${index + 1}` : `Image ${index + 1}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="max-w-full max-h-[72vh] object-contain rounded-lg shadow-2xl"
          />

          {images.length > 1 && (
            <button
              onClick={next}
              aria-label="Next image"
              className="absolute right-2 sm:right-4 z-40 bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors backdrop-blur-sm"
            >
              <ChevronRight size={26} className="text-white" />
            </button>
          )}
        </div>

        <div className="w-full max-w-4xl pt-4 pb-2" onClick={(e) => e.stopPropagation()}>
          <p className="text-center text-white/70 text-sm mb-3">
            Image {index + 1} of {images.length}
          </p>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto justify-start sm:justify-center pb-2 px-2">
              {images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setIndex(i)}
                  className={`flex-shrink-0 w-16 h-12 rounded-lg overflow-hidden ring-2 transition-all ${
                    i === index ? 'ring-primary scale-105' : 'ring-white/20 hover:ring-white/40 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
