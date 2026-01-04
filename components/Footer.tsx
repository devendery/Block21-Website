"use client";

import Link from "next/link";
import Logo from "./Logo";
import { Instagram, AtSign, Send, Loader2, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { GOOGLE_SCRIPT_URL } from "@/lib/utils";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubscribe = async () => {
    if (!email || !email.includes("@")) {
      return;
    }

    setStatus("loading");
    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "subscribe",
          email: email,
          timestamp: new Date().toISOString()
        }),
      });
      setStatus("success");
      setEmail("");
    } catch (error) {
      console.error("Subscription failed:", error);
      setStatus("error");
    }
  };

  return (
    <footer className="border-t border-gray-800 pt-20 pb-10 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-black z-0" />
      <div className="absolute inset-0 bg-gradient-to-tr from-amber-900/10 via-gray-800/20 to-amber-900/10 z-0" />
      <div className="absolute -inset-full bg-gradient-to-tr from-transparent via-white/40 to-transparent rotate-45 animate-[shimmer_3s_infinite] z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Brand */}
            <div>
                <Link href="/" className="flex items-center gap-2 mb-6 hover:opacity-80 transition-opacity">
                    <Logo className="h-12 w-12" showText={false} />
                </Link>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                    Bitcoin principles. Polygon efficiency. Complete transparency.
                </p>
                <div className="flex gap-4">
                    <a href="https://instagram.com/block20one" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-600 transition-all group">
                        <Instagram className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    </a>
                    <a href="https://www.threads.net/@block20one" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-600 transition-all group">
                        <AtSign className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    </a>
                    <a href="https://t.me/block20one" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-600 transition-all group">
                        <Send className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    </a>
                </div>
            </div>

            {/* Platform */}
            <div>
                <h4 className="font-bold text-white mb-6">Platform</h4>
                <ul className="space-y-4 text-sm text-gray-400">
                    <li><Link href="/" className="hover:text-primary transition-colors">Homepage</Link></li>
                    <li><Link href="/tokenomics" className="hover:text-primary transition-colors">Tokenomics</Link></li>
                    <li><Link href="/roadmap" className="hover:text-primary transition-colors">Roadmap</Link></li>
                    <li><Link href="/transparency" className="hover:text-primary transition-colors">Transparency</Link></li>
                    <li><Link href="/market" className="hover:text-primary transition-colors">Market</Link></li>
                </ul>
            </div>

            {/* Resources */}
            <div>
                <h4 className="font-bold text-white mb-6">Resources</h4>
                <ul className="space-y-4 text-sm text-gray-400">
                    <li><Link href="/verify" className="hover:text-primary transition-colors">Verify Contract</Link></li>
                    <li><Link href="/learn" className="hover:text-primary transition-colors">Education</Link></li>
                    <li><Link href="/disclaimer" className="hover:text-primary transition-colors">Disclaimer</Link></li>
                </ul>
            </div>

            {/* Stay Updated */}
            <div>
                <h4 className="font-bold text-white mb-6">Stay Updated</h4>
                <p className="text-gray-400 text-sm mb-4">Get the latest updates on platform developments and market milestones</p>
                <div className="relative">
                    <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com" 
                        disabled={status === "success" || status === "loading"}
                        className="w-full bg-gray-900 border border-gray-800 rounded-lg py-3 px-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary transition-colors disabled:opacity-50"
                    />
                    <button 
                        onClick={handleSubscribe}
                        disabled={status === "success" || status === "loading"}
                        className={`absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-md flex items-center justify-center text-black transition-colors ${status === "success" ? "bg-green-500 cursor-default" : "bg-primary hover:bg-white"}`}
                    >
                        {status === "loading" ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : status === "success" ? (
                            <CheckCircle2 className="w-4 h-4 text-black" />
                        ) : (
                            <Send className="w-4 h-4" />
                        )}
                    </button>
                </div>
                {status === "success" && (
                    <p className="text-green-500 text-xs mt-2">Successfully subscribed!</p>
                )}
            </div>

        </div>

        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
            <p>&copy; 2026 Block21. All rights reserved.</p>
            <div className="flex gap-6">
                <Link href="/privacy" className="hover:text-gray-400">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-gray-400">Terms of Service</Link>
                <Link href="/risk" className="hover:text-gray-400">Risk Disclaimer</Link>
                <Link href="/concern" className="hover:text-gray-400">Concern</Link>
            </div>
        </div>

      </div>
    </footer>
  );
}
