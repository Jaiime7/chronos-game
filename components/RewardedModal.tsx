import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';

interface RewardedModalProps {
  isOpen: boolean;
  onClose: () => void;
  onWatch: () => void;
}

export function RewardedModal({ isOpen, onClose, onWatch }: RewardedModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="rewarded-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ zIndex: 99999 }}
          className="fixed inset-0 flex items-center justify-center p-4"
        >
          {/* Backdrop con Blur intenso */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl"
            onClick={onClose}
          />

          <motion.div
            key="rewarded-card"
            initial={{ scale: 0.9, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 30, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative bg-slate-900 border border-slate-700 w-full max-w-sm rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-10"
          >
            {/* Decoración de fondo */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-yellow-400 blur-[80px] rounded-full opacity-20" />

            <div className="p-10 text-center relative z-10">
              <div className="w-20 h-20 bg-yellow-400/20 text-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(250,204,21,0.2)]">
                <Play className="fill-current" size={40} />
              </div>
              
              <h2 className="text-3xl font-black text-white mb-3 italic tracking-tight">¿Intento Extra?</h2>
              <p className="text-slate-400 mb-8 font-medium text-sm leading-relaxed">
                Mira un breve video para salvar tu racha y obtener una pista sobre el orden correcto de los eventos.
              </p>
              
              <div className="space-y-4">
                <button
                  onClick={onWatch}
                  className="w-full bg-yellow-400 text-black py-5 rounded-2xl font-black text-xl hover:bg-yellow-300 transition-all active:scale-95 flex items-center justify-center gap-3 shadow-xl"
                >
                  <Play size={24} fill="black" />
                  VER VIDEO
                </button>
                
                <button
                  onClick={onClose}
                  className="text-slate-500 text-sm font-bold uppercase tracking-widest hover:text-white transition-colors pt-2"
                >
                  No, reiniciar racha
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (!mounted) return null;
  return createPortal(modalContent, document.body);
}
