// app/routes/blog._index.tsx
import {json, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, Link} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';
import {motion} from 'framer-motion';
import {GoldLabel, GoldDivider} from '~/components/ui/GoldDivider';
import {BLOG_QUERY} from '~/lib/queries';

export async function loader({context}: LoaderFunctionArgs) {
  const {blog} = await context.storefront.query(BLOG_QUERY, {
    variables: {blogHandle: 'noticias', first: 12},
  });
  if (!blog) throw new Response('Blog no encontrado', {status: 404});
  return json({blog});
}

export function meta() {
  return [{title: 'Blog | Tequila Don Manuel Mendoza'}];
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('es-MX', {
    year: 'numeric', month: 'long', day: 'numeric',
  }).format(new Date(iso));
}

export default function BlogIndex() {
  const {blog} = useLoaderData<typeof loader>();

  return (
    <div className="pt-36 pb-24 px-6 lg:px-12 max-w-[1400px] mx-auto">
      {/* Header */}
      <motion.div
        initial={{opacity: 0, y: 30}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.9}}
        className="text-center mb-20"
      >
        <GoldLabel>Cultura & Conocimiento</GoldLabel>
        <h1 className="font-display text-[clamp(3rem,6vw,6rem)] text-cream font-light mt-4">
          {blog.title}
        </h1>
        <GoldDivider className="max-w-xs mx-auto" />
      </motion.div>

      {/* Articles grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gold/10">
        {blog.articles.nodes.map((article, i) => (
          <motion.article
            key={article.id}
            initial={{opacity: 0, y: 40}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{duration: 0.7, delay: i * 0.08}}
            className="bg-obsidian group"
          >
            <Link to={`/blog/${article.handle}`}>
              {/* Image */}
              <div className="aspect-video overflow-hidden bg-obsidian-200 relative">
                {article.image ? (
                  <motion.div
                    whileHover={{scale: 1.04}}
                    transition={{duration: 0.7, ease: [0.22, 1, 0.36, 1]}}
                    className="absolute inset-0"
                  >
                    <Image
                      data={article.image}
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ) : (
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_30%_70%,rgba(201,168,76,0.08),transparent)]" />
                )}
              </div>
              {/* Info */}
              <div className="p-7 border-t border-gold/10">
                <p className="text-gold text-[10px] tracking-luxury mb-3">{formatDate(article.publishedAt)}</p>
                <h2 className="font-display text-xl text-cream font-light leading-snug group-hover:text-gold transition-colors duration-300 mb-3">
                  {article.title}
                </h2>
                {article.excerpt && (
                  <p className="text-cream-dim text-sm font-light line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                )}
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </div>
  );
}