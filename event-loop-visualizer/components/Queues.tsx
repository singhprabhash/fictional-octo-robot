"use client";

import { useEventLoopStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Clock } from "lucide-react";

export default function Queues() {
  const { microtasks, macrotasks } = useEventLoopStore();

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Microtasks (Top Half) */}
      <div className="flex-1 flex flex-col min-h-0 bg-slate-800/50 rounded-lg p-2">
        <div className="flex items-center gap-2 mb-2 text-slate-300 px-1 shrink-0">
          <Zap className="text-amber-400" size={18} fill="currentColor" />
          <h3 className="font-semibold text-sm uppercase tracking-wider">Microtasks</h3>
        </div>

        <div className="flex-1 overflow-y-auto bg-slate-900/50 rounded-lg p-2 border border-slate-800 relative">
          <AnimatePresence mode="popLayout">
            {microtasks.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-slate-600 text-xs font-mono">
                Empty
              </div>
            )}
            {microtasks.map((task) => (
              <motion.div
                layout
                key={task.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="mb-2 p-2 bg-amber-500/10 border-l-4 border-amber-500 text-amber-100 rounded-r text-sm font-mono truncate"
              >
                {task.label}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Macrotasks (Bottom Half) */}
      <div className="flex-1 flex flex-col min-h-0 bg-slate-800/50 rounded-lg p-2">
        <div className="flex items-center gap-2 mb-2 text-slate-300 px-1 shrink-0">
          <Clock className="text-emerald-400" size={18} />
          <h3 className="font-semibold text-sm uppercase tracking-wider">Macrotasks</h3>
        </div>
        <div className="flex-1 overflow-y-auto bg-slate-900/50 rounded-lg p-2 border border-slate-800 relative">
          <AnimatePresence mode="popLayout">
            {macrotasks.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-slate-600 text-xs font-mono">
                Empty
              </div>
            )}
            {macrotasks.map((task) => (
              <motion.div
                layout
                key={task.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="mb-2 p-2 bg-emerald-500/10 border-l-4 border-emerald-500 text-emerald-100 rounded-r text-sm font-mono truncate"
              >
                {task.label}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}