// app/routes/distribuidores.tsx
import {motion} from 'framer-motion';
import {Form, useActionData} from '@remix-run/react';
import {json, type ActionFunctionArgs} from '@shopify/remix-oxygen';
import {GoldDivider, GoldLabel} from '~/components/ui/GoldDivider';

export function meta() {
  return [
    {title: 'Distribuidores | Tequila Don Manuel Mendoza'},
    {name: 'description', content: 'Únete a la red exclusiva de distribuidores de Tequila Don Manuel Mendoza en México y el mundo.'},
  ];
}

export async function action({request}: ActionFunctionArgs) {
  const formData   = await request.formData();
  const empresa    = formData.get('empresa');
  const nombre     = formData.get('nombre');
  const email      = formData.get('email');
  const pais       = formData.get('pais');
  const mensaje    = formData.get('mensaje');

  if (!empresa || !nombre || !email || !pais) {
    return json({success: false, error: 'Por favor completa los campos requeridos.'});
  }

  // Integrar con CRM / email service aquí
  return json({success: true, error: null});
}

const BENEFICIOS = [
  {
    titulo: 'Exclusividad Territorial',
    desc:   'Acuerdos de distribución exclusiva por región, garantizando presencia premium sin competencia interna.',
  },
  {
    titulo: 'Material Punto de Venta',
    desc:   'Materiales de imagen de ultra lujo diseñados para destacar en los puntos de venta más exigentes.',
  },
  {
    titulo: 'Soporte Comercial',
    desc:   'Equipo dedicado de ventas y marketing que te acompaña en cada etapa del desarrollo de negocio.',
  },
  {
    titulo: 'Capacitaciones',
    desc:   'Visitas a la destilería, catas guiadas y certificaciones de producto para tu equipo de ventas.',
  },
];

const inputClass =
  'w-full bg-transparent border border-gold/20 text-cream placeholder-cream-dim font-light text-sm px-5 py-4 focus:outline-none focus:border-gold transition-colors duration-300';

export default function DistribuidoresPage() {
  const actionData = useActionData<typeof action>();

  return (
    <div className="pt-36 pb-24">
      {/* Hero */}
      <div className="bg-obsidian-100 py-20 mb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,rgba(201,168,76,0.07),transparent)]" />
        <motion.div
          initial={{opacity: 0, y: 30}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.9}}
          className="text-center relative"
        >
          <GoldLabel>Programa Exclusivo</GoldLabel>
          <h1 className="font-display text-[clamp(2.5rem,6vw,6rem)] text-cream font-light mt-4">
            Distribuidores
          </h1>
          <p className="text-cream-dim max-w-xl mx-auto mt-6 font-light leading-relaxed px-6">
            Forma parte de la red global de distribuidores de Tequila Don Manuel Mendoza
            y lleva la excelencia de Jalisco a los mercados más selectos del mundo.
          </p>
        </motion.div>
      </div>

      <div className="px-6 lg:px-12 max-w-[1200px] mx-auto">
        {/* Beneficios */}
        <motion.div
          initial={{opacity: 0}}
          whileInView={{opacity: 1}}
          viewport={{once: true}}
          transition={{duration: 0.8}}
          className="mb-24"
        >
          <h2 className="font-display text-4xl text-cream font-light text-center mb-14">
            Beneficios del Programa
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gold/10">
            {BENEFICIOS.map(({titulo, desc}, i) => (
              <motion.div
                key={titulo}
                initial={{opacity: 0, y: 30}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{duration: 0.7, delay: i * 0.1}}
                className="bg-obsidian p-10 group"
              >
                <div className="w-8 h-px bg-gold/40 mb-6 group-hover:w-12 transition-all duration-500" />
                <h3 className="font-display text-xl text-gold font-light mb-3">{titulo}</h3>
                <p className="text-cream-dim font-light leading-relaxed text-sm">{desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <GoldDivider />

        {/* Formulario */}
        <div className="mt-20 max-w-2xl mx-auto">
          <motion.div
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{duration: 0.9}}
          >
            <h2 className="font-display text-4xl text-cream font-light text-center mb-4">
              Solicitar Información
            </h2>
            <p className="text-cream-dim text-center mb-12 font-light text-sm">
              Completa el formulario y uno de nuestros representantes comerciales
              te contactará en un plazo de 48 horas hábiles.
            </p>

            {actionData?.success ? (
              <div className="border border-gold/30 p-12 text-center">
                <p className="font-display text-4xl text-gold font-light mb-3">Recibido</p>
                <p className="text-cream-dim font-light">
                  Hemos recibido tu solicitud. Nuestro equipo de distribución se pondrá
                  en contacto contigo muy pronto.
                </p>
              </div>
            ) : (
              <Form method="post" className="space-y-5">
                {actionData?.error && (
                  <p className="text-red-400 text-sm border border-red-400/20 px-4 py-3">
                    {actionData.error}
                  </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <input name="nombre"  type="text"  required placeholder="Nombre *"  className={inputClass} />
                  <input name="empresa" type="text"  required placeholder="Empresa *" className={inputClass} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <input name="email"   type="email" required placeholder="Email *"   className={inputClass} />
                  <input name="telefono" type="tel"          placeholder="Teléfono"   className={inputClass} />
                </div>
                <input  name="pais"    type="text"  required placeholder="País / Región *" className={inputClass} />
                <select name="volumen" className={`${inputClass} cursor-pointer`} defaultValue="">
                  <option value="" disabled>Volumen mensual estimado</option>
                  <option value="0-50">0 – 50 cajas</option>
                  <option value="50-200">50 – 200 cajas</option>
                  <option value="200-1000">200 – 1,000 cajas</option>
                  <option value="1000+">Más de 1,000 cajas</option>
                </select>
                <textarea
                  name="mensaje"
                  rows={5}
                  placeholder="Cuéntanos sobre tu negocio y cómo planeas distribuir Tequila Mendoza..."
                  className={`${inputClass} resize-none`}
                />
                <motion.button
                  type="submit"
                  whileHover={{scale: 1.01}}
                  whileTap={{scale: 0.99}}
                  className="w-full bg-gold text-obsidian tracking-luxury text-[11px] uppercase font-sans font-light py-4 hover:bg-gold-light transition-colors duration-300"
                >
                  Enviar Solicitud
                </motion.button>
              </Form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}