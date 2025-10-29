import { Instagram, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer style={{ width: '100%' }} className="bg-black border-t border-[#F5F1E8]/10">
      <div style={{ maxWidth: '80rem', marginLeft: 'auto', marginRight: 'auto' }} className="px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-3xl text-[#F5F1E8] mb-6">COIFFURE</h3>
            <p className="text-[#F5F1E8]/60 text-sm leading-relaxed">
              L'art de la coiffure réinventé depuis 2025
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-[#F5F1E8] text-sm mb-6">NAVIGATION</h4>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-[#F5F1E8]/60 text-sm hover:text-[#F5F1E8] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#galerie" className="text-[#F5F1E8]/60 text-sm hover:text-[#F5F1E8] transition-colors">
                  Galerie
                </a>
              </li>
              <li>
                <a href="#tarifs" className="text-[#F5F1E8]/60 text-sm hover:text-[#F5F1E8] transition-colors">
                  Tarifs
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#F5F1E8]/60 text-sm hover:text-[#F5F1E8] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-[#F5F1E8] text-sm mb-6">SUIVEZ-NOUS</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 border border-[#F5F1E8]/20 flex items-center justify-center hover:border-[#F5F1E8] hover:bg-[#F5F1E8] hover:text-black transition-all"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 border border-[#F5F1E8]/20 flex items-center justify-center hover:border-[#F5F1E8] hover:bg-[#F5F1E8] hover:text-black transition-all"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-[#F5F1E8]/10">
          <p className="text-[#F5F1E8]/40 text-xs text-center">
            © 2025 Salon Moderne. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
