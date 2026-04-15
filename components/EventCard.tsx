import React from 'react';
import { Reorder, motion, AnimatePresence, useDragControls } from 'framer-motion';
import { Evento } from '@/data/dailyChallenge';
import { GripVertical } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface EventCardProps {
  item: Evento;
  status: 'playing' | 'success' | 'error';
  revealed: boolean;
  disabled?: boolean;
  color: string;
}

export function EventCard({ item, status, revealed, disabled, color }: EventCardProps) {
  const dragControls = useDragControls();
  const trackers = Array.from({ length: 25 }, (_, i) => `tr-${i + 1}`);

  return (
    <Reorder.Item
      value={item}
      drag={disabled ? false : "y"}
      dragListener={false}
      dragControls={dragControls}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileDrag={{ 
        scale: 1.02,
        zIndex: 50 
      }}
      className={cn(
        "relative w-full select-none",
        status === 'error' && "animate-shake"
      )}
      style={{ '--color-card': color } as any}
    >
      <div className="card-container noselect">
        {/* Drag Handle - Situa por encima de los trackers (z-300) */}
        {!disabled && (
          <div 
            onPointerDown={(e) => dragControls.start(e)}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-[300] cursor-grab active:cursor-grabbing p-2 text-white/50 hover:text-white transition-colors"
          >
            <GripVertical size={24} />
          </div>
        )}

        <div className="card-canvas">
          {trackers.map((tr) => (
            <div key={tr} className={cn("tracker", tr)} />
          ))}
          
          <div className={cn(
            "card-inner",
            status === 'success' && "!border-green-400 !bg-gradient-to-br !from-green-600 !to-emerald-900 shadow-[0_0_20px_rgba(34,197,94,0.3)]",
            status === 'error' && "!border-red-500 !bg-gradient-to-br !from-red-600 !to-rose-900 shadow-[0_0_20px_rgba(239,68,68,0.3)]"
          )}>
            <div className="card-prompt">
              {revealed ? "AÑO REVELADO" : "DRAG HANDLE →"}
            </div>
            
            <div className="card-title pl-10">
              {item.texto}
            </div>

            <div className="card-subtitle">
              <AnimatePresence mode="wait">
                {revealed ? (
                  <motion.span
                    key="year"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-2xl font-black text-yellow-400 drop-shadow-md"
                  >
                    {item.anio}
                  </motion.span>
                ) : (
                  <span key="placeholder" className="opacity-50">HISTORIA VIVA</span>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </Reorder.Item>
  );
}
