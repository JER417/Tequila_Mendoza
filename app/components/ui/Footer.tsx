// app/components/ui/Footer.tsx
import {Link} from '@remix-run/react';
import {Logo} from '~/components/ui/Logo';
import {GoldDivider} from '~/components/ui/GoldDivider';

const COLUMNS = [
  {
    title: 'Navegación',
    links: [
      {label: 'Inicio',       href: '/'},
      {label: 'Colecciones',  href: '/collections'},
      {label: 'Nosotros',     href: '/nosotros'},
      {label: 'Blog',         href: '/blog'},
    ],
  },
  {
    title: 'Colecciones',
    links: [
      {label: 'Blanco',        href: '/collections/blanco'},
      {label: 'Reposado',      href: '/collections/reposado'},
      {label: 'Añejo',         href: '/collections/anejo'},
      {label: 'Extra Añejo',   href: '/collections/extra-anejo'},
    ],
  },
  {
    title: 'Contacto',
    links: [
      {label: 'Contáctanos',    href: '/contacto'},
      {label: 'Distribuidores', href: '/distribuidores'},
      {label: 'Instagram',      href: 'https://www.instagram.com/tequila_donmanuel_mendoza/'},
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-obsidian-100 border-t border-gold/10 mt-24">
      {/* Decorative top line */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-20 pb-12">
        {/* Logo */}
        <div className="text-center mb-16">
          <Logo size="lg" className="inline-block" />
        </div>

        <GoldDivider />

        {/* Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-gold tracking-luxury text-[10px] uppercase font-sans font-light mb-6">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-cream-dim hover:text-cream text-sm font-light tracking-wide transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <GoldDivider />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-cream-dim text-[11px] tracking-caption font-light">
          <p>© {new Date().getFullYear()} Tequila Don Manuel Mendoza. Todos los derechos reservados.</p>
          <p>Beber con moderación. Prohibida la venta a menores de edad.</p>
        </div>
      </div>
    </footer>
  );
}