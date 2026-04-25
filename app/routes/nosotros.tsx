// app/routes/nosotros.tsx
import {json} from '@shopify/remix-oxygen';
import {motion} from 'framer-motion';
import {GoldDivider, GoldLabel} from '~/components/ui/GoldDivider';
import {Button} from '~/components/ui/Button';

export function meta() {
  return [
    {title: 'Nosotros | Tequila Don Manuel Mendoza'},
    {name: 'description', content: 'La historia de tres generaciones y una pasión inquebrantable por el tequila de ultra lujo.'},
  ];
}

const MILESTONES = [
  {year: '1947', event: 'Don Manuel Mendoza funda la destilería en Los Altos de Jalisco.'},
  {year: '1972', event: 'La segunda generación introduce el proceso de maduración en barricas de roble blanco americano.'},
  {year: '1995', event: 'Primer reconocimiento internacional en la Exposición Universal de Espirituosos de Ginebra.'},
  {year: '2012', event: 'La tercera generación lanza la línea Extra Añejo, añejado mínimo 7 años.'},
  {year: '2024', event: 'Apertura de la tienda en línea y distribución a más de 30 países.'},
];

export default function NosotrosPage() {
  return (
    <div className="pt-36 pb-24">
      {/* Hero */}
      <motion.div
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{duration: 1}}
        className="relative h-64 lg:h-80 flex items-center justify-center mb-20 bg-obsidian-100"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,rgba(201,168,76,0.08),transparent)]" />
        <div className="text-center">
          <GoldLabel>La Familia Mendoza</GoldLabel>
          <h1 className="font-display text-[clamp(3rem,7vw,7rem)] text-cream font-light mt-4">
            Nosotros
          </h1>
        </div>
      </motion.div>

      <div className="px-6 lg:px-12 max-w-[1000px] mx-auto">
        {/* Intro */}
        <motion.p
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.9}}
          className="font-display italic text-[clamp(1.2rem,2.5vw,1.8rem)] text-cream-muted font-light text-center leading-relaxed mb-20"
        >
          "El tequila no se fabrica — se cultiva, se cuida, se espera."
          <span className="block text-sm text-gold mt-4 font-sans not-italic tracking-wide">
            — Don Manuel Mendoza, 1947
          </span>
        </motion.p>

        <GoldDivider />

        {/* Body */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 my-20">
          {[
            {
              title: 'El Origen',
              body: 'En los fértiles valles de Los Altos de Jalisco, donde el suelo rojo arcilloso y el clima de altitud crean las condiciones perfectas para el agave azul Weber, Don Manuel plantó las semillas de lo que hoy es uno de los tequilas más reconocidos a nivel internacional.',
            },
            {
              title: 'El Proceso',
              body: 'Cada piña de agave es cosechada a mano después de 8 a 12 años de maduración. Cocinamos con hornos de piedra, fermentamos con levaduras nativas y destilamos en alambiques de cobre artesanales, preservando la complejidad aromática que distingue a Mendoza.',
            },
          ].map(({title, body}, i) => (
            <motion.div
              key={title}
              initial={{opacity: 0, x: i === 0 ? -30 : 30}}
              whileInView={{opacity: 1, x: 0}}
              viewport={{once: true}}
              transition={{duration: 0.9, ease: [0.22, 1, 0.36, 1]}}
            >
              <h2 className="font-display text-3xl text-gold font-light mb-4">{title}</h2>
              <p className="text-cream-dim leading-relaxed font-light">{body}</p>
            </motion.div>
          ))}
        </div>

        <GoldDivider />

        {/* Timeline */}
        <div className="my-20">
          <h2 className="font-display text-4xl text-cream font-light text-center mb-14">
            Línea de Tiempo
          </h2>
          <div className="relative">
            <div className="absolute left-[58px] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent" aria-hidden />
            <ul className="space-y-10">
              {MILESTONES.map((m, i) => (
                <motion.li
                  key={m.year}
                  initial={{opacity: 0, x: -30}}
                  whileInView={{opacity: 1, x: 0}}
                  viewport={{once: true}}
                  transition={{duration: 0.7, delay: i * 0.1}}
                  className="flex gap-8 items-start"
                >
                  <span className="font-display text-gold text-xl font-light w-14 text-right flex-shrink-0 pt-0.5">
                    {m.year}
                  </span>
                  <div className="flex-shrink-0 w-px-2 mt-2">
                    <div className="w-2.5 h-2.5 rounded-full border border-gold bg-obsidian mt-1" />
                  </div>
                  <p className="text-cream-dim font-light leading-relaxed pt-0.5">{m.event}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center mt-16">
          <Button as="link" to="/collections" variant="gold">
            Descubrir Nuestra Colección
          </Button>
        </div>
      </div>
    </div>
  );
}