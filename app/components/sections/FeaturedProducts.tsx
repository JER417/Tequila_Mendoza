// app/components/sections/FeaturedProducts.tsx
import {motion} from 'framer-motion';
import {ProductCard} from '~/components/product/ProductCard';
import {GoldDivider, GoldLabel} from '~/components/ui/GoldDivider';
import {Button} from '~/components/ui/Button';
import type {ProductCardFragment} from '@shopify/hydrogen/storefront-api-types';

interface FeaturedProductsProps {
  products: ProductCardFragment[];
}

const containerVariants = {
  hidden: {},
  visible: {transition: {staggerChildren: 0.15}},
};

const itemVariants = {
  hidden:   {opacity: 0, y: 50},
  visible:  {opacity: 1, y: 0, transition: {duration: 0.8, ease: [0.22, 1, 0.36, 1]}},
};

export function FeaturedProducts({products}: FeaturedProductsProps) {
  return (
    <section className="py-28 px-6 lg:px-12 max-w-[1400px] mx-auto">
      {/* Header */}
      <motion.div
        initial={{opacity: 0, y: 30}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.9, ease: [0.22, 1, 0.36, 1]}}
        className="text-center mb-20"
      >
        <GoldLabel>Selección Premium</GoldLabel>
        <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] text-cream font-light mt-4 mb-6">
          Nuestra Colección
        </h2>
        <GoldDivider symbol="◇" className="max-w-xs mx-auto" />
      </motion.div>

      {/* Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{once: true, margin: '-80px'}}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gold/10"
      >
        {products.map((product) => (
          <motion.div key={product.id} variants={itemVariants} className="bg-obsidian">
            <ProductCard product={product} />
          </motion.div>
        ))}
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{opacity: 0}}
        whileInView={{opacity: 1}}
        viewport={{once: true}}
        transition={{duration: 0.8, delay: 0.3}}
        className="text-center mt-16"
      >
        <Button as="link" to="/collections" variant="outline">
          Ver Todas las Colecciones
        </Button>
      </motion.div>
    </section>
  );
}