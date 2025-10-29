import { motion } from 'motion/react';
import { BookingDialog } from './BookingDialog';

export function Hero() {
  return (
    <section style={{ width: '100%' }} className="relative min-h-screen bg-[#F5F1E8] flex items-center justify-center overflow-hidden">
      {/* Animated floating bubbles */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Bubble 1 - Large floating */}
        <motion.div
          initial={{ scale: 0, x: 0, y: 0 }}
          animate={{ 
            scale: [0, 1, 1, 1],
            x: [0, 30, -20, 15, 0],
            y: [0, -40, 20, -30, 0],
          }}
          transition={{ 
            scale: { duration: 1, delay: 0.2 },
            x: { duration: 20, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 15, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-40 left-20 w-32 h-32 rounded-full bg-black opacity-80"
        />
        
        {/* Bubble 2 - Medium slow drift */}
        <motion.div
          initial={{ scale: 0, x: 0, y: 0 }}
          animate={{ 
            scale: [0, 1, 1, 1],
            x: [0, -50, 40, -30, 0],
            y: [0, 30, -50, 25, 0],
          }}
          transition={{ 
            scale: { duration: 1, delay: 0.4 },
            x: { duration: 25, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 18, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute bottom-60 right-32 w-48 h-48 rounded-full bg-black opacity-80"
        />
        
        {/* Bubble 3 - Small fast movement */}
        <motion.div
          initial={{ scale: 0, x: 0, y: 0 }}
          animate={{ 
            scale: [0, 1, 1, 1],
            x: [0, 20, -30, 25, 0],
            y: [0, -25, 15, -20, 0],
          }}
          transition={{ 
            scale: { duration: 1, delay: 0.6 },
            x: { duration: 12, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 10, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-1/2 right-20 w-24 h-24 rounded-full bg-black opacity-75"
        />
        
        {/* Bubble 4 - Extra small top left */}
        <motion.div
          initial={{ scale: 0, x: 0, y: 0 }}
          animate={{ 
            scale: [0, 1, 1, 1],
            x: [0, -15, 25, -10, 0],
            y: [0, 20, -15, 10, 0],
          }}
          transition={{ 
            scale: { duration: 1, delay: 0.8 },
            x: { duration: 16, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 14, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-1/3 left-1/4 w-16 h-16 rounded-full bg-black opacity-70"
        />
        
        {/* Bubble 5 - Medium bottom left */}
        <motion.div
          initial={{ scale: 0, x: 0, y: 0 }}
          animate={{ 
            scale: [0, 1, 1, 1],
            x: [0, 35, -25, 20, 0],
            y: [0, -30, 40, -20, 0],
          }}
          transition={{ 
            scale: { duration: 1, delay: 1 },
            x: { duration: 22, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 17, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute bottom-1/4 left-1/3 w-36 h-36 rounded-full bg-black opacity-70"
        />
        
        {/* Bubble 6 - Tiny top right */}
        <motion.div
          initial={{ scale: 0, x: 0, y: 0 }}
          animate={{ 
            scale: [0, 1, 1, 1],
            x: [0, -10, 15, -12, 0],
            y: [0, 15, -20, 10, 0],
          }}
          transition={{ 
            scale: { duration: 1, delay: 1.2 },
            x: { duration: 13, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 11, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-20 right-1/4 w-12 h-12 rounded-full bg-black opacity-60"
        />
      </div>

      {/* Content */}
      <div style={{ maxWidth: '80rem', marginLeft: 'auto', marginRight: 'auto' }} className="relative z-10 px-6 lg:px-12 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-block px-6 py-2 border border-black/20">
            <span className="text-xs">PARIS — SALON PREMIUM</span>
          </div>

          <h1 className="text-7xl md:text-9xl lg:text-[12rem] leading-none">
            SALON
            <br />
            MODERNE
          </h1>

          <p className="text-xl md:text-2xl text-black/70 max-w-2xl mx-auto">
            L'ART DE LA COIFFURE
            <br />
            RÉINVENTÉ POUR L'ÉLÉGANCE MODERNE
          </p>

          <BookingDialog>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-20 py-5 bg-black text-[#F5F1E8] text-sm mt-8"
            >
              PRENDRE RENDEZ-VOUS
            </motion.button>
          </BookingDialog>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <div className="w-px h-16 bg-black/20" />
      </motion.div>
    </section>
  );
}
