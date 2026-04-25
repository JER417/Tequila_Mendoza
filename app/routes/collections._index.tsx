// app/routes/collections._index.tsx
import {json, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, Link} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';
import {motion} from 'framer-motion';
import {GoldLabel, GoldDivider} from '~/components/ui/GoldDivider';
import {COLLECTIONS_QUERY} from '~/lib/queries';

export async function loader({context}: LoaderFunctionArgs) {
  const {storefront} = context;
  const {collections} = await storefront.query(COLLECTIONS_QUERY, {
    variables: {first: 10},
  });
  return json({collections: collections.nodes});
}

export function meta() {
  return [{title: 'Colecciones | Tequila Don Manuel Mendoza'}];
}

export default function CollectionsPage() {
  const {collections} = useLoaderData<typeof loader>();

  return (
    <div className="pt-36 pb-24 px-6 lg:px-12 max-w-[1400px] mx-auto">
      {/* Header */}
      <motion.div
        initial={{opacity: 0, y: 30}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.9, ease: [0.22, 1, 0.36, 1]}}
        className="text-center mb-20"
      >
        <GoldLabel>Destilados de Alta Expresión</GoldLabel>
        <h1 className="font-display text-[clamp(3rem,6vw,6rem)] text-cream font-light mt-4">
          Colecciones
        </h1>
        <GoldDivider className="max-w-xs mx-auto" />
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gold/10">
        {collections.map((col, i) => (
          <motion.div
            key={col.id}
            initial={{opacity: 0, y: 40}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1]}}
            className="bg-obsidian group"
          >
            <Link to={`/collections/${col.handle}`} className="block">
              {/* Image */}
              <div className="relative aspect-video overflow-hidden bg-obsidian-200">
                {col.image ? (
                  <motion.div
                    whileHover={{scale: 1.04}}
                    transition={{duration: 0.7, ease: [0.22, 1, 0.36, 1]}}
                    className="absolute inset-0"
                  >
                    <Image
                      data={col.image}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ) : (
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(201,168,76,0.1),transparent)]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
              </div>
              {/* Info */}
              <div className="p-8 border-t border-gold/10">
                <h2 className="font-display text-3xl text-cream font-light group-hover:text-gold transition-colors duration-400">
                  {col.title}
                </h2>
                {col.description && (
                  <p className="text-cream-dim text-sm mt-2 font-light leading-relaxed">
                    {col.description}
                  </p>
                )}
                <p className="text-gold text-[11px] tracking-luxury mt-4 font-light">
                  Explorar →
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}