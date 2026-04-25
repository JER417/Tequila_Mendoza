// app/components/product/ProductCard.tsx
import {useState} from 'react';
import {Link} from '@remix-run/react';
import {Image, Money} from '@shopify/hydrogen';
import {motion} from 'framer-motion';
import {Button} from '~/components/ui/Button';

interface ProductCardProps {
  product: {
    id: string;
    title: string;
    handle: string;
    priceRange: {minVariantPrice: {amount: string; currencyCode: string}};
    featuredImage: {url: string; altText: string | null; width: number; height: number} | null;
    variants: {nodes: Array<{id: string; availableForSale: boolean}>};
  };
}

export function ProductCard({product}: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const variant = product.variants.nodes[0];

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative bg-obsidian"
    >
      <Link to={`/products/${product.handle}`} className="block">
        {/* Image container */}
        <div className="relative overflow-hidden aspect-[3/4] bg-obsidian-200">
          {product.featuredImage ? (
            <motion.div
              animate={{scale: hovered ? 1.04 : 1}}
              transition={{duration: 0.7, ease: [0.22, 1, 0.36, 1]}}
              className="absolute inset-0"
            >
              <Image
                data={product.featuredImage}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="w-full h-full object-cover"
              />
            </motion.div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-6xl text-gold/20 font-light italic">M</span>
            </div>
          )}

          {/* Overlay on hover */}
          <motion.div
            animate={{opacity: hovered ? 1 : 0}}
            transition={{duration: 0.4}}
            className="absolute inset-0 bg-obsidian/40 flex items-end justify-center pb-8"
          >
            <span className="tracking-luxury text-[10px] text-cream uppercase font-light border-b border-gold/60 pb-1">
              Ver detalles
            </span>
          </motion.div>

          {/* Gold corner */}
          <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-gold/30" aria-hidden />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-gold/30" aria-hidden />

          {/* Availability badge */}
          {!variant?.availableForSale && (
            <div className="absolute top-3 left-3 bg-obsidian/80 px-3 py-1">
              <span className="text-cream-dim text-[10px] tracking-caption">Agotado</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-5 border-t border-gold/10">
          <h3 className="font-display text-cream text-xl font-light leading-tight mb-1 group-hover:text-gold transition-colors duration-300">
            {product.title}
          </h3>
          <Money
            data={product.priceRange.minVariantPrice}
            className="text-gold text-sm tracking-wide font-light"
          />
        </div>
      </Link>
    </motion.div>
  );
}