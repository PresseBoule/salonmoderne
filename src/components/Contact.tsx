import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" ref={ref} style={{ width: '100%' }} className="bg-[#F5F1E8] py-32 lg:py-48">
      <div style={{ maxWidth: '80rem', marginLeft: 'auto', marginRight: 'auto' }} className="px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-32 text-center"
        >
          <div className="w-24 h-px bg-black mx-auto mb-12" />
          <h2 className="text-6xl md:text-8xl mb-8">
            CONTACT
          </h2>
          <p className="text-black/60 text-sm max-w-xl mx-auto">
            PRENEZ RENDEZ-VOUS POUR UNE EXPÉRIENCE UNIQUE
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-24">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-16"
          >
            <div className="space-y-12">
              <div className="flex gap-6">
                <MapPin className="flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl mb-2">ADRESSE</h3>
                  <p className="text-black/70">
                    123 Boulevard Haussmann
                    <br />
                    75008 Paris, France
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <Phone className="flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl mb-2">TÉLÉPHONE</h3>
                  <p className="text-black/70">+33 1 23 45 67 89</p>
                </div>
              </div>

              <div className="flex gap-6">
                <Mail className="flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl mb-2">EMAIL</h3>
                  <p className="text-black/70">contact@salonmoderne.fr</p>
                </div>
              </div>

              <div className="flex gap-6">
                <Clock className="flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl mb-2">HORAIRES</h3>
                  <p className="text-black/70">
                    Lun - Sam: 9h00 - 20h00
                    <br />
                    Dimanche: Fermé
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <form className="space-y-8">
              <div>
                <input
                  type="text"
                  placeholder="NOM COMPLET"
                  className="w-full px-8 py-7 bg-transparent border border-black/20 text-black placeholder:text-black/40 focus:border-black focus:outline-none transition-colors"
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="EMAIL"
                  className="w-full px-8 py-7 bg-transparent border border-black/20 text-black placeholder:text-black/40 focus:border-black focus:outline-none transition-colors"
                />
              </div>

              <div>
                <input
                  type="tel"
                  placeholder="TÉLÉPHONE"
                  className="w-full px-8 py-7 bg-transparent border border-black/20 text-black placeholder:text-black/40 focus:border-black focus:outline-none transition-colors"
                />
              </div>

              <div>
                <select
                  className="w-full px-8 py-7 bg-transparent border border-black/20 text-black/60 focus:border-black focus:outline-none transition-colors appearance-none"
                >
                  <option value="">SERVICE SOUHAITÉ</option>
                  <option value="coupe">Coupe</option>
                  <option value="coloration">Coloration</option>
                  <option value="soin">Soin</option>
                  <option value="styling">Styling</option>
                </select>
              </div>

              <div>
                <textarea
                  placeholder="MESSAGE"
                  rows={5}
                  className="w-full px-8 py-7 bg-transparent border border-black/20 text-black placeholder:text-black/40 focus:border-black focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full px-12 py-7 bg-black text-[#F5F1E8] text-sm hover:bg-black/80 transition-colors"
              >
                ENVOYER
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
