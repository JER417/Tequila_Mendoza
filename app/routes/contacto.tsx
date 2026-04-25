// app/routes/contacto.tsx
import {json, type ActionFunctionArgs} from '@shopify/remix-oxygen';
import {useActionData, Form} from '@remix-run/react';
import {motion} from 'framer-motion';
import {GoldDivider, GoldLabel} from '~/components/ui/GoldDivider';

export function meta() {
  return [{title: 'Contacto | Tequila Don Manuel Mendoza'}];
}

export async function action({request}: ActionFunctionArgs) {
  const formData = await request.formData();
  const nombre  = formData.get('nombre');
  const email   = formData.get('email');
  const mensaje = formData.get('mensaje');

  // Aquí integrar tu servicio de email (Resend, SendGrid, etc.)
  // Por ahora retornamos éxito como ejemplo.
  if (!nombre || !email || !mensaje) {
    return json({success: false, error: 'Por favor completa todos los campos.'});
  }

  return json({success: true, error: null});
}

const inputClass =
  'w-full bg-transparent border border-gold/20 text-cream placeholder-cream-dim font-light text-sm px-5 py-4 focus:outline-none focus:border-gold transition-colors duration-300';

export default function ContactoPage() {
  const actionData = useActionData<typeof action>();

  return (
    <div className="pt-36 pb-24 px-6 lg:px-12 max-w-[1200px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        {/* Left */}
        <motion.div
          initial={{opacity: 0, x: -30}}
          animate={{opacity: 1, x: 0}}
          transition={{duration: 0.9, ease: [0.22, 1, 0.36, 1]}}
        >
          <GoldLabel>Estamos para atenderte</GoldLabel>
          <h1 className="font-display text-[clamp(2.5rem,5vw,5rem)] text-cream font-light leading-tight mt-4 mb-8">
            Contacto
          </h1>
          <GoldDivider className="mb-8" />
          <p className="text-cream-dim font-light leading-relaxed mb-10">
            Ya sea para consultas sobre nuestros productos, pedidos especiales o
            alianzas comerciales, el equipo de Tequila Mendoza está disponible
            para acompañarte.
          </p>

          {/* Info blocks */}
          {[
            {icon: '✉', label: 'Email', value: 'contacto@tequilaMendoza.com'},
            {icon: '☎', label: 'Teléfono', value: '+52 (33) 0000-0000'},
            {icon: '⌖', label: 'Dirección', value: 'Arandas, Jalisco, México'},
          ].map(({icon, label, value}) => (
            <div key={label} className="flex gap-4 mb-6">
              <span className="text-gold mt-0.5 text-lg">{icon}</span>
              <div>
                <p className="text-gold text-[10px] tracking-luxury mb-1">{label}</p>
                <p className="text-cream-muted font-light text-sm">{value}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{opacity: 0, x: 30}}
          animate={{opacity: 1, x: 0}}
          transition={{duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15}}
        >
          {actionData?.success ? (
            <div className="border border-gold/30 p-10 text-center">
              <p className="font-display text-3xl text-gold font-light mb-3">Gracias</p>
              <p className="text-cream-dim font-light">Tu mensaje ha sido recibido. Te contactaremos en breve.</p>
            </div>
          ) : (
            <Form method="post" className="space-y-5">
              {actionData?.error && (
                <p className="text-red-400 text-sm font-light border border-red-400/20 px-4 py-3">
                  {actionData.error}
                </p>
              )}
              <input
                name="nombre"
                type="text"
                required
                placeholder="Nombre completo"
                className={inputClass}
              />
              <input
                name="email"
                type="email"
                required
                placeholder="Correo electrónico"
                className={inputClass}
              />
              <input
                name="asunto"
                type="text"
                placeholder="Asunto"
                className={inputClass}
              />
              <textarea
                name="mensaje"
                required
                rows={6}
                placeholder="Tu mensaje..."
                className={`${inputClass} resize-none`}
              />
              <motion.button
                type="submit"
                whileHover={{scale: 1.01}}
                whileTap={{scale: 0.99}}
                className="w-full bg-gold text-obsidian tracking-luxury text-[11px] uppercase font-sans font-light py-4 hover:bg-gold-light transition-colors duration-300"
              >
                Enviar Mensaje
              </motion.button>
            </Form>
          )}
        </motion.div>
      </div>
    </div>
  );
}