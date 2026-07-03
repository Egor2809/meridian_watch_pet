import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function ProductGallery({ images, alt }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row">
      <div className="flex gap-3 sm:flex-col">
        {images.map((src, index) => (
          <button
            key={src}
            onClick={() => setActive(index)}
            data-cursor-hover
            aria-label={`Показать фото ${index + 1}`}
            aria-current={active === index}
            className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border transition-colors duration-300 ${
              active === index ? 'border-brass' : 'border-stone'
            }`}
          >
            <img
              src={src}
              alt=""
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.opacity = '0';
              }}
            />
          </button>
        ))}
      </div>

      <div className="relative aspect-square flex-1 overflow-hidden rounded-2xl bg-stone/40">
        <AnimatePresence mode="wait">
          <motion.img
            key={images[active]}
            src={images[active]}
            alt={alt}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </AnimatePresence>
      </div>
    </div>
  );
}
