// app/routes/collections.$handle.tsx
import {json, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';
import {motion} from 'framer-motion';
import {ProductCard} from '~/components/product/ProductCard';
import {GoldDivider, GoldLabel} from '~/components/ui/GoldDivider';
import {COLLECTION_QUERY} from '~/lib/queries';

export async function loader({params, context}: LoaderFunctionArgs) {
  const {handle} = params;
  if (!handle) throw new Response('Colección no encontrada', {status: 404});

  const {collection} = await context.storefront.query(COLLECTION_QUERY, {
    variables: {handle, first: 12},
  });

  if (!collection) throw new Response('Colección no encontrada', {status: 404});
  return json({collection});
}

export function meta({data}: {data: {collection: {title: string}}}) {
  return [{title: `${data?.collection?.title} | Tequila Mendoza`}];
}

export default function CollectionPage() {
  const {collection} = useLoaderData<typeof loader>();

  return (
    <div className="pt-36 pb-24">
      {/* Hero de colección */}
      <div className="relative h-64 lg:h-96 overflow-hidden mb-16">
        {collection.image ? (
          <Image
            data={collection.image}
            sizes="100vw"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-obsidian-200" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent" />
        <motion.div
          initial={{opacity: 0, y: 30}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.9}}
          className="absolute bottom-8 left-0 right-0 text-center"
        >
          <GoldLabel>Colección</GoldLabel>
          <h1 className="font-display text-[clamp(2.5rem,6vw,6rem)] text-cream font-light mt-2">
            {collection.title}
          </h1>
        </motion.div>
      </div>

      <div className="px-6 lg:px-12 max-w-[1400px] mx-auto">
        {collection.description && (
          <p className="text-cream-dim text-center max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            {collection.description}
          </p>
        )}

        <GoldDivider className="mb-12" />

        {/* Products */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gold/10">
          {collection.products.nodes.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{opacity: 0, y: 40}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{duration: 0.7, delay: i * 0.08}}
              className="bg-obsidian"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}