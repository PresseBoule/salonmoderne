import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Check } from 'lucide-react';
import { BookingDialog } from './BookingDialog';

const pricingTiers = [
  {
    name: 'ESSENTIEL',
    price: '120€',
    description: 'Pour un entretien régulier',
    features: [
      'Coupe personnalisée',
      'Lavage + Brushing',
      'Conseil personnalisé',
      'Produits premium inclus',
    ],
  },
  {
    name: 'PREMIUM',
    price: '240€',
    description: 'Transformation complète',
    features: [
      'Coupe personnalisée',
      'Coloration ou mèches',
      'Soin capillaire profond',
      'Styling inclus',
      'Consultation 30min',
      'Produits de maintien offerts',
    ],
    featured: true,
  },
  {
    name: 'LUXE',
    price: '380€',
    description: 'L\'expérience ultime',
    features: [
      'Tout du forfait Premium',
      'Massage du cuir chevelu',
      'Soins aux extraits rares',
      'Coiffure événementielle',
      'Suivi personnalisé 3 mois',
      'Kit de produits exclusifs',
    ],
  },
];

export function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="tarifs" ref={ref} style={{ width: '100%' }} className="bg-black py-32 lg:py-48">
      <div style={{ maxWidth: '80rem', marginLeft: 'auto', marginRight: 'auto' }} className="px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-40 text-center"
        >
          <div className="w-24 h-px bg-[#F5F1E8] mx-auto mb-12" />
          <h2 className="text-6xl md:text-8xl text-[#F5F1E8] mb-8">
            TARIFS
          </h2>
          <p className="text-[#F5F1E8]/60 text-sm max-w-xl mx-auto">
            DES FORFAITS ADAPTÉS À TOUS VOS BESOINS
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {pricingTiers.map((tier, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`border ${
                tier.featured
                  ? 'border-[#F5F1E8] bg-[#F5F1E8] text-black'
                  : 'border-[#F5F1E8]/20 text-[#F5F1E8]'
              } p-12 lg:p-16 relative`}
            >
              {tier.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1 bg-black text-[#F5F1E8] text-xs">
                  POPULAIRE
                </div>
              )}

              <div className="mb-16">
                <h3 className="text-3xl mb-6">{tier.name}</h3>
                <p className={`text-sm mb-8 ${tier.featured ? 'text-black/60' : 'text-[#F5F1E8]/60'}`}>
                  {tier.description}
                </p>
                <div className="text-5xl">{tier.price}</div>
              </div>

              <ul className="space-y-6 mb-16">
                {tier.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check
                      size={20}
                      className={`mt-1 flex-shrink-0 ${
                        tier.featured ? 'text-black' : 'text-[#F5F1E8]'
                      }`}
                    />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <BookingDialog defaultService={tier.name.toLowerCase()}>
                <button
                  className={`w-full px-12 py-7 text-sm transition-all ${
                    tier.featured
                      ? 'bg-black text-[#F5F1E8] hover:bg-black/80'
                      : 'border border-[#F5F1E8]/30 hover:bg-[#F5F1E8] hover:text-black'
                  }`}
                >
                  RÉSERVER
                </button>
              </BookingDialog>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
