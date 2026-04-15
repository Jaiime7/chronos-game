"use client";

import { useState, useEffect } from "react";
import { Reorder, motion, AnimatePresence } from "framer-motion";
import { getDailyChallenge, getDailySeed, Evento } from "@/data/dailyChallenge";
import { CHRONOS_COLORS } from "@/data/colors";
import { EventCard } from "@/components/EventCard";
import { ResultsModal } from "@/components/ResultsModal";
import { AdUnit } from "@/components/AdUnit";
import { RewardedModal } from "@/components/RewardedModal";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Flame } from "lucide-react";

interface GameStats {
  lastPlayedDate: string;
  streak: number;
  hasPlayedToday: boolean;
}

export default function ChronosGame() {
  // --- Estados de Juego ---
  const [items, setItems] = useState<Evento[]>([]);
  const [status, setStatus] = useState<"playing" | "success" | "error">("playing");
  const [revealed, setRevealed] = useState(false);
  const [stats, setStats] = useState<GameStats>({
    lastPlayedDate: "",
    streak: 0,
    hasPlayedToday: false,
  });
  
  // --- Estados de UI ---
  const [showRewarded, setShowRewarded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  // --- Inicialización ---
  useEffect(() => {
    setMounted(true);
    const today = getDailySeed();
    const savedStats = localStorage.getItem("chronos_stats");
    let currentStats: GameStats = { lastPlayedDate: "", streak: 0, hasPlayedToday: false };

    if (savedStats) {
      const parsed = JSON.parse(savedStats) as GameStats;
      const lastDate = new Date(parsed.lastPlayedDate);
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = `${yesterday.getFullYear()}-${yesterday.getMonth() + 1}-${yesterday.getDate()}`;

      // Si jugó hoy
      if (parsed.lastPlayedDate === today) {
        currentStats = parsed;
        if (parsed.hasPlayedToday) {
          setStatus("success");
          setRevealed(true);
        }
      } 
      // Si no jugó hoy, pero jugó ayer (mantener racha)
      else if (parsed.lastPlayedDate === yesterdayStr) {
        currentStats = { ...parsed, hasPlayedToday: false };
      }
      // Se rompió la racha
      else {
        currentStats = { lastPlayedDate: "", streak: 0, hasPlayedToday: false };
      }
    }

    setStats(currentStats);
    setItems(getDailyChallenge());

    // Temporizador para la pantalla de carga
    const timer = setTimeout(() => {
      setIsInitialLoading(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  // --- Lógica Principal ---
  const checkOrder = () => {
    const isCorrect = items.every((item, index) => {
      if (index === 0) return true;
      return item.anio >= items[index - 1].anio;
    });

    if (isCorrect) {
      handleWin();
    } else {
      handleLoss();
    }
  };

  const handleWin = () => {
    const today = getDailySeed();
    const newStats = {
      lastPlayedDate: today,
      streak: stats.streak + 1,
      hasPlayedToday: true,
    };
    
    setStatus("success");
    setRevealed(true);
    setStats(newStats);
    localStorage.setItem("chronos_stats", JSON.stringify(newStats));
  };

  const handleLoss = () => {
    setStatus("error");
    setTimeout(() => {
      setStatus("playing");
      setShowRewarded(true);
    }, 1500);
  };

  const onWatchRewarded = () => {
    // Simulación de racha salvada o intento extra
    setShowRewarded(false);
    setStatus("playing");
    // Podríamos dar una pista aquí, por ahora solo permitimos re-intentar
  };

  if (!mounted) return null;

  return (
    <AnimatePresence mode="wait">
      {isInitialLoading ? (
        <LoadingScreen key="loading" />
      ) : (
        <motion.main
          key="game"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="min-h-screen bg-slate-950 text-white flex flex-col items-center py-8 px-4 overflow-x-hidden"
        >
          {/* Header */}
          <motion.header 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <div className="flex items-center justify-center gap-2 mb-1">
              <h1 className="text-5xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-500">
                CHRONOS
              </h1>
              {stats.streak > 0 && (
                <div className="flex items-center gap-1 bg-orange-500/20 text-orange-500 px-3 py-1 rounded-full text-sm font-bold border border-orange-500/30">
                  {stats.streak} <Flame size={16} fill="currentColor" />
                </div>
              )}
            </div>
            <p className="text-slate-500 font-medium">
              Ordena los eventos del más antiguo al más reciente
            </p>
          </motion.header>

          {/* Game Area */}
          <div className="w-full max-w-md flex-1">
            <div className="flex flex-col items-center mb-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                className="text-[10px] font-black tracking-[0.3em] text-slate-400 flex flex-col items-center gap-1"
              >
                PASADO
                <div className="w-px h-4 bg-slate-800" />
              </motion.div>
            </div>

            <Reorder.Group
              axis="y"
              values={items}
              onReorder={setItems}
              className="space-y-3"
            >
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1, type: "spring", stiffness: 300, damping: 20 }}
                >
                  <EventCard
                    item={item}
                    status={status}
                    revealed={revealed}
                    disabled={stats.hasPlayedToday}
                    color={CHRONOS_COLORS[index % CHRONOS_COLORS.length]}
                  />
                </motion.div>
              ))}
            </Reorder.Group>

            <div className="flex flex-col items-center mt-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                className="text-[10px] font-black tracking-[0.3em] text-slate-400 flex flex-col items-center gap-1"
              >
                <div className="w-px h-4 bg-slate-800" />
                PRESENTE
              </motion.div>
            </div>

            {!stats.hasPlayedToday && (
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={checkOrder}
                className="w-full mt-10 bg-yellow-400 text-black py-5 rounded-2xl font-black text-xl shadow-[0_0_20px_rgba(250,204,21,0.3)] hover:shadow-[0_0_30px_rgba(250,204,21,0.5)] transition-all"
              >
                COMPROBAR
              </motion.button>
            )}
          </div>

          {/* Results Modal - Now a full-screen overlay */}
          <ResultsModal 
            isOpen={stats.hasPlayedToday} 
            status={status}
            streak={stats.streak} 
            date={getDailySeed()} 
          />

          {/* Ad Unit & Modals */}
          <div className="w-full mt-8 opacity-50 flex justify-center">
             <AdUnit />
          </div>

          <RewardedModal 
            isOpen={showRewarded} 
            onClose={() => setShowRewarded(false)} 
            onWatch={onWatchRewarded}
          />
        </motion.main>
      )}
    </AnimatePresence>
  );
}