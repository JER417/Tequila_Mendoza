// app/components/sections/Heritage.tsx
import {motion} from 'framer-motion';
import {GoldLabel} from '~/components/ui/GoldDivider';

const STATS = [
  {value: '1947', label: 'Año de Fundación'},
  {value: '3ª',   label: 'Generación Familiar'},
  {value: '100%', label: 'Agave Azul Weber'},
  {value: '7+',   label: 'Años de Añejamiento'},
];

export function Heritage() {
  return (
    <section className="py-28 px-6 lg:px-12 max-w-[1400px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Text */}
        <motion.div
          initial={{opacity: 0, x: -50}}
          whileInView={{opacity: 1, x: 0}}
          viewport={{once: true}}
          transition={{duration: 1, ease: [0.22, 1, 0.36, 1]}}
        >
          <GoldLabel>Legado & Tradición</GoldLabel>
          <h2 className="font-display text-[clamp(2.5rem,4vw,4rem)] text-cream font-light leading-tight mt-4 mb-8">
            Tres generaciones,
            <br />
            <em className="text-shimmer not-italic">un solo tequila</em>
          </h2>
          <p className="text-cream-dim leading-relaxed font-light mb-6">
            Don Manuel Mendoza fundó la destilería en los fértiles campos de Jalisco
            con una sola convicción: que la excelencia no admite atajos. Desde entonces,
            cada elección, desde la selección del agave hasta la etiqueta, refleja ese
            compromiso inmutable.
          </p>
          <p className="text-cream-dim leading-relaxed font-light mb-10">
            Hoy, la tercera generación de la familia Mendoza custodia ese legado
            con la misma pasión y rigor que lo vio nacer, llevando el espíritu
            de Jalisco al paladar de los más exigentes conocedores del mundo.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{duration: 0.7, delay: i * 0.1}}
                className="border border-gold/20 p-4"
              >
                <p className="font-display text-4xl text-gold font-light">{stat.value}</p>
                <p className="text-cream-dim text-[11px] tracking-caption mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Image placeholder (reemplazar con <Image> de Shopify) */}
        <motion.div
          initial={{opacity: 0, x: 50}}
          whileInView={{opacity: 1, x: 0}}
          viewport={{once: true}}
          transition={{duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15}}
          className="relative"
        >
          <div className="aspect-[3/4] bg-obsidian-200 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_30%_70%,rgba(201,168,76,0.1),transparent)]" />
            <p className="absolute inset-0 flex items-center justify-center text-gold/20 font-display text-6xl font-light italic">
              imagen
            </p>
          </div>
          {/* Decorative offset border */}
          <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold/20 z-[-1]" aria-hidden />
        </motion.div>
      </div>
    </section>
  );
}