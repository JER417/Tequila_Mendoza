// app/components/ui/Logo.tsx
import {Link} from '@remix-run/react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizes = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
};

export function Logo({className = '', size = 'md'}: LogoProps) {
  return (
    <Link
      to="/"
      className={`font-display tracking-luxury text-gold uppercase block leading-none ${sizes[size]} ${className}`}
      aria-label="Tequila Mendoza — Ir al inicio"
    >
      <span className="block text-[0.55em] tracking-widest text-cream-muted font-sans font-light mb-1">
        DON MANUEL
      </span>
      <span className="text-shimmer">MENDOZA</span>
      <span className="block text-[0.35em] tracking-[0.45em] text-gold-muted font-sans font-light mt-1.5">
        TEQUILA · DESDE 1947
      </span>
    </Link>
  );
}