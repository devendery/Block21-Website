"use client";

import Link from "next/link";
import { Eye, BookOpen, BarChart3, ArrowRight } from "lucide-react";

export default function FeatureCards() {
  const features = [
    {
      icon: Eye,
      title: "Complete Transparency",
      description: "Every wallet address, every allocation, every transaction is public and verifiable on-chain. No hidden reserves, no team dumps.",
      link: "/verify",
      linkText: "Verify Contract",
      color: "text-gold"
    },
    {
      icon: BookOpen,
      title: "Educational Resources",
      description: "Learn blockchain fundamentals, understand tokenomics, and make informed decisions. Education over speculation.",
      link: "/learn",
      linkText: "Learn More",
      color: "text-silver"
    },
    {
      icon: BarChart3,
      title: "Real-Time Market Data",
      description: "Live pricing, trading volume, and market metrics integrated from CoinGecko and DexScreener. Always stay informed.",
      link: "/market",
      linkText: "View Markets",
      color: "text-accent"
    }
  ];

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
          Built on <span className="text-white border-b-4 border-primary">Bitcoin Principles</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Decentralization, transparency, and user empowerment in the modern Polygon ecosystem
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div 
            key={index}
            className="group bg-gray-900/40 border border-gray-800 hover:border-primary/50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:bg-gray-900/80 hover:shadow-2xl hover:shadow-primary/5"
          >
            <div className={`w-12 h-12 rounded-xl bg-gray-800/50 flex items-center justify-center mb-6 group-hover:bg-gray-800 transition-colors`}>
              <feature.icon className={`w-6 h-6 ${feature.color}`} />
            </div>
            
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
              {feature.title}
            </h3>
            
            <p className="text-gray-400 text-sm leading-relaxed mb-6 min-h-[80px]">
              {feature.description}
            </p>

            <Link 
              href={feature.link}
              className={`text-sm font-bold flex items-center gap-2 ${feature.color} opacity-80 group-hover:opacity-100 transition-opacity`}
            >
              {feature.linkText} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        ))}
      </div>

    </section>
  );
}
