"use client";

import { useState, useEffect } from "react";
import { CheckCircle, ExternalLink, RefreshCw, Clock, CheckCircle2 } from "lucide-react";
import { GOOGLE_SCRIPT_URL } from "@/lib/utils";

interface HistoryItem {
    date: string;
    wallet: string;
    usdt: number;
    tokens: number;
    txHash: string;
    status?: string;
}

export default function ParticipationHistory() {
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchHistory = async () => {
        try {
            setLoading(true);
            const response = await fetch(GOOGLE_SCRIPT_URL);
            const data = await response.json();
            
            if (data.history && Array.isArray(data.history)) {
                setHistory(data.history.map((item: any) => ({
                    ...item,
                    status: "PENDING" // Default to pending as it is manual distribution
                })));
            }
        } catch (error) {
            console.error("Failed to fetch history:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHistory();
        // Poll every 30 seconds
        const interval = setInterval(fetchHistory, 30000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="glass-card p-8">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-white">Recent Participations</h3>
                <button 
                    onClick={fetchHistory} 
                    disabled={loading}
                    className="p-2 glass-panel hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
                >
                    <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
                </button>
            </div>
            
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                {history.map((item, i) => (
                    <div key={i} className="glass-panel p-6 flex justify-between items-center group hover:bg-white/5 transition-all">
                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <span className="text-xl font-bold text-white">{parseFloat(item.tokens.toString()).toLocaleString()} B21</span>
                                <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded border flex items-center gap-1 ${
                                    item.status?.toLowerCase() === 'confirmed' 
                                    ? 'bg-green-500/10 text-green-400 border-green-500/20' 
                                    : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                                }`}>
                                    {item.status?.toLowerCase() === 'confirmed' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                                    {item.status}
                                </span>
                            </div>
                            <div className="text-sm text-gray-500 flex items-center gap-2">
                                <span>{parseFloat(item.usdt.toString()).toLocaleString('en-US')} USDT</span>
                                <span>•</span>
                                <span>{new Date(item.date).toLocaleDateString('en-US')}</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <a 
                                href={`https://polygonscan.com/tx/${item.txHash}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors justify-end group-hover:translate-x-1 duration-300"
                            >
                                View <ExternalLink className="w-3 h-3" />
                            </a>
                            <div className="text-xs text-gray-600 font-mono mt-1" title={item.wallet}>
                                {item.wallet.substring(0, 6)}...{item.wallet.substring(item.wallet.length - 4)}
                            </div>
                        </div>
                    </div>
                ))}
                
                {/* Empty State */}
                {!loading && history.length === 0 && (
                    <div className="text-center py-12 text-gray-500 glass-panel border-dashed">
                        No recent participation found. Be the first!
                    </div>
                )}

                {loading && history.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        Loading history...
                    </div>
                )}
            </div>
        </div>
    );
}
