import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { SafeImage } from './GlobalComponents';
import { TicosoLogo } from './GlobalComponents';

interface WelcomeScreenProps {
  onComplete: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onComplete }) => {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  // Auto transition after progress completes (taking between 3.5 and 4.5 seconds to feel professional and steady)
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          handleEnter();
          return 100;
        }
        // Increment progress by small amounts (average 3.0% per 120ms tick, completing in ~4 seconds)
        const increment = Math.floor(Math.random() * 3) + 2; // 2, 3, or 4
        return Math.min(prev + increment, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  const handleEnter = () => {
    if (exiting) return;
    setExiting(true);
    // Give time for exit animation to complete
    setTimeout(() => {
      onComplete();
    }, 500);
  };

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
          className="fixed inset-0 z-[9999] bg-slate-950 text-white flex flex-col items-center justify-between overflow-hidden"
        >
          {/* Immersive Malawi-inspired Sunset and Horizon Layer */}
          <div className="absolute inset-0 z-0">
            <SafeImage
              src=""
              alt="Malawi Landscape Adaptation"
              className="w-full h-full object-cover object-center opacity-25 scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Warm, radiant color overlays (Golden hour, deep African sunset and emerald growth) */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/85 to-amber-950/40" />
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/50 via-transparent to-rose-950/30" />
            
            {/* Subtle organic movement of light circles in the background */}
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.12, 0.18, 0.12],
                x: [0, 40, 0],
                y: [0, -30, 0],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -left-12 top-1/4 w-96 h-96 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none"
            />
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.08, 0.14, 0.08],
                x: [0, -50, 0],
                y: [0, 40, 0],
              }}
              transition={{
                duration: 16,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -right-20 bottom-1/4 w-[450px] h-[450px] rounded-full bg-amber-500/15 blur-3xl pointer-events-none"
            />
          </div>

          {/* Top minimal status indicator */}
          <div className="relative z-10 w-full px-6 py-6 flex justify-between items-center max-w-7xl mx-auto">
            <span className="font-mono text-[9px] tracking-widest text-emerald-400 font-bold uppercase flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              TICOSO Portal Active
            </span>
            <span className="font-mono text-[9px] tracking-widest text-white/40 font-semibold uppercase">
              Nsanje • Malawi
            </span>
          </div>

          {/* Center Brand Block */}
          <div className="relative z-10 flex flex-col items-center justify-center max-w-2xl px-6 text-center space-y-8 flex-1">
            {/* Logo Emblem */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="relative p-3.5 sm:p-5 rounded-full bg-white shadow-2xl flex items-center justify-center border-4 sm:border-6 border-emerald-500/30"
            >
              <div className="absolute inset-0 bg-white rounded-full blur-2xl opacity-40 -z-10" />
              {/* Official brand logo tree with high-resolution circular text, red name and blue tagline */}
              <TicosoLogo className="w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 filter drop-shadow-md" />
            </motion.div>

            {/* Typography */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="space-y-1.5"
              >
                <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
                  TIPHEDZANE
                </h1>
                <p className="text-xs sm:text-sm font-mono text-emerald-400 tracking-widest uppercase font-bold">
                  Community Support Organisation
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.7 }}
                className="text-slate-300/95 font-sans font-medium text-base sm:text-lg tracking-wide max-w-md mx-auto italic"
              >
                "Empowering Communities. Transforming Lives."
              </motion.p>
            </div>

            {/* Elegant horizontal loading dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex items-center justify-center gap-2.5 pt-6"
            >
              <motion.span
                className="w-3 h-3 rounded-full bg-emerald-500"
                animate={{ scale: [0.75, 1.25, 0.75], opacity: [0.4, 1, 0.4] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0
                }}
              />
              <motion.span
                className="w-3 h-3 rounded-full bg-emerald-400"
                animate={{ scale: [0.75, 1.25, 0.75], opacity: [0.4, 1, 0.4] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.2
                }}
              />
              <motion.span
                className="w-3 h-3 rounded-full bg-emerald-300"
                animate={{ scale: [0.75, 1.25, 0.75], opacity: [0.4, 1, 0.4] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.4
                }}
              />
            </motion.div>
          </div>

          {/* Bottom Call to Action and Skip Button */}
          <div className="relative z-10 w-full px-6 py-10 flex flex-col items-center gap-4">
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.5 }}
              onClick={handleEnter}
              className="group relative flex items-center gap-2.5 bg-white text-slate-950 font-bold text-xs sm:text-sm px-7 py-3.5 rounded-2xl shadow-xl hover:shadow-emerald-500/10 hover:shadow-2xl cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              {/* Button ambient glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-amber-500 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity blur-md" />
              <span>Enter Website</span>
              <Icons.ArrowRight className="w-4 h-4 text-slate-700 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="text-[10px] text-slate-500 font-sans tracking-wide max-w-xs text-center"
            >
              Tiphedzane is a registered non-profit organization in southern Malawi.
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
