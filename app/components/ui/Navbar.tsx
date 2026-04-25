// app/components/ui/Navbar.tsx
'use client';
import {useState, useEffect} from 'react';
import {Link, NavLink} from '@remix-run/react';
import {motion, AnimatePresence} from 'framer-motion';
import {Logo}            from '~/components/ui/Logo';
import {useScrolled}     from '~/lib/useScrolled';
import {useCartDrawer}   from '~/lib/CartContext';
import {useRouteLoaderData} from '@remix-run/react';
import type {RootLoader} from '~/root';

const NAV_LEFT = [
  {label: 'Colecciones', href: '/collections'},
  {label: 'Nosotros',    href: '/nosotros'},
  {label: 'Blog',        href: '/blog'},
];
const NAV_RIGHT = [
  {label: 'Contacto',      href: '/contacto'},
  {label: 'Distribuidores', href: '/distribuidores'},
];

function CartIconButton() {
  const {open} = useCartDrawer();
  const data   = useRouteLoaderData('root') as Awaited<ReturnType<RootLoader>>['data'] | undefined;
  const count  = (data as any)?.cart?.totalQuantity ?? 0;

  return (
    <button
      onClick={open}
      aria-label="Abrir carrito"
      className="relative text-cream-muted hover:text-gold transition-colors duration-300"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
        <line x1="3" y1="6" x2="21" y2="6"/>
        <path d="M16 10a4 4 0 01-8 0"/>
      </svg>
      {count > 0 && (
        <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-gold text-obsidian text-[9px] font-sans font-semibold flex items-center justify-center">
          {count}
        </span>
      )}
    </button>
  );
}

function MenuIcon({open}: {open: boolean}) {
  return (
    <div className="flex flex-col gap-[5px] w-6 cursor-pointer">
      <motion.span
        animate={open ? {rotate: 45, y: 7} : {rotate: 0, y: 0}}
        className="block h-px bg-gold origin-center"
      />
      <motion.span
        animate={open ? {opacity: 0} : {opacity: 1}}
        className="block h-px bg-cream-muted"
      />
      <motion.span
        animate={open ? {rotate: -45, y: -7} : {rotate: 0, y: 0}}
        className="block h-px bg-gold origin-center"
      />
    </div>
  );
}

export function Navbar() {
  const scrolled = useScrolled(80);
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({isActive}: {isActive: boolean}) =>
    `tracking-caption text-[11px] uppercase font-sans font-light transition-colors duration-300 ${
      isActive ? 'text-gold' : 'text-cream-muted hover:text-gold'
    }`;

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'bg-obsidian/95 backdrop-blur-md border-b border-gold/10'
            : 'bg-transparent'
        }`}
        initial={{y: -100, opacity: 0}}
        animate={{y: 0, opacity: 1}}
        transition={{duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2}}
      >
        {/* Thin gold top line */}
        <div className="h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

        <nav className="max-w-[1400px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          {/* Nav izquierdo — desktop */}
          <ul className="hidden lg:flex items-center gap-10">
            {NAV_LEFT.map((item) => (
              <li key={item.href}>
                <NavLink to={item.href} className={linkClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Logo central */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <Logo size="sm" />
          </div>

          {/* Nav derecho — desktop */}
          <div className="hidden lg:flex items-center gap-10">
            {NAV_RIGHT.map((item) => (
              <NavLink key={item.href} to={item.href} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
            <CartIconButton />
          </div>

          {/* Mobile: cart + hamburger */}
          <div className="flex lg:hidden items-center gap-5 ml-auto">
            <CartIconButton />
            <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Menú">
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </nav>

        {/* Thin gold bottom line */}
        <div className="h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{opacity: 0, y: -20}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -20}}
            transition={{duration: 0.4, ease: [0.22, 1, 0.36, 1]}}
            className="fixed top-[83px] left-0 right-0 z-40 bg-obsidian/98 backdrop-blur-xl border-b border-gold/10"
          >
            <ul className="flex flex-col py-8 px-8 gap-6">
              {[...NAV_LEFT, ...NAV_RIGHT].map((item) => (
                <li key={item.href}>
                  <NavLink
                    to={item.href}
                    className={linkClass}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}