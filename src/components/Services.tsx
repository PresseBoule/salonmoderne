import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { ServicesDialog } from './ServicesDialog';

const services = [
  {
    num: '01',
    title: 'COUPE',
    desc: 'Coupes sur-mesure adaptées à votre style et votre morphologie. Consultation personnalisée incluse.',
    price: '65€',
  },
  {
    num: '02',
    title: 'COLORATION',
    desc: 'Colorations végétales et techniques avancées. Balayage, ombré, et couleurs sur-mesure.',
    price: '95€',
  },
  {
    num: '03',
    title: 'SOIN',
    desc: 'Soins capillaires profonds avec produits premium. Revitalisation et nutrition intense.',
    price: '45€',
  },
  {
    num: '04',
    title: 'STYLING',
    desc: 'Coiffure événementielle et mise en pli professionnelle. Pour vos occasions spéciales.',
    price: '85€',
  },
];

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" ref={ref} style={{ width: '100%' }} className="bg-black py-32 lg:py-48">
      <div style={{ maxWidth: '80rem', marginLeft: 'auto', marginRight: 'auto' }} className="px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-32 text-center"
        >
          <div className="w-24 h-px bg-[#F5F1E8] mx-auto mb-12" />
          <h2 className="text-6xl md:text-8xl text-[#F5F1E8] mb-8">
            NOS
            <br />
            SERVICES
          </h2>
          <p className="text-[#F5F1E8]/60 text-sm max-w-xl mx-auto">
            UNE EXPERTISE AU SERVICE DE VOTRE BEAUTÉ
          </p>
        </motion.div>

        {/* Services list */}
        <div className="space-y-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group border-t border-[#F5F1E8]/10 hover:border-[#F5F1E8]/30 transition-colors"
            >
              <div className="py-16 grid grid-cols-12 gap-8 items-center cursor-pointer">
                {/* Number */}
                <div className="col-span-2 md:col-span-1">
                  <span className="text-[#F5F1E8]/20 text-xl group-hover:text-[#F5F1E8]/60 transition-colors">
                    {service.num}
                  </span>
                </div>

                {/* Title */}
                <div className="col-span-10 md:col-span-3">
                  <h3 className="text-3xl md:text-5xl text-[#F5F1E8]">
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="col-span-12 md:col-span-6">
                  <p className="text-[#F5F1E8]/70 text-base">
                    {service.desc}
                  </p>
                </div>

                {/* Price */}
                <div className="col-span-12 md:col-span-2 text-right">
                  <span className="text-3xl text-[#F5F1E8]">
                    {service.price}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-32"
        >
          <ServicesDialog>
            <button className="px-20 py-5 border border-[#F5F1E8]/30 text-[#F5F1E8] text-sm hover:bg-[#F5F1E8] hover:text-black transition-all">
              VOIR TOUS LES SERVICES
            </button>
          </ServicesDialog>
        </motion.div>
      </div>
    </section>
  );
}
