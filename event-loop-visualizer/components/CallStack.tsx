"use client";

import { useEventLoopStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import { Layers } from "lucide-react";

export default function CallStack() {
  const stack = useEventLoopStore((state) => state.callStack);

  return (
    <div className="flex flex-col h-full bg-slate-800/50 rounded-lg p-2 gap-2">
      <div className="flex items-center gap-2 mb-1 text-slate-300 px-1">
        <Layers className="text-blue-500" size={18} />
        <h2 className="font-semibold text-sm uppercase tracking-wider">Call Stack</h2>
      </div>

      <div className="flex-1 flex flex-col-reverse overflow-y-auto px-1 py-2 gap-2 bg-slate-900/50 rounded-lg border border-slate-800 relative">
        <AnimatePresence mode="popLayout">
          {stack.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center text-slate-600 text-xs font-mono"
            >
              Stack Empty
            </motion.div>
          )}

          {stack.map((frame) => (
            <motion.div
              layout
              key={frame.id}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="p-3 bg-blue-600/20 border-l-4 border-blue-500 text-blue-100 rounded-r-md shadow-sm text-sm font-mono truncate"
            >
              {frame.label}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}