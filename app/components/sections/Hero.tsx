// app/components/sections/Hero.tsx
import {useRef} from 'react';
import {motion, useScroll, useTransform} from 'framer-motion';
import {Button} from '~/components/ui/Button';

export function Hero() {
  const ref    = useRef<HTMLElement>(null);
  const {scrollYProgress} = useScroll({target: ref, offset: ['start start', 'end start']});
  const y      = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen min-h-[700px] overflow-hidden flex items-center">
      {/* Background imagen con parallax */}
      <motion.div
        style={{y}}
        className="absolute inset-0 z-0"
        aria-hidden
      >
        {/* Gradient de placeholder — reemplazar con <Image> de Shopify */}
        <div className="absolute inset-0 bg-gradient-to-br from-obsidian via-obsidian-200 to-obsidian-100" />
        {/* Overlay dorado sutil */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_120%,rgba(201,168,76,0.12),transparent)]" />
      </motion.div>

      {/* Líneas decorativas art deco */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4" aria-hidden>
        <div className="h-24 w-px bg-gradient-to-b from-transparent to-gold/40" />
        <span className="text-gold/40 text-[8px] tracking-[0.5em] rotate-90 my-8">JALISCO</span>
        <div className="h-24 w-px bg-gradient-to-t from-transparent to-gold/40" />
      </div>
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4" aria-hidden>
        <div className="h-24 w-px bg-gradient-to-b from-transparent to-gold/40" />
        <span className="text-gold/40 text-[8px] tracking-[0.5em] rotate-90 my-8">MÉXICO</span>
        <div className="h-24 w-px bg-gradient-to-t from-transparent to-gold/40" />
      </div>

      {/* Content */}
      <motion.div
        style={{opacity}}
        className="relative z-10 text-center max-w-4xl mx-auto px-6 pt-20"
      >
        {/* Eyebrow */}
        <motion.p
          initial={{opacity: 0, letterSpacing: '0.6em'}}
          animate={{opacity: 1, letterSpacing: '0.4em'}}
          transition={{duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1]}}
          className="text-gold text-[10px] tracking-luxury font-sans font-light uppercase mb-8"
        >
          Origen · Jalisco, México · 1947
        </motion.p>

        {/* Título principal */}
        <motion.h1
          initial={{opacity: 0, y: 40}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1]}}
          className="font-display text-[clamp(4rem,10vw,9rem)] leading-none text-cream font-light mb-4"
        >
          <span className="block">Don Manuel</span>
          <span className="text-shimmer block">Mendoza</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          transition={{duration: 1, delay: 0.9}}
          className="font-display italic text-cream-muted text-[clamp(1rem,2vw,1.4rem)] font-light tracking-wide mb-12"
        >
          Destilado del corazón del agave azul
        </motion.p>

        {/* Thin gold line */}
        <motion.div
          initial={{scaleX: 0}}
          animate={{scaleX: 1}}
          transition={{duration: 1.2, delay: 1.1}}
          className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-10"
        />

        {/* CTAs */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, delay: 1.3}}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button as="link" to="/collections" variant="gold">
            Explorar Colección
          </Button>
          <Button as="link" to="/nosotros" variant="outline">
            Nuestra Historia
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{delay: 2, duration: 1}}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden
      >
        <span className="text-gold/40 text-[9px] tracking-luxury font-light">SCROLL</span>
        <motion.div
          animate={{y: [0, 6, 0]}}
          transition={{repeat: Infinity, duration: 2, ease: 'easeInOut'}}
          className="w-px h-8 bg-gradient-to-b from-gold/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}