import Image from "next/image";

export default function Logo({ className = "h-10 w-10", showText = true }: { className?: string, showText?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`relative flex items-center justify-center ${className} group`}>
        {/* Animated Background - Platinum/Silver Glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-amber-300 via-yellow-400 to-amber-200 opacity-40 rounded-full blur-md group-hover:opacity-60 transition-all duration-500 animate-pulse" />
        
        {/* 3D Gold Coin Logo */}
        <div className="w-full h-full relative z-10 transition-transform duration-300 group-hover:scale-110 flex items-center justify-center">
            {/* Outer Ring */}
            <div className="w-full h-full rounded-full bg-gradient-to-br from-[#FFD700] via-[#FDB931] to-[#9E7922] shadow-[0_2px_5px_rgba(0,0,0,0.4),inset_2px_2px_2px_rgba(255,255,255,0.4),inset_-2px_-2px_2px_rgba(0,0,0,0.2)] flex items-center justify-center p-[8%]">
                {/* Inner Face */}
                <div className="w-full h-full rounded-full border-[1.5px] border-[#B8860B]/50 bg-gradient-to-br from-[#FFF8DC] via-[#FFD700] to-[#DAA520] flex items-center justify-center relative overflow-hidden shadow-inner">
                    
                    {/* Micro-text ring (optional decorative) */}
                    <div className="absolute inset-0 border-[3px] border-dashed border-[#B8860B]/20 rounded-full opacity-50" />

                    {/* The "B" Dollar Symbol */}
                    <div className="relative z-10 flex items-center justify-center">
                        <span className="font-serif font-black text-transparent bg-clip-text bg-gradient-to-b from-[#8B4513] via-[#B8860B] to-[#8B4513] text-lg md:text-xl drop-shadow-[0_1px_0px_rgba(255,255,255,0.5)] leading-none tracking-tighter" style={{ fontSize: '110%' }}>
                            B21
                        </span>
                        {/* Vertical Strike-through Lines (Dollar Style) */}
                        <div className="absolute top-[-10%] bottom-[-10%] w-[12%] flex justify-between left-[35%] -translate-x-1/2">
                            <div className="w-[30%] h-full bg-gradient-to-b from-[#8B4513] via-[#B8860B] to-[#8B4513] rounded-full shadow-[0_1px_0px_rgba(255,255,255,0.5)] opacity-90" />
                            <div className="w-[30%] h-full bg-gradient-to-b from-[#8B4513] via-[#B8860B] to-[#8B4513] rounded-full shadow-[0_1px_0px_rgba(255,255,255,0.5)] opacity-90" />
                        </div>
                    </div>
                    
                    {/* Shine Effect */}
                    <div className="absolute -inset-full bg-gradient-to-tr from-transparent via-white/40 to-transparent rotate-45 animate-[shimmer_3s_infinite]" />
                </div>
            </div>
        </div>
      </div>
      
      {showText && (
        <span className="font-serif font-bold text-xl tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-slate-200 via-amber-200 to-slate-200 flex items-center gap-0.5">
          Block<span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-orange-300 to-amber-500 drop-shadow-sm">21</span>
        </span>
      )}
    </div>
  );
}
