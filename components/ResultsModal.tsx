import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Share2, Flame, CheckCircle2, X } from 'lucide-react';

interface ResultsModalProps {
  isOpen: boolean;
  status: 'playing' | 'success' | 'error';
  streak: number;
  date: string;
}

export function ResultsModal({ isOpen, status, streak, date }: ResultsModalProps) {
  const [copied, setCopied] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Si el modal se vuelve a abrir (por ejemplo al siguiente día), resetear el estado dismiss
    if (isOpen) setIsDismissed(false);
  }, [isOpen]);

  const handleShare = () => {
    const isSuccess = status === 'success';
    const text = `⏳ CHRONOS - ${date}\n🔥 Racha: ${streak} días\n${isSuccess ? '🟩🟩🟩🟩🟩' : '🟥🟥🟥🟥🟥'}\n¡Juega en chronosgame.com!`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isSuccess = status === 'success';

  // Solo renderizar en el cliente y si está abierto y no descartado
  const modalContent = (
    <AnimatePresence>
      {isOpen && !isDismissed && (
        <motion.div
          key="modal-overlay"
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
            onClick={() => setIsDismissed(true)}
          />

          {/* Card del Modal */}
          <motion.div
            key="modal-card"
            initial={{ scale: 0.9, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 30, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-sm bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden"
          >
            {/* Decoración de fondo */}
            <div className={`absolute -top-24 -right-24 w-48 h-48 blur-[80px] rounded-full opacity-30 ${isSuccess ? 'bg-yellow-400' : 'bg-red-500'}`} />

            {/* Botón Cerrar */}
            <button 
              onClick={() => setIsDismissed(true)}
              className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors z-20"
            >
              <X size={24} />
            </button>

            <div className="flex flex-col items-center relative z-10">
              {/* Tag de Estado */}
              <div className={`px-4 py-1 rounded-full text-[10px] font-black mb-6 uppercase tracking-[0.2em] ${
                isSuccess ? 'bg-yellow-400 text-black' : 'bg-red-500/20 text-red-500 border border-red-500/30'
              }`}>
                {isSuccess ? '¡RETO COMPLETADO!' : 'CASI LO TIENES...'}
              </div>

              <h2 className="text-3xl font-black text-white text-center mb-2 italic tracking-tight">
                {isSuccess ? 'NI-VEL-AZO' : 'VUELVE MAÑANA'}
              </h2>
              <p className="text-slate-400 text-sm text-center mb-8 font-medium">
                {isSuccess 
                  ? 'Has ordenado los eventos perfectamente. ¡Historia viva!' 
                  : 'Hoy no ha podido ser, pero mañana hay una nueva oportunidad.'}
              </p>

              {/* Estadísticas */}
              <div className="flex gap-10 mb-10 w-full justify-center">
                <div className="flex flex-col items-center">
                  <div className="text-4xl font-black text-white flex items-center gap-2">
                    {streak} <Flame className={`${isSuccess ? 'text-orange-500 fill-orange-500' : 'text-slate-600 fill-slate-600'}`} size={32} />
                  </div>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mt-1">Racha Actual</p>
                </div>
              </div>

              {/* Acciones */}
              <div className="w-full space-y-3">
                <button
                  onClick={handleShare}
                  className={`w-full py-4 rounded-2xl font-black text-lg transition-all active:scale-95 flex items-center justify-center gap-3 shadow-xl ${
                    isSuccess 
                      ? 'bg-yellow-400 text-black hover:bg-yellow-300' 
                      : 'bg-slate-800 text-white hover:bg-slate-700'
                  }`}
                >
                  {copied ? (
                    <>
                      <CheckCircle2 size={24} />
                      ¡COPIADO!
                    </>
                  ) : (
                    <>
                      <Share2 size={24} />
                      COMPARTIR
                    </>
                  )}
                </button>
                
                <p className="text-center text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em] pt-2">
                  Próximo desafío: 00:00:00
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  // Usar Portal para renderizar fuera del flujo del juego y evitar conflictos de z-index
  if (!mounted) return null;
  return createPortal(modalContent, document.body);
}
