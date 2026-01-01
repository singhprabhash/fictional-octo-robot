"use client";

import { useEventLoopStore } from "@/lib/store";
import { clsx } from "clsx";
import { motion } from "framer-motion";
import { RefreshCw } from "lucide-react";

export default function EventLoopSpinner() {
    const { steps, index } = useEventLoopStore();
    const step = steps[index - 1];

    let phase: "STACK" | "MICRO" | "MACRO" | "IDLE" = "IDLE";

    if (step) {
        if (step.type.includes("STACK") || step.type === "LOG") phase = "STACK";
        else if (step.type.includes("MICRO")) phase = "MICRO";
        else if (step.type.includes("MACRO")) phase = "MACRO";
    }
    if (step && step.type === "CHECK_MICROTASKS") phase = "MICRO";
    if (step && step.type === "CHECK_MACROTASKS") phase = "MACRO";
    if (index === 0) phase = "IDLE";

    return (
        <div className="flex flex-col items-center justify-center p-4">
            <div className="relative">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="text-slate-700"
                >
                    <RefreshCw size={120} strokeWidth={1} />
                </motion.div>

                <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Event Loop</span>
                </div>
            </div>

            <div className="mt-4 px-4 py-2 bg-slate-800 rounded-full border border-slate-700 shadow-lg">
                <span className={clsx(
                    "font-mono font-bold text-sm transition-colors",
                    phase === "STACK" && "text-blue-400",
                    phase === "MICRO" && "text-amber-400",
                    phase === "MACRO" && "text-emerald-400",
                    phase === "IDLE" && "text-slate-500"
                )}>
                    {phase === 'IDLE' ? 'IDLE' : `CHECKING ${phase}`}
                </span>
            </div>
        </div>
    )
}
