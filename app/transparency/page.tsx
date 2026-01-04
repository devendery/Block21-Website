import type { Metadata } from 'next';
import { ShieldCheck, Wallet, Lock, Activity, Users, FileText, PieChart } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';

export const metadata: Metadata = {
  title: 'Transparency - Block21',
  description: 'Verified wallet allocations and contract permissions for Block21.',
};

const ALLOCATION = [
  { category: "Liquidity Pool", amount: "420,000", percent: "20%" },
  { category: "Treasury", amount: "840,000", percent: "40%" },
  { category: "Ecosystem & Rewards", amount: "210,000", percent: "10%" },
  { category: "Founder (Cold Wallet)", amount: "210,000", percent: "10%" },
  { category: "Team (Cold Wallet)", amount: "105,000", percent: "5%" },
  { category: "Strategic Reserve", amount: "105,000", percent: "5%" },
  { category: "Public Sale / Future Initiatives", amount: "210,000", percent: "10%" },
];

const WALLETS = [
  {
    name: "Treasury & Operations",
    address: "0x3e71f6AaDF8D6c79F7dac9F11AAB9Bfe4beA8233",
    purpose: "Operational costs, partnerships, and ecosystem growth.",
    allocation: "40%",
    status: "Active"
  },
  {
    name: "Event / ICO Contract",
    address: "0x9e885a4b54a04c8311e8c480f89c0e92cc0a1db2",
    purpose: "Token distribution and sale management.",
    allocation: "N/A",
    status: "Active"
  },
  {
    name: "Liquidity Pool",
    address: "0x0227b2341debcbb8462729d52b0dc9003250db50",
    purpose: "DEX Liquidity (Locked).",
    allocation: "20%",
    status: "Locked"
  },
  {
    name: "Ecosystem & Reward",
    address: "0x32139484596761c7D224e8650A7A80DDc221b170",
    purpose: "Community rewards, staking incentives (if applicable), and grants.",
    allocation: "Rewards",
    status: "Active"
  },
  {
    name: "Testing Wallet",
    address: "0xBBA9BEEB5c817354D1B988Ddd72C4B927B2aB96a",
    purpose: "Contract testing and verification.",
    allocation: "Minimal",
    status: "Active"
  },
  {
    name: "Strategic Reserve",
    address: "0x47eb3893CbC913F8447C6b5E39A0081228F8D7AE",
    purpose: "Long-term reserve for emergency or strategic opportunities.",
    allocation: "Reserve",
    status: "Cold Storage"
  },
  {
    name: "Team Cold Wallet",
    address: "0xb83559A870C8a519A6Ca0c678Fdaa99c5e140333",
    purpose: "Long-term team allocation (vested).",
    allocation: "Team",
    status: "Cold Storage"
  },
  {
    name: "Founder Cold Wallet",
    address: "0x82D53623c4F52d7c5f88723377f8c9F11E4183ec",
    purpose: "Founder allocation (vested).",
    allocation: "Founder",
    status: "Cold Storage"
  }
];

export default function TransparencyPage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 bg-gray-900/50 border border-gray-800 rounded-full px-4 py-1 mb-6">
            <ShieldCheck className="w-4 h-4 text-green-500" />
            <span className="text-sm text-gray-400">Verified On-Chain Data</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6">
            Transparency <span className="text-gold">Report</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            We believe in complete openness. Every wallet, every transaction, and every allocation is public and verifiable on the Polygon network.
          </p>
        </div>

        {/* Wallet Table */}
        <div className="glass-card rounded-2xl overflow-hidden mb-16 shadow-2xl relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
          <div className="p-6 border-b border-white/10 bg-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 backdrop-blur-md">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gold/10 text-gold">
                <Wallet className="w-6 h-6" />
              </div>
              Official Wallets
            </h2>
            <a 
              href="https://polygonscan.com/token/0xYourTokenAddress" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-gold hover:text-white transition-colors flex items-center gap-2 font-medium px-4 py-2 rounded-lg hover:bg-white/5 border border-transparent hover:border-white/10"
            >
              View on Polygonscan <Activity className="w-4 h-4" />
            </a>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="p-4 text-xs font-bold text-gold/80 uppercase tracking-wider">Wallet Name</th>
                  <th className="p-4 text-xs font-bold text-gold/80 uppercase tracking-wider">Address</th>
                  <th className="p-4 text-xs font-bold text-gold/80 uppercase tracking-wider">Purpose</th>
                  <th className="p-4 text-xs font-bold text-gold/80 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {WALLETS.map((wallet, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition-colors group">
                    <td className="p-4">
                      <div className="font-bold text-white group-hover:text-gold transition-colors">{wallet.name}</div>
                      <div className="text-xs text-gray-400 mt-1">{wallet.allocation}</div>
                    </td>
                    <td className="p-4 font-mono text-sm text-gray-400 group-hover:text-white transition-colors">
                      <span className="break-all">{wallet.address}</span>
                    </td>
                    <td className="p-4 text-sm text-gray-300 max-w-xs">{wallet.purpose}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                        wallet.status === 'Active' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                      }`}>
                        {wallet.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Supply Allocation Overview */}
        <div className="glass-card rounded-2xl overflow-hidden mb-16 shadow-2xl relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-[80px] pointer-events-none" />
            <div className="p-6 border-b border-white/10 bg-white/5 backdrop-blur-md">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gold/10 text-gold">
                        <PieChart className="w-6 h-6" />
                    </div>
                    Supply Allocation Overview
                </h2>
            </div>
            
            <div className="overflow-x-auto relative z-10">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-white/5 border-b border-white/10">
                            <th className="p-4 text-gold/80 font-medium uppercase text-xs tracking-wider">Category</th>
                            <th className="p-4 text-gold/80 font-medium uppercase text-xs tracking-wider">Amount (B21)</th>
                            <th className="p-4 text-gold/80 font-medium uppercase text-xs tracking-wider">% of Supply</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {ALLOCATION.map((item, i) => (
                            <tr key={i} className="hover:bg-white/5 transition-colors group">
                                <td className="p-4 text-white font-medium group-hover:text-gold transition-colors">{item.category}</td>
                                <td className="p-4 text-gray-300 font-mono">{item.amount}</td>
                                <td className="p-4 text-gold font-bold">{item.percent}</td>
                            </tr>
                        ))}
                         <tr className="bg-gold/10 border-t-2 border-gold/20">
                            <td className="p-4 text-white font-black uppercase tracking-wider">Total</td>
                            <td className="p-4 text-white font-black font-mono">2,100,000</td>
                            <td className="p-4 text-white font-black">100%</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        {/* Permissions / Security */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card rounded-2xl p-8 hover:border-red-500/30 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-red-500/20">
                    <Lock className="w-7 h-7 text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    What We <span className="text-red-500">Cannot</span> Do
                </h3>
                <ul className="space-y-4">
                    <li className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5 group-hover:border-red-500/20 transition-colors">
                        <span className="text-red-500 font-bold mt-0.5">✕</span>
                        <span className="text-gray-300 text-sm">We cannot mint new tokens (Fixed Supply).</span>
                    </li>
                    <li className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5 group-hover:border-red-500/20 transition-colors">
                        <span className="text-red-500 font-bold mt-0.5">✕</span>
                        <span className="text-gray-300 text-sm">We cannot pause trading or blacklist addresses.</span>
                    </li>
                    <li className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5 group-hover:border-red-500/20 transition-colors">
                        <span className="text-red-500 font-bold mt-0.5">✕</span>
                        <span className="text-gray-300 text-sm">We cannot access user funds or reverse transactions.</span>
                    </li>
                    <li className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5 group-hover:border-red-500/20 transition-colors">
                        <span className="text-red-500 font-bold mt-0.5">✕</span>
                        <span className="text-gray-300 text-sm">We cannot increase fees beyond hard-coded limits.</span>
                    </li>
                </ul>
            </div>

            <div className="glass-card rounded-2xl p-8 hover:border-green-500/30 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-green-500/20">
                    <FileText className="w-7 h-7 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    Contract <span className="text-green-500">Facts</span>
                </h3>
                <ul className="space-y-4">
                    <li className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5 group-hover:border-green-500/20 transition-colors">
                        <span className="text-green-500 font-bold mt-0.5">✓</span>
                        <span className="text-gray-300 text-sm">Total Supply is strictly fixed at 2,100,000 B21.</span>
                    </li>
                    <li className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5 group-hover:border-green-500/20 transition-colors">
                        <span className="text-green-500 font-bold mt-0.5">✓</span>
                        <span className="text-gray-300 text-sm">Liquidity is locked and verified.</span>
                    </li>
                    <li className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5 group-hover:border-green-500/20 transition-colors">
                        <span className="text-green-500 font-bold mt-0.5">✓</span>
                        <span className="text-gray-300 text-sm">Smart Contract source code is verified on Polygonscan.</span>
                    </li>
                    <li className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5 group-hover:border-green-500/20 transition-colors">
                        <span className="text-green-500 font-bold mt-0.5">✓</span>
                        <span className="text-gray-300 text-sm">Sell tax (0.17% to 2%) is automatically routed to Treasury & Rewards.</span>
                    </li>
                </ul>
            </div>
        </div>

        {/* Liquidity Note */}
        <div className="mt-8 glass-panel border-l-4 border-l-blue-500 p-6 rounded-r-xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
             <div className="flex items-start gap-4 relative z-10">
                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                    <Icon name="InfoIcon" className="w-6 h-6" />
                </div>
                <div>
                    <h4 className="font-bold text-white mb-2 text-lg">Liquidity Note</h4>
                    <p className="text-gray-300 leading-relaxed">
                        Liquidity will be added subsequently, according to demand, and gradually to ensure market stability.
                    </p>
                </div>
             </div>
        </div>

      </div>
    </div>
  );
}
