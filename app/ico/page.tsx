import Link from "next/link";
import ICOStatus from "@/components/ICOStatus";
import { ArrowRight, AlertTriangle } from "lucide-react";

export default function ICO() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-black mb-4 text-white">Initial Coin Offering (Round 1)</h1>
        <div className="inline-flex items-center gap-2 bg-yellow-500/10 text-yellow-500 px-4 py-2 rounded-full border border-yellow-500/20 text-sm backdrop-blur-sm">
            <AlertTriangle className="h-4 w-4" />
            <span>Optional Participation. Not an Investment.</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
            <ICOStatus />
            
            <div className="mt-8 text-center">
                <Link 
                    href="/dashboard"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-gold to-yellow-600 hover:to-yellow-500 text-black px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-gold/20 transform active:scale-95"
                >
                    Go to Dashboard to Participate <ArrowRight className="h-4 w-4" />
                </Link>
            </div>
        </div>

        <div className="space-y-6">
            <div className="glass-card p-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-3xl -z-10 group-hover:bg-gold/20 transition-colors" />
                <h3 className="text-xl font-bold mb-4 text-white">Round 1 Details</h3>
                <ul className="space-y-3 text-sm">
                    <li className="flex justify-between border-b border-white/10 pb-2">
                        <span className="text-gray-400">Price</span>
                        <span className="font-mono text-gold font-bold">$0.012 = 1 B21</span>
                    </li>
                    <li className="flex justify-between border-b border-white/10 pb-2">
                        <span className="text-gray-400">Allocation</span>
                        <span className="font-mono text-white">210,000 B21</span>
                    </li>
                    <li className="flex justify-between border-b border-white/10 pb-2">
                        <span className="text-gray-400">Hard Cap</span>
                        <span className="font-mono text-white">$2,520</span>
                    </li>
                     <li className="flex justify-between border-b border-white/10 pb-2">
                        <span className="text-gray-400">Mode</span>
                        <span className="font-mono text-white">Manual Distribution</span>
                    </li>
                </ul>
            </div>

            <div className="glass-panel p-6">
                 <h3 className="text-xl font-bold mb-4 text-white">Future Rounds</h3>
                 <p className="text-sm text-gray-400 mb-4">
                    Rounds 2 & 3 will be visual references on charts only. No hardcoded pricing. Market discovery takes priority.
                 </p>
            </div>
        </div>
      </div>

      <div className="mt-16 border-t border-white/10 pt-12">
        <h2 className="text-2xl font-bold mb-6 text-white">How Funds Are Used</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel p-6 hover:bg-white/5 transition-colors">
                <h4 className="font-bold text-lg mb-2 text-gold">Liquidity Injection</h4>
                <p className="text-sm text-gray-400">
                    100% of raised funds are used to add liquidity to the B21/MATIC pool on QuickSwap/Uniswap.
                </p>
            </div>
             <div className="glass-panel p-6 hover:bg-white/5 transition-colors">
                <h4 className="font-bold text-lg mb-2 text-gold">No Profit Taking</h4>
                <p className="text-sm text-gray-400">
                    The team does not take any profit from the ICO. Funds are strictly for ecosystem foundation.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
}
