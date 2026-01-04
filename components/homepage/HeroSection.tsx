"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, BarChart3, Lock, ShieldCheck, Info, TrendingUp } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
      
      {/* Text Content */}
      <div className="flex-1 text-center lg:text-left pt-10 lg:pt-0">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass-panel px-4 py-1.5 mb-8 hover:bg-white/10 transition-colors cursor-default shadow-[0_0_15px_rgba(212,175,55,0.1)]">
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-gold to-yellow-700 flex items-center justify-center shadow-lg">
                <span className="text-white text-[10px] font-bold">✕</span>
            </div>
            <span className="text-sm font-semibold tracking-wide text-gray-200">No ICO. No Pre-Sale. Pure Market Launch.</span>
        </div>

        <h1 className="text-4xl lg:text-6xl font-black tracking-tight text-white mb-6 leading-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FFD700] via-[#F8F8FF] to-[#B87333] drop-shadow-[0_2px_10px_rgba(212,175,55,0.3)]">
            Block21 (<span className="inline-flex items-center relative mx-1">
              <span className="relative z-10 text-[#FFD700] text-5xl lg:text-7xl drop-shadow-[0_0_15px_rgba(212,175,55,0.6)]">B</span>
              <span className="absolute inset-0 flex items-center justify-center pointer-events-none gap-[3px]">
                <span className="w-[2px] h-[80%] bg-[#FFD700]/80 rounded-full blur-[0.5px]"></span>
                <span className="w-[2px] h-[80%] bg-[#FFD700]/80 rounded-full blur-[0.5px]"></span>
              </span>
            </span>21)
          </span> <br />
          
          <span className="block mt-2 text-2xl lg:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-slate-300 via-white to-slate-300 font-bold tracking-wide drop-shadow-md">
            Time Value
          </span>
        </h1>

        <p className="text-base lg:text-lg text-gray-300 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light tracking-wide">
          A fixed-supply digital asset built on Polygon. <br className="hidden lg:block" />
          <strong className="text-white font-medium">2,100,000 Total Supply.</strong> 0% Buy/Transfer Fee. <br />
          Complete transparency. No hype. Just code.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-10 max-w-lg mx-auto lg:mx-0">
            <div className="glass-card p-5 text-center lg:text-left hover:border-gold/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.1)] group">
                <div className="flex items-center justify-center lg:justify-start gap-2 text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2 group-hover:text-gold transition-colors">
                    Total Supply <Lock className="w-3 h-3" />
                </div>
                <div className="text-3xl font-black text-white group-hover:scale-105 transition-transform origin-left">2,100,000</div>
                <div className="text-[10px] font-bold text-gold/80 mt-1 uppercase tracking-widest">Fixed Forever</div>
            </div>
            <div className="glass-card p-5 text-center lg:text-left hover:border-green-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,197,94,0.1)] group">
                <div className="flex items-center justify-center lg:justify-start gap-2 text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2 group-hover:text-green-400 transition-colors">
                    Launch Type <ShieldCheck className="w-3 h-3" />
                </div>
                <div className="text-3xl font-black text-white group-hover:scale-105 transition-transform origin-left">Fair Launch</div>
                <div className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest group-hover:text-green-400/80">100% Transparent</div>
            </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start">
            <Link href="/market" className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-gold via-yellow-500 to-gold bg-[length:200%_auto] animate-grid-flow hover:brightness-110 text-black font-black uppercase tracking-wider text-sm rounded-xl transition-all shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] flex items-center justify-center gap-2 transform hover:-translate-y-1">
                <BarChart3 className="w-5 h-5" />
                View Market
            </Link>
            <Link href="/learn" className="w-full sm:w-auto px-8 py-4 glass-panel hover:bg-white/10 text-white font-bold uppercase tracking-wider text-sm rounded-xl transition-all flex items-center justify-center gap-2 hover:border-white/30 transform hover:-translate-y-1">
                <BookOpen className="w-5 h-5" />
                Learn More
            </Link>
        </div>

        {/* Trust Badges */}
        <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs font-bold text-gray-500">
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" /> Verified Contract
            </div>
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-500" /> Polygon Network
            </div>
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500" /> No Admin Keys
            </div>
        </div>

      </div>

      {/* Image / Visual */}
      <div className="flex-1 relative w-full max-w-lg lg:max-w-none hidden lg:block">
         <div className="absolute inset-0 bg-gold/5 blur-[100px] rounded-full -z-10" />
         <div className="relative aspect-square flex items-center justify-center">
             {/* 3D Graph Model Visual (CSS/SVG Animation) */}
             <div className="relative w-full h-full min-h-[400px] flex items-center justify-center">
                {/* 3D Cube/Sphere Representation of Scarcity */}
                <div className="relative w-64 h-64 preserve-3d animate-float-slow">
                    {/* Glowing Core */}
                    <div className="absolute inset-0 rounded-full bg-gold/20 blur-3xl animate-pulse-slow"></div>
                    
                    {/* Central 3D Sphere */}
                    <div className="absolute inset-0 m-auto w-48 h-48 rounded-full bg-gradient-to-br from-gold via-yellow-600 to-yellow-900 shadow-[0_0_50px_rgba(212,175,55,0.4)] flex items-center justify-center border-2 border-gold/50 overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.8),transparent_50%)]"></div>
                        <div className="flex flex-col items-center justify-center z-10">
                             <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gold drop-shadow-sm">2.1M</span>
                             <span className="text-xs font-bold text-yellow-900 uppercase tracking-widest mt-1">Fixed Supply</span>
                        </div>
                    </div>

                    {/* Orbiting Rings */}
                    <div className="absolute inset-[-20px] rounded-full border border-gold/30 animate-spin-slow-reverse border-dashed"></div>
                    <div className="absolute inset-[-40px] rounded-full border border-gold/10 animate-spin-slow border-dotted"></div>
                </div>
             </div>
         </div>
      </div>

    </div>
  );
}
