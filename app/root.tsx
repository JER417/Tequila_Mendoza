// app/root.tsx
import {
    Links,
    Meta,
    Outlet,
    Scripts,
    ScrollRestoration,
  } from '@remix-run/react';
  import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
  import {Navbar}      from '~/components/ui/Navbar';
  import {Footer}      from '~/components/ui/Footer';
  import {CartDrawer}  from '~/components/cart/CartDrawer';
  import {CartProvider} from '~/lib/CartContext';
  import styles from '~/styles/app.css?url';
  
  export function links() {
    return [
      {rel: 'preconnect', href: 'https://fonts.googleapis.com'},
      {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous'},
      {rel: 'stylesheet', href: styles},
    ];
  }
  
  export async function loader({context}: LoaderFunctionArgs) {
    const {cart, storefront} = context;
    return defer({
      cart: cart.get(),
      publicStoreDomain: context.env.PUBLIC_STORE_DOMAIN,
    });
  }
  
  export function Layout({children}: {children: React.ReactNode}) {
    return (
      <html lang="es">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width,initial-scale=1" />
          <Meta />
          <Links />
        </head>
        <body className="bg-obsidian text-cream font-sans antialiased">
          <CartProvider>
            <Navbar />
            <CartDrawer />
            <main>{children}</main>
            <Footer />
          </CartProvider>
          <ScrollRestoration />
          <Scripts />
        </body>
      </html>
    );
  }
  
  export default function App() {
    return <Outlet />;
  }
  
  export function ErrorBoundary() {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian">
        <div className="text-center">
          <p className="font-display text-6xl text-gold mb-4">500</p>
          <p className="text-cream-muted tracking-luxury text-sm">ERROR INESPERADO</p>
        </div>
      </div>
    );
  }