"use client";

import Link from "next/link";
import { LineChart, BookOpen, CheckCircle2 } from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative z-10 py-24 px-4">
        <div className="max-w-5xl mx-auto relative">
            
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gold/5 blur-[100px] rounded-full -z-10" />

            <div className="bg-gray-900/80 border border-gray-800 backdrop-blur-xl rounded-3xl p-8 md:p-16 text-center overflow-hidden relative">
                
                {/* Decoration */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-gold/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />

                <div className="inline-flex items-center gap-2 bg-gray-800/50 border border-gold/30 rounded-full px-4 py-1.5 mb-8">
                    <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                    <span className="text-xs font-bold text-gold">Market Discovered Price</span>
                </div>

                <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
                    Start Your Journey <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-white to-gold">
                        With Complete Transparency
                    </span>
                </h2>

                <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
                    Verify the contract, review the tokenomics, and understand the risks. No ICO. No Pre-sale. Just pure market dynamics.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                    <Link 
                        href="/market"
                        className="w-full sm:w-auto px-8 py-4 bg-gold hover:bg-yellow-600 text-black font-bold rounded-xl transition-all shadow-lg shadow-gold/20 flex items-center justify-center gap-2"
                    >
                        <LineChart className="w-5 h-5" />
                        View Live Market
                    </Link>
                    <Link 
                        href="/verify"
                        className="w-full sm:w-auto px-8 py-4 bg-transparent border border-gray-600 text-white hover:bg-white/5 font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                        <CheckCircle2 className="w-5 h-5" />
                        Verify Contract
                    </Link>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-bold text-gray-500">
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-gold" /> No Pre-Mine
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-gold" /> No ICO
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-gold" /> 100% Transparent
                    </div>
                </div>

            </div>
        </div>
    </section>
  );
}
