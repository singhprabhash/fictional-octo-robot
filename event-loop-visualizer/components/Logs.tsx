"use client";

import { useEventLoopStore } from "@/lib/store";
import { Terminal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Logs() {
  const logs = useEventLoopStore((state) => state.logs);

  return (
    <div className="glass-panel p-4 rounded-xl flex flex-col h-[200px] mt-6">
      <div className="flex items-center gap-2 mb-2 text-slate-300 border-b border-slate-700 pb-2">
        <Terminal size={18} />
        <h2 className="font-semibold text-sm uppercase tracking-wider">Console Output</h2>
      </div>
      <div className="flex-1 overflow-y-auto font-mono text-sm p-2">
        <AnimatePresence>
          {logs.length === 0 && <div className="text-slate-600 italic">No output...</div>}

          {logs.map((log, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-1 text-slate-300 flex"
            >
              <span className="text-slate-600 mr-2 opacity-50">&gt;</span>
              {log}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}