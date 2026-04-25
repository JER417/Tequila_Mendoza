// app/components/sections/LuxuryBanner.tsx
import {motion} from 'framer-motion';

export function LuxuryBanner() {
  return (
    <section className="relative py-36 overflow-hidden bg-obsidian-100">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,rgba(201,168,76,0.06),transparent)]" aria-hidden />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" aria-hidden />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" aria-hidden />

      {/* Vertical decorations */}
      <div className="absolute left-1/4 top-10 bottom-10 w-px bg-gradient-to-b from-transparent via-gold/10 to-transparent hidden lg:block" aria-hidden />
      <div className="absolute right-1/4 top-10 bottom-10 w-px bg-gradient-to-b from-transparent via-gold/10 to-transparent hidden lg:block" aria-hidden />

      <div className="max-w-3xl mx-auto text-center px-6">
        {/* Decorative element */}
        <motion.div
          initial={{scaleX: 0}}
          whileInView={{scaleX: 1}}
          viewport={{once: true}}
          transition={{duration: 1.2, ease: [0.22, 1, 0.36, 1]}}
          className="flex items-center gap-4 justify-center mb-12"
          aria-hidden
        >
          <div className="h-px flex-1 max-w-[80px] bg-gold/40" />
          <span className="text-gold text-[8px]">◆◆◆</span>
          <div className="h-px flex-1 max-w-[80px] bg-gold/40" />
        </motion.div>

        <motion.h2
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1]}}
          className="font-display text-[clamp(2rem,5vw,4rem)] text-cream font-light leading-tight mb-8"
        >
          Destilado en las{' '}
          <em className="text-shimmer not-italic">Altiplanicies de Jalisco</em>{' '}
          desde hace tres generaciones
        </motion.h2>

        <motion.p
          initial={{opacity: 0}}
          whileInView={{opacity: 1}}
          viewport={{once: true}}
          transition={{duration: 0.9, delay: 0.4}}
          className="text-cream-dim font-light leading-relaxed tracking-wide text-base mb-12"
        >
          Cada botella es el resultado de décadas de maestría artesanal,
          agave azul seleccionado a mano y la pureza del agua de manantial
          de los Altos de Jalisco.
        </motion.p>

        <motion.div
          initial={{scaleX: 0}}
          whileInView={{scaleX: 1}}
          viewport={{once: true}}
          transition={{duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1]}}
          className="flex items-center gap-4 justify-center"
          aria-hidden
        >
          <div className="h-px flex-1 max-w-[80px] bg-gold/40" />
          <span className="text-gold text-[8px]">◆◆◆</span>
          <div className="h-px flex-1 max-w-[80px] bg-gold/40" />
        </motion.div>
      </div>
    </section>
  );
}