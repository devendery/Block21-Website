"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import Logo from "./Logo";
import WalletConnect from "./WalletConnect";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Distribution", href: "/dashboard" },
  { name: "Learn", href: "/learn" },
  { name: "Tokenomics", href: "/tokenomics" },
  { name: "Roadmap", href: "/roadmap" },
  { name: "Pitch Deck", href: "/pitch" },
  { name: "Transparency", href: "/transparency" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="border-b border-gray-800 sticky top-0 z-50 shadow-2xl shadow-black/50 overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-black/90 backdrop-blur-xl z-0" />
      <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 via-gray-400/5 to-amber-500/5 z-0" />
      <div className="absolute -inset-full bg-gradient-to-tr from-transparent via-white/40 to-transparent rotate-45 animate-[shimmer_3s_infinite] z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="hover:opacity-80 transition-opacity">
              <Logo showText={false} className="h-12 w-12" />
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    pathname === item.href
                      ? "text-primary bg-gray-900"
                      : "text-gray-300 hover:text-white hover:bg-gray-800"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="hidden md:block">
             <WalletConnect />
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black border-b border-gray-800">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "block px-3 py-2 rounded-md text-base font-medium",
                  pathname === item.href
                    ? "text-primary bg-gray-900"
                    : "text-gray-300 hover:text-white hover:bg-gray-700"
                )}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
             {/* <div className="mt-4 px-3">
                <WalletConnect />
             </div> */}
          </div>
        </div>
      )}
    </nav>
  );
}
