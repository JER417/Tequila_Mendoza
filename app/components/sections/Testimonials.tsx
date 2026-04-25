// app/components/sections/Testimonials.tsx
import {useState} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import {GoldLabel} from '~/components/ui/GoldDivider';

const TESTIMONIALS = [
  {
    quote:
      'El Extra Añejo Mendoza es, sin duda, uno de los tequilas más complejos y elegantes que he tenido el privilegio de probar.',
    author: 'Alejandro Ríos',
    title:  'Sommelier, Ciudad de México',
  },
  {
    quote:
      'Una experiencia que trasciende el paladar. El agave habla, la madera responde y el tiempo da fe de la maestría de la familia Mendoza.',
    author: 'Isabelle Fontaine',
    title:  'Experta en espirituosos, París',
  },
  {
    quote:
      'Raramente una botella comunica tanto linaje y carácter en cada sorbo. Mendoza es el estándar de la ultra-premium tequila.',
    author: 'Carlos Velázquez',
    title:  'Crítico gastronómico',
  },
];

export function Testimonials() {
  const [idx, setIdx] = useState(0);

  return (
    <section className="py-28 bg-obsidian-100">
      <div className="max-w-3xl mx-auto text-center px-6">
        <GoldLabel>Reconocimientos</GoldLabel>
        <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] text-cream font-light mt-4 mb-16">
          Lo que dicen los expertos
        </h2>

        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -20}}
            transition={{duration: 0.7, ease: [0.22, 1, 0.36, 1]}}
          >
            {/* Large quote mark */}
            <p className="font-display text-[6rem] leading-none text-gold/20 -mb-8 select-none" aria-hidden>
              "
            </p>
            <blockquote className="font-display italic text-cream text-[clamp(1.1rem,2.5vw,1.6rem)] leading-relaxed font-light mb-8">
              {TESTIMONIALS[idx].quote}
            </blockquote>
            <div className="flex items-center gap-4 justify-center">
              <div className="h-px w-8 bg-gold/40" />
              <div>
                <p className="text-gold text-sm font-light tracking-wide">{TESTIMONIALS[idx].author}</p>
                <p className="text-cream-dim text-[11px] tracking-caption">{TESTIMONIALS[idx].title}</p>
              </div>
              <div className="h-px w-8 bg-gold/40" />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-12">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Testimonio ${i + 1}`}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                i === idx ? 'bg-gold w-6 rounded-none' : 'bg-cream-dim'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}