import { motion } from 'framer-motion';
import { CHRONOS_COLORS } from '@/data/colors';

const QUANTITY = 10;

export function LoadingScreen() {
  const translateZ = 350; // Distancia del centro del cilindro

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ 
        opacity: 0, 
        scale: 2, 
        filter: 'blur(40px)',
        transition: { duration: 1.2, ease: "easeInOut" } 
      }}
      className="carousel-wrapper"
    >
      <div className="relative flex items-center justify-center">
        {/* Título Central */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="absolute z-10 text-center pointer-events-none"
        >
          <h1 className="text-7xl font-black italic tracking-tighter text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.4)]">
            CHRONOS
          </h1>
          <motion.p 
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-slate-400 font-bold uppercase tracking-[0.8em] text-[10px] mt-4 ml-2"
          >
            Materializando Historia
          </motion.p>
        </motion.div>

        {/* Cilindro Rotatorio */}
        <motion.div 
          className="carousel-inner"
          initial={{ rotateX: -15, rotateY: 0 }}
          animate={{ rotateY: 360 }}
          transition={{ 
            rotateY: { duration: 20, repeat: Infinity, ease: "linear" },
            rotateX: { duration: 0 } 
          }}
          style={{ 
            perspective: '1200px',
            transformStyle: 'preserve-3d'
          }}
        >
          {CHRONOS_COLORS.map((color, i) => {
            const angle = (360 / QUANTITY) * i;
            
            return (
              <motion.div
                key={i}
                className="carousel-card"
                initial={{ 
                  opacity: 0,
                  x: Math.random() * 1000 - 500,
                  y: Math.random() * 1000 - 500,
                  z: Math.random() * 1000 - 500,
                  rotateY: angle + 180,
                  rotateX: Math.random() * 360
                }}
                animate={{ 
                  opacity: 1,
                  x: 0,
                  y: 0,
                  z: 0,
                  rotateY: angle,
                  rotateX: 0
                }}
                transition={{ 
                  delay: i * 0.1, 
                  duration: 2, 
                  ease: [0.23, 1, 0.32, 1] 
                }}
                style={{
                  '--color-card': color,
                  position: 'absolute',
                  transform: `rotateY(${angle}deg) translateZ(${translateZ}px)`
                } as any}
              >
                {/* Efecto de Flotación Independiente */}
                <motion.div
                  animate={{ 
                    y: [0, -10, 0],
                    rotateZ: [-1, 1, -1]
                  }}
                  transition={{ 
                    duration: 3 + Math.random() * 2, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  className="w-full h-full"
                >
                  <div className="w-full h-full bg-gradient-to-br from-white/5 to-transparent" />
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.div>
  );
}
