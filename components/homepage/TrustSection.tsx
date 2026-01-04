"use client";

import Link from "next/link";
import { ShieldCheck, Lock, FileText, BarChart2, ArrowRight, Info } from "lucide-react";

export default function TrustSection() {
  const items = [
    {
      icon: ShieldCheck,
      title: "Verified Smart Contract",
      desc: "Contract source code publicly verified on Polygonscan with full audit trail",
      link: "/verify",
      linkText: "View Contract",
      color: "text-gold"
    },
    {
      icon: Lock,
      title: "Locked Liquidity",
      desc: "LP tokens locked for 2 years with proof of lock transaction on-chain",
      link: "/verify",
      linkText: "Verify Lock",
      color: "text-gold"
    },
    {
      icon: FileText,
      title: "Public Wallets",
      desc: "All project wallets publicly disclosed with real-time balance tracking",
      link: "/transparency",
      linkText: "Track Wallets",
      color: "text-gold"
    },
    {
      icon: BarChart2,
      title: "Real-Time Data",
      desc: "Live market data from CoinGecko and DexScreener with no manipulation",
      link: "/market",
      linkText: "View Markets",
      color: "text-gold"
    }
  ];

  return (
    <section className="relative z-10 py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gray-900/50 border border-gold/20 rounded-full px-3 py-1 mb-6 backdrop-blur-sm">
                <ShieldCheck className="w-3 h-3 text-gold" />
                <span className="text-xs font-bold text-gold">Trust Through Transparency</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                Verify Everything
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
                Don't trust. Verify. Every claim we make is backed by on-chain proof and public documentation.
            </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {items.map((item, i) => (
                <div key={i} className="bg-gray-900/40 border border-gray-800 rounded-2xl p-8 hover:border-gold/30 transition-colors group">
                    <item.icon className={`w-8 h-8 ${item.color} mb-6`} />
                    <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-gray-400 text-sm mb-6 leading-relaxed">{item.desc}</p>
                    <Link href={item.link} className={`flex items-center gap-2 text-sm font-bold ${item.color} group-hover:underline`}>
                        {item.linkText} <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            ))}
        </div>

        {/* Bottom Banner */}
        <div className="bg-gray-900/30 border border-gray-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-md">
            <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <Info className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                    <h4 className="font-bold text-white mb-1">No Hidden Surprises</h4>
                    <p className="text-sm text-gray-400">Every wallet, every allocation, every transaction is public. We believe in radical transparency.</p>
                </div>
            </div>
            {/* Verify Button Removed as per request */}
        </div>

      </div>
    </section>
  );
}
