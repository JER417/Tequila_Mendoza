// app/components/cart/CartDrawer.tsx
import {Suspense} from 'react';
import {Await, Link} from '@remix-run/react';
import {motion, AnimatePresence} from 'framer-motion';
import {Money} from '@shopify/hydrogen';
import {useCartDrawer} from '~/lib/CartContext';
import {CartLineItem} from '~/components/cart/CartLineItem';
import {Button} from '~/components/ui/Button';
import {useRouteLoaderData} from '@remix-run/react';

export function CartDrawer() {
  const {isOpen, close} = useCartDrawer();
  const rootData = useRouteLoaderData('root') as any;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.4}}
            onClick={close}
            className="fixed inset-0 z-50 bg-obsidian/70 backdrop-blur-sm"
            aria-hidden
          />

          {/* Panel */}
          <motion.aside
            initial={{x: '100%'}}
            animate={{x: 0}}
            exit={{x: '100%'}}
            transition={{type: 'spring', damping: 28, stiffness: 280}}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-obsidian-100 flex flex-col border-l border-gold/10"
            aria-label="Carrito de compras"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-6 border-b border-gold/10">
              <div>
                <p className="text-gold tracking-luxury text-[10px] font-light uppercase">Tu selección</p>
                <h2 className="font-display text-2xl text-cream font-light">Carrito</h2>
              </div>
              <button
                onClick={close}
                aria-label="Cerrar carrito"
                className="text-cream-dim hover:text-gold transition-colors"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {/* Lines */}
            <div className="flex-1 overflow-y-auto px-6">
              <Suspense fallback={
                <div className="flex items-center justify-center h-32">
                  <div className="w-6 h-6 border border-gold/30 border-t-gold rounded-full animate-spin" />
                </div>
              }>
                <Await resolve={rootData?.cart}>
                  {(cart) => {
                    if (!cart?.lines?.nodes?.length) {
                      return (
                        <div className="flex flex-col items-center justify-center h-48 text-center">
                          <p className="font-display text-2xl text-cream-muted font-light mb-2">
                            Tu carrito está vacío
                          </p>
                          <p className="text-cream-dim text-sm mb-8">
                            Descubre nuestra selección de tequilas premium
                          </p>
                          <Button as="link" to="/collections" variant="outline">
                            Ver Colección
                          </Button>
                        </div>
                      );
                    }

                    return (
                      <AnimatePresence>
                        {cart.lines.nodes.map((line: any) => (
                          <CartLineItem key={line.id} line={line} />
                        ))}
                      </AnimatePresence>
                    );
                  }}
                </Await>
              </Suspense>
            </div>

            {/* Footer */}
            <Suspense fallback={null}>
              <Await resolve={rootData?.cart}>
                {(cart) =>
                  cart?.lines?.nodes?.length > 0 ? (
                    <div className="px-6 py-6 border-t border-gold/10">
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-cream-muted text-sm tracking-wide">Total</span>
                        <Money
                          data={cart.cost.totalAmount}
                          className="font-display text-2xl text-gold font-light"
                        />
                      </div>
                      
                        href={cart.checkoutUrl}
                        className="block w-full text-center tracking-luxury text-xs font-sans font-light uppercase bg-gold text-obsidian py-4 hover:bg-gold-light transition-colors duration-300"
                      >
                        Proceder al pago
                      </a>
                      <p className="text-center text-cream-dim text-[10px] tracking-caption mt-3">
                        Envío e impuestos calculados al momento del pago
                      </p>
                    </div>
                  ) : null
                }
              </Await>
            </Suspense>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}