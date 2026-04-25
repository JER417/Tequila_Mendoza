// app/components/ui/Button.tsx
import {motion} from 'framer-motion';
import type {ButtonHTMLAttributes, AnchorHTMLAttributes} from 'react';
import {Link} from 'react-router-dom';
type Variant = 'gold' | 'outline' | 'ghost';

interface BaseProps {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}

interface ButtonProps extends BaseProps, ButtonHTMLAttributes<HTMLButtonElement> {
  as?: 'button';
  to?: never;
}

interface LinkProps extends BaseProps {
  as: 'link';
  to: string;
}

type Props = ButtonProps | LinkProps;

const base =
  'inline-flex items-center justify-center tracking-luxury text-xs font-sans font-light uppercase px-10 py-4 transition-all duration-500 ease-luxury cursor-pointer select-none';

const variants: Record<Variant, string> = {
  gold:    'bg-gold text-obsidian hover:bg-gold-light',
  outline: 'border border-gold text-gold hover:bg-gold hover:text-obsidian',
  ghost:   'text-cream-muted hover:text-gold underline-offset-4 hover:underline',
};

export function Button({variant = 'outline', className = '', children, ...rest}: Props) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if ((rest as LinkProps).as === 'link') {
    return (
      <motion.div whileHover={{scale: 1.02}} whileTap={{scale: 0.98}}>
        <Link to={(rest as LinkProps).to} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      whileHover={{scale: 1.02}}
      whileTap={{scale: 0.98}}
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </motion.button>
  );
}