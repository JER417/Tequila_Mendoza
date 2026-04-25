// app/components/product/ProductInfo.tsx
import {useState} from 'react';
import {Link} from '@remix-run/react';
import {Money, CartForm, VariantSelector} from '@shopify/hydrogen';
import {motion} from 'framer-motion';
import {Button} from '~/components/ui/Button';
import {GoldDivider, GoldLabel} from '~/components/ui/GoldDivider';
import {useCartDrawer} from '~/lib/CartContext';

interface ProductInfoProps {
  product: {
    id: string;
    title: string;
    descriptionHtml: string;
    vendor: string;
    tags: string[];
    options: Array<{id: string; name: string; values: string[]}>;
    selectedVariant: {
      id: string;
      availableForSale: boolean;
      price: {amount: string; currencyCode: string};
      compareAtPrice: {amount: string; currencyCode: string} | null;
    } | null;
    variants: {
      nodes: Array<{
        id: string;
        title: string;
        availableForSale: boolean;
        selectedOptions: Array<{name: string; value: string}>;
        price: {amount: string; currencyCode: string};
      }>;
    };
  };
  selectedVariant: NonNullable<ProductInfoProps['product']['selectedVariant']> | null;
}

export function ProductInfo({product, selectedVariant}: ProductInfoProps) {
  const {open} = useCartDrawer();

  return (
    <motion.div
      initial={{opacity: 0, y: 30}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.8, ease: [0.22, 1, 0.36, 1]}}
      className="flex flex-col"
    >
      {/* Vendor */}
      <GoldLabel>{product.vendor}</GoldLabel>

      {/* Title */}
      <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] text-cream font-light leading-tight mt-3 mb-4">
        {product.title}
      </h1>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {product.tags.slice(0, 4).map((tag) => (
          <span key={tag} className="text-[10px] tracking-caption text-cream-dim border border-gold/20 px-2 py-0.5">
            {tag}
          </span>
        ))}
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-4 mb-6">
        {selectedVariant?.price && (
          <Money
            data={selectedVariant.price}
            className="font-display text-4xl text-gold font-light"
          />
        )}
        {selectedVariant?.compareAtPrice && (
          <Money
            data={selectedVariant.compareAtPrice}
            className="text-cream-dim line-through text-lg font-light"
          />
        )}
      </div>

      <GoldDivider className="my-6" />

      {/* Variant Selector */}
      <VariantSelector
        handle={product.id}
        options={product.options}
        variants={product.variants.nodes}
      >
        {({option}) => (
          <div key={option.name} className="mb-6">
            <p className="text-cream-muted text-[11px] tracking-luxury uppercase mb-3">{option.name}</p>
            <div className="flex flex-wrap gap-2">
              {option.values.map(({value, isAvailable, isActive, to}) => (
                <Link
                  key={value}
                  to={to}
                  preventScrollReset
                  replace
                  className={`px-4 py-2 text-xs tracking-wide transition-all duration-300 border ${
                    isActive
                      ? 'bg-gold text-obsidian border-gold'
                      : isAvailable
                      ? 'border-gold/30 text-cream-muted hover:border-gold hover:text-gold'
                      : 'border-gold/10 text-cream-dim/40 cursor-not-allowed line-through'
                  }`}
                >
                  {value}
                </Link>
              ))}
            </div>
          </div>
        )}
      </VariantSelector>

      {/* Add to cart */}
      {selectedVariant?.availableForSale ? (
        <CartForm
          route="/cart"
          inputs={{lines: [{merchandiseId: selectedVariant.id, quantity: 1}]}}
          action={CartForm.ACTIONS.LinesAdd}
        >
          <motion.button
            whileHover={{scale: 1.01}}
            whileTap={{scale: 0.99}}
            type="submit"
            onClick={open}
            className="w-full bg-gold text-obsidian tracking-luxury text-[11px] uppercase font-sans font-light py-4 hover:bg-gold-light transition-colors duration-300 mt-4"
          >
            Agregar al Carrito
          </motion.button>
        </CartForm>
      ) : (
        <button
          disabled
          className="w-full border border-cream-dim/20 text-cream-dim tracking-luxury text-[11px] uppercase font-sans font-light py-4 cursor-not-allowed mt-4"
        >
          Agotado
        </button>
      )}

      <GoldDivider className="my-8" />

      {/* Description */}
      <div
        className="luxury-prose"
        dangerouslySetInnerHTML={{__html: product.descriptionHtml}}
      />
    </motion.div>
  );
}