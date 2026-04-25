// app/routes/blog.$handle.tsx
import {json, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';
import {motion} from 'framer-motion';
import {GoldDivider, GoldLabel} from '~/components/ui/GoldDivider';
import {ARTICLE_QUERY} from '~/lib/queries';
import {Button} from '~/components/ui/Button';

export async function loader({params, context}: LoaderFunctionArgs) {
  const {handle} = params;
  if (!handle) throw new Response('Artículo no encontrado', {status: 404});

  const {blog} = await context.storefront.query(ARTICLE_QUERY, {
    variables: {blogHandle: 'noticias', articleHandle: handle},
  });

  const article = blog?.articleByHandle;
  if (!article) throw new Response('Artículo no encontrado', {status: 404});

  return json({article});
}

export function meta({data}: {data: {article: {seo: {title?: string; description?: string}; title: string}}}) {
  return [
    {title: data?.article?.seo?.title ?? `${data?.article?.title} | Blog Mendoza`},
    {name: 'description', content: data?.article?.seo?.description ?? ''},
  ];
}

export default function ArticlePage() {
  const {article} = useLoaderData<typeof loader>();

  const formattedDate = new Intl.DateTimeFormat('es-MX', {
    year: 'numeric', month: 'long', day: 'numeric',
  }).format(new Date(article.publishedAt));

  return (
    <div className="pt-36 pb-24">
      {/* Hero image */}
      {article.image && (
        <div className="relative h-64 lg:h-[50vh] overflow-hidden mb-12">
          <Image
            data={article.image}
            sizes="100vw"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
        </div>
      )}

      <div className="px-6 lg:px-12 max-w-[780px] mx-auto">
        {/* Meta */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8}}
          className="mb-8"
        >
          <GoldLabel>{formattedDate} · {article.author.name}</GoldLabel>
          <h1 className="font-display text-[clamp(2rem,5vw,4rem)] text-cream font-light leading-tight mt-4">
            {article.title}
          </h1>
        </motion.div>

        <GoldDivider />

        {/* Body */}
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          transition={{duration: 0.9, delay: 0.2}}
          className="luxury-prose mt-10"
          dangerouslySetInnerHTML={{__html: article.contentHtml}}
        />

        <GoldDivider className="mt-16" />

        <div className="text-center mt-10">
          <Button as="link" to="/blog" variant="ghost">
            ← Volver al Blog
          </Button>
        </div>
      </div>
    </div>
  );
}