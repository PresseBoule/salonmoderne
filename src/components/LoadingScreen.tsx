import { motion } from 'motion/react';

export function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 bg-[#F5F1E8] flex items-center justify-center"
    >
      <div className="relative w-full max-w-md px-8">
        {/* Formes organiques animées */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.svg
            width="300"
            height="300"
            viewBox="0 0 300 300"
            className="absolute"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Forme organique 1 */}
            <motion.path
              d="M150,50 C200,50 250,100 250,150 C250,200 200,250 150,250 C100,250 50,200 50,150 C50,100 100,50 150,50 Z"
              fill="none"
              stroke="black"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity }}
            />
            
            {/* Forme organique 2 */}
            <motion.ellipse
              cx="150"
              cy="150"
              rx="80"
              ry="100"
              fill="none"
              stroke="black"
              strokeWidth="2"
              opacity="0.3"
              initial={{ pathLength: 0, rotate: 0 }}
              animate={{ 
                pathLength: 1,
                rotate: 360
              }}
              transition={{ 
                pathLength: { duration: 2, ease: 'easeInOut', repeat: Infinity },
                rotate: { duration: 8, ease: 'linear', repeat: Infinity }
              }}
            />

            {/* Forme organique 3 - blob animé */}
            <motion.path
              d="M150,80 Q180,100 170,130 T150,180 Q120,160 130,130 T150,80 Z"
              fill="black"
              opacity="0.1"
              animate={{
                d: [
                  "M150,80 Q180,100 170,130 T150,180 Q120,160 130,130 T150,80 Z",
                  "M150,70 Q190,95 175,125 T150,175 Q110,155 125,125 T150,70 Z",
                  "M150,80 Q180,100 170,130 T150,180 Q120,160 130,130 T150,80 Z"
                ]
              }}
              transition={{
                duration: 3,
                ease: 'easeInOut',
                repeat: Infinity
              }}
            />
          </motion.svg>
        </div>

        {/* Texte de chargement */}
        <motion.div
          className="relative z-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h1 className="text-5xl mb-6 tracking-tight">
            SALON
          </h1>
          
          {/* Barre de progression minimaliste */}
          <div className="w-full h-0.5 bg-black/10 overflow-hidden">
            <motion.div
              className="h-full bg-black"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{
                duration: 1.5,
                ease: 'easeInOut',
                repeat: Infinity
              }}
            />
          </div>

          <motion.p
            className="mt-6 text-sm tracking-widest text-black/60"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{
              duration: 2,
              ease: 'easeInOut',
              repeat: Infinity
            }}
          >
            CHARGEMENT
          </motion.p>
        </motion.div>

        {/* Points de chargement animés */}
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-black rounded-full"
              animate={{
                y: [0, -10, 0],
                opacity: [0.3, 1, 0.3]
              }}
              transition={{
                duration: 1.5,
                ease: 'easeInOut',
                repeat: Infinity,
                delay: i * 0.2
              }}
            />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
