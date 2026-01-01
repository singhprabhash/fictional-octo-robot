"use client";

import { useEventLoopStore } from "@/lib/store";
import { generateSteps } from "@/lib/engine";
import { Play, StepForward, RotateCcw, Pause } from "lucide-react";
import clsx from "clsx";
import { useEffect, useState } from "react";

export default function Controls() {
  const { loadSteps, next, reset, code, steps, index, currentDescription } = useEventLoopStore();
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(2000); // Default 2s

  // Auto Play Effect
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        const { steps, index } = useEventLoopStore.getState();
        if (index >= steps.length) {
          setIsPlaying(false);
          return;
        }
        next();
      }, speed);
    }
    return () => clearInterval(interval);
  }, [isPlaying, next, speed]);

  const isRunning = steps.length > 0 && index < steps.length;
  const isFinished = steps.length > 0 && index >= steps.length;

  const handleRun = () => {
    try {
      const newSteps = generateSteps(code);
      loadSteps(newSteps);
      setIsPlaying(true);
    } catch (e) {
      alert("Failed to parse code");
    }
  };

  const togglePlay = () => {
    if (!steps.length) handleRun();
    else setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    reset();
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Controls Bar */}
      <div className="glass-panel p-4 flex flex-col gap-4 rounded-xl">
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <button
              className={clsx(
                "flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-all shadow-lg active:scale-95",
                isPlaying
                  ? "bg-amber-600 hover:bg-amber-500 text-white shadow-amber-900/20"
                  : "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/20"
              )}
              onClick={togglePlay}
              disabled={isFinished}
            >
              {isPlaying ? <><Pause size={18} /> Pause</> : <><Play size={18} fill="currentColor" /> Play</>}
            </button>

            <button
              className={clsx(
                "flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-all shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
                "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/20"
              )}
              onClick={() => { setIsPlaying(false); next(); }}
              disabled={(!isRunning && !isFinished && steps.length === 0) || isFinished}
            >
              <StepForward size={18} />
              Step
            </button>

            <button
              className={clsx(
                "flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-all shadow-lg active:scale-95",
                "bg-rose-600 hover:bg-rose-500 text-white shadow-rose-900/20"
              )}
              onClick={handleReset}
            >
              <RotateCcw size={18} />
              Reset
            </button>
          </div>

          <div className="text-slate-400 text-sm font-mono flex flex-col items-end">
            <span className="text-xs text-slate-500 uppercase">Status</span>
            {steps.length > 0 ? (
              isFinished ? <span className="text-emerald-400 font-bold">FINISHED</span> :
                <span className="text-blue-400 font-bold">STEP {index} / {steps.length}</span>
            ) : <span className="text-slate-500 font-bold">READY</span>}
          </div>
        </div>

        {/* Speed Control */}
        <div className="flex items-center gap-4 border-t border-slate-700/50 pt-3">
          <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Playback Speed</span>
          <input
            type="range"
            min="500"
            max="3000"
            step="100"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="flex-1 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
          <span className="text-xs font-mono text-blue-400 min-w-[60px] text-right">
            {(speed / 1000).toFixed(1)}s
          </span>
        </div>
      </div>

      {/* Narrative Box */}
      <div className="glass-panel p-4 rounded-xl min-h-[80px] flex flex-col justify-center border-l-4 border-l-blue-500 bg-slate-800/80">
        <h4 className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-1 flex items-center gap-2">
          Explanation
        </h4>
        <p className="text-slate-200 text-sm leading-relaxed animate-in fade-in slide-in-from-left-1 duration-300">
          {currentDescription}
        </p>
      </div>
    </div>
  )
}