// app/routes/products.$handle.tsx
import {json, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData} from '@remix-run/react';
import {getSelectedProductOptions, Analytics} from '@shopify/hydrogen';
import {ProductGallery} from '~/components/product/ProductGallery';
import {ProductInfo}    from '~/components/product/ProductInfo';
import {GoldDivider}    from '~/components/ui/GoldDivider';
import {PRODUCT_QUERY}  from '~/lib/queries';

export async function loader({params, request, context}: LoaderFunctionArgs) {
  const {handle} = params;
  if (!handle) throw new Response('Producto no encontrado', {status: 404});

  const selectedOptions = getSelectedProductOptions(request);

  const {product} = await context.storefront.query(PRODUCT_QUERY, {
    variables: {handle, selectedOptions},
  });

  if (!product) throw new Response('Producto no encontrado', {status: 404});

  return json({
    product,
    selectedVariant: product.selectedVariant ?? product.variants.nodes[0],
  });
}

export function meta({data}: {data: {product: {title: string; seo: {title?: string; description?: string}}}}) {
  return [
    {title: data?.product?.seo?.title ?? `${data?.product?.title} | Tequila Mendoza`},
    {name: 'description', content: data?.product?.seo?.description ?? ''},
  ];
}

export default function ProductPage() {
  const {product, selectedVariant} = useLoaderData<typeof loader>();

  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 max-w-[1400px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Galería */}
        <ProductGallery images={product.images.nodes} />

        {/* Info */}
        <ProductInfo product={product} selectedVariant={selectedVariant} />
      </div>

      <GoldDivider className="mt-24" />

      {/* Analytics Shopify */}
      <Analytics.ProductView
        data={{
          products: [
            {
              id: product.id,
              title: product.title,
              price: selectedVariant?.price?.amount ?? '0',
              vendor: product.vendor,
              variantId: selectedVariant?.id ?? '',
              variantTitle: selectedVariant?.title ?? '',
              quantity: 1,
            },
          ],
        }}
      />
    </div>
  );
}