// app/components/product/ProductGallery.tsx
import {useState} from 'react';
import {Image} from '@shopify/hydrogen';
import {motion, AnimatePresence} from 'framer-motion';

interface ProductGalleryProps {
  images: Array<{url: string; altText: string | null; width: number; height: number}>;
}

export function ProductGallery({images}: ProductGalleryProps) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-4">
      {/* Thumbnails */}
      <div className="flex lg:flex-col gap-2 lg:gap-3 overflow-x-auto lg:overflow-visible">
        {images.map((img, i) => (
          <button
            key={img.url}
            onClick={() => setActive(i)}
            className={`flex-shrink-0 w-16 h-20 lg:w-20 lg:h-24 overflow-hidden border transition-all duration-300 ${
              i === active ? 'border-gold' : 'border-gold/10 hover:border-gold/30'
            }`}
            aria-label={`Ver imagen ${i + 1}`}
          >
            <Image
              data={img}
              width={80}
              height={96}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main image */}
      <div className="flex-1 relative aspect-square lg:aspect-[3/4] overflow-hidden bg-obsidian-200">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.5}}
            className="absolute inset-0"
          >
            <Image
              data={images[active]}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        {/* Corner decorations */}
        <div className="absolute top-3 right-3 w-8 h-8 border-t border-r border-gold/30 pointer-events-none" />
        <div className="absolute bottom-3 left-3 w-8 h-8 border-b border-l border-gold/30 pointer-events-none" />
      </div>
    </div>
  );
}