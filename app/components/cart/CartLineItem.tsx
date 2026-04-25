// app/components/cart/CartLineItem.tsx
import {CartForm, Image, Money} from '@shopify/hydrogen';
import {motion} from 'framer-motion';
import type {CartLineFragment} from '@shopify/hydrogen/storefront-api-types';

interface CartLineItemProps {
  line: CartLineFragment;
}

export function CartLineItem({line}: CartLineItemProps) {
  const {id, quantity, merchandise, cost} = line;
  const {product, title, image} = merchandise;

  return (
    <motion.div
      layout
      initial={{opacity: 0, x: 20}}
      animate={{opacity: 1, x: 0}}
      exit={{opacity: 0, x: -20}}
      transition={{duration: 0.4}}
      className="flex gap-4 py-6 border-b border-gold/10"
    >
      {/* Imagen */}
      {image && (
        <div className="w-20 h-24 flex-shrink-0 bg-obsidian-200 overflow-hidden">
          <Image
            data={image}
            width={80}
            height={96}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Información */}
      <div className="flex-1 min-w-0">
        <p className="font-display text-cream text-base font-light truncate">
          {product.title}
        </p>
        <p className="text-cream-dim text-[11px] tracking-caption mt-0.5 mb-3">{title}</p>

        {/* Cantidad + eliminar */}
        <div className="flex items-center justify-between">
          {/* Quantity controls */}
          <div className="flex items-center border border-gold/20">
            <CartForm
              route="/cart"
              action={CartForm.ACTIONS.LinesUpdate}
              inputs={{lines: [{id, quantity: Math.max(0, quantity - 1)}]}}
            >
              <button
                type="submit"
                className="w-8 h-8 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors text-sm"
                aria-label="Disminuir cantidad"
              >
                −
              </button>
            </CartForm>
            <span className="w-8 text-center text-cream text-xs">{quantity}</span>
            <CartForm
              route="/cart"
              action={CartForm.ACTIONS.LinesUpdate}
              inputs={{lines: [{id, quantity: quantity + 1}]}}
            >
              <button
                type="submit"
                className="w-8 h-8 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors text-sm"
                aria-label="Aumentar cantidad"
              >
                +
              </button>
            </CartForm>
          </div>

          {/* Precio */}
          <Money
            data={cost.totalAmount}
            className="text-gold font-light text-sm tracking-wide"
          />
        </div>
      </div>

      {/* Eliminar */}
      <CartForm
        route="/cart"
        action={CartForm.ACTIONS.LinesRemove}
        inputs={{lineIds: [id]}}
      >
        <button
          type="submit"
          aria-label="Eliminar producto"
          className="text-cream-dim hover:text-gold transition-colors self-start mt-1"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </CartForm>
    </motion.div>
  );
}