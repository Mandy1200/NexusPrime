import { useRef, useEffect } from 'react';
import { useStore } from '../../store';
import { Terminal, Activity, BrainCircuit } from 'lucide-react';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

export const AgentPanel = () => {
    const agentLogs = useStore((state) => state.agentLogs);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to top of list (assuming new items are added at top)
    // or logic to keep view relevant.

    return (
        <div className="flex flex-col h-full bg-surface border-l border-white/10 w-96 font-mono text-sm">
            <div className="p-4 border-b border-white/10 bg-background/50 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-primary font-bold">
                    <BrainCircuit size={18} />
                    AGENT NEURAL STREAM
                </h2>
                <div className="flex gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-xs text-gray-400">LIVE</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
                <AnimatePresence initial={false}>
                    {agentLogs.length === 0 && (
                        <div className="text-gray-500 text-center italic mt-10">Waiting for trigger from Monitor Agent...</div>
                    )}
                    {agentLogs.map((log, idx) => (
                        <motion.div
                            key={log.trace_id + idx}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3 }}
                            className={clsx(
                                "p-3 rounded border-l-2 bg-white/5",
                                log.status === 'active' && "border-blue-500",
                                log.status === 'success' && "border-green-500",
                                log.status === 'failed' && "border-red-500",
                                log.status === 'idle' && "border-gray-500"
                            )}
                        >
                            <div className="flex justify-between items-center mb-1">
                                <span className="font-bold text-xs text-secondary uppercase bg-white/5 px-1 rounded">
                                    {log.agent}
                                </span>
                                <span className="text-[10px] text-gray-500">
                                    {new Date().toLocaleTimeString()}
                                </span>
                            </div>
                            <p className="text-gray-300 leading-snug">
                                {log.message}
                            </p>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <div className="p-2 border-t border-white/10 text-[10px] text-gray-500 text-center">
                SYSTEM ID: NEXUS-PRIME-V1
            </div>
        </div>
    );
};
