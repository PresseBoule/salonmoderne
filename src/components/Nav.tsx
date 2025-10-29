import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav style={{ width: '100%' }} className="fixed top-0 left-0 right-0 z-50 bg-[#F5F1E8]/95 backdrop-blur-sm border-b border-black/10">
      <div style={{ maxWidth: '80rem', marginLeft: 'auto', marginRight: 'auto' }} className="px-6 lg:px-12 py-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="text-2xl tracking-tight">
            COIFFURE
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-12">
            <a href="#services" className="text-sm hover:opacity-60 transition-opacity">
              SERVICES
            </a>
            <a href="#galerie" className="text-sm hover:opacity-60 transition-opacity">
              GALERIE
            </a>
            <a href="#tarifs" className="text-sm hover:opacity-60 transition-opacity">
              TARIFS
            </a>
            <a href="#contact" className="px-14 py-4 bg-black text-[#F5F1E8] text-sm hover:bg-black/80 transition-colors">
              RÉSERVER
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="md:hidden pt-6 space-y-4"
          >
            <a href="#services" className="block text-sm">SERVICES</a>
            <a href="#galerie" className="block text-sm">GALERIE</a>
            <a href="#tarifs" className="block text-sm">TARIFS</a>
            <a href="#contact" className="block px-14 py-4 bg-black text-[#F5F1E8] text-sm text-center">
              RÉSERVER
            </a>
          </motion.div>
        )}
      </div>
    </nav>
  );
}
