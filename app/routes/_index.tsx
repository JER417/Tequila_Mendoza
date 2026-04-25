// app/routes/_index.tsx
import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {Await, useLoaderData} from '@remix-run/react';
import {Suspense} from 'react';
import {Hero}              from '~/components/sections/Hero';
import {FeaturedProducts}  from '~/components/sections/FeaturedProducts';
import {LuxuryBanner}      from '~/components/sections/LuxuryBanner';
import {Heritage}          from '~/components/sections/Heritage';
import {Testimonials}      from '~/components/sections/Testimonials';
import {FEATURED_PRODUCTS_QUERY} from '~/lib/queries';

export async function loader({context}: LoaderFunctionArgs) {
  const {storefront} = context;
  const featuredProducts = storefront.query(FEATURED_PRODUCTS_QUERY, {
    variables: {first: 6},
  });

  return defer({featuredProducts});
}

export default function Index() {
  const {featuredProducts} = useLoaderData<typeof loader>();

  return (
    <>
      <Hero />
      <LuxuryBanner />
      <Suspense
        fallback={
          <div className="flex items-center justify-center py-40">
            <div className="w-8 h-8 border border-gold/30 border-t-gold rounded-full animate-spin" />
          </div>
        }
      >
        <Await resolve={featuredProducts}>
          {(data) => <FeaturedProducts products={data.products.nodes} />}
        </Await>
      </Suspense>
      <Heritage />
      <Testimonials />
    </>
  );
}

export function meta() {
  return [
    {title: 'Tequila Don Manuel Mendoza | Ultra Lujo'},
    {
      name: 'description',
      content:
        'Tequila Don Manuel Mendoza — Destilado de ultra lujo en los Altos de Jalisco desde 1947.',
    },
  ];
}