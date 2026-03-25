import { useStore } from '../../store';
import { ArrowRight, AlertTriangle, Clock, DollarSign, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';

export const SimulationDeck = () => {
    const activeDecision = useStore(state => state.activeDecision);
    const setDecision = useStore(state => state.setDecision);
    // In a real app the URL would be from env
    const API_URL = "http://localhost:8000";

    if (!activeDecision) return null;

    const handleApprove = async (option: any) => {
        try {
            await axios.post(`${API_URL}/decisions/${activeDecision.id}/approve`, {
                option_id: option.scenario_id
            }, {
                headers: { 'X-User-ID': 'supervisor-01' }
            });
            // Clear decision after approval
            setDecision(null);
        } catch (e) {
            console.error("Failed to approve", e);
        }
    };

    return (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-4xl px-4 z-10">
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
                {activeDecision.options.map((option, idx) => (
                    <div key={idx} className="bg-surface/90 border border-white/10 rounded-lg p-5 backdrop-blur-md shadow-2xl relative overflow-hidden group hover:border-primary/50 transition-colors">

                        {/* Ribbon for best option if it's the first one */}
                        {idx === 0 && (
                            <div className="absolute top-0 right-0 bg-green-500 text-black text-[10px] font-bold px-2 py-0.5 z-20">
                                RECOMMENDED (94%)
                            </div>
                        )}

                        <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                            {option.strategy_name}
                        </h3>

                        <div className="space-y-3 mb-6">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-400 flex items-center gap-1"><DollarSign size={14} /> Cost Impact</span>
                                <span className={option.cost_increase > 0 ? "text-red-400" : "text-green-400"}>
                                    +${option.cost_increase.toLocaleString()}
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-400 flex items-center gap-1"><Clock size={14} /> Delay</span>
                                <span className={option.estimated_delay_hours > 0 ? "text-yellow-400" : "text-gray-300"}>
                                    +{option.estimated_delay_hours}h
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-400 flex items-center gap-1"><AlertTriangle size={14} /> Risk Score</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-16 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full ${option.risk_score > 50 ? 'bg-red-500' : 'bg-green-500'}`}
                                            style={{ width: `${Math.min(option.risk_score, 100)}%` }}
                                        />
                                    </div>
                                    <span className="text-xs text-white">{option.risk_score}/100</span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => handleApprove(option)}
                            className="w-full py-2 bg-white/5 hover:bg-primary hover:text-white border border-white/20 rounded transition-all flex items-center justify-center gap-2 text-sm font-medium"
                        >
                            <CheckCircle size={16} />
                            AUTHORIZE ACTION
                        </button>
                    </div>
                ))}
            </motion.div>
        </div>
    );
};
