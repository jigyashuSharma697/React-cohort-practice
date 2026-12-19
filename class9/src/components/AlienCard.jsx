import React from "react";

const AlienCard = ({ alien, index }) => {
  return (
    <div className="relative w-full h-[430px] sm:h-[490px] md:h-[520px] shrink-0 snap-center snap-always rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.35)]">
      <img
        src={alien.image}
        alt={alien.name}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = `https://placehold.co/400x520/09090b/10b981?text=${encodeURIComponent(alien.name)}`;
        }}
        className="absolute inset-0 w-full h-full object-cover object-top"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/20" />

      <div className="relative z-10 flex justify-between items-center p-3 sm:p-4 text-[11px] sm:text-xs font-mono">
        <span className="bg-black/75 backdrop-blur-md border border-emerald-400/50 text-emerald-300 px-2.5 py-1 rounded-full">
          DNA #{String(index + 1).padStart(2, "0")}
        </span>
        <span className="bg-emerald-500/20 backdrop-blur-md border border-emerald-400/60 text-emerald-300 px-2.5 py-1 rounded-full font-semibold">
          WIN {alien.winRate}
        </span>
      </div>

      <div className="absolute bottom-0 inset-x-0 z-10 p-3.5 sm:p-5 text-white">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-wide text-emerald-400 drop-shadow truncate">
            {alien.name}
          </h2>
          <span className="shrink-0 text-[10px] sm:text-[11px] font-mono text-zinc-300 bg-white/10 px-2 py-0.5 rounded">
            {alien.planet}
          </span>
        </div>

        <p className="text-[11px] sm:text-xs text-zinc-200 mt-1.5 line-clamp-2 leading-relaxed">
          <span className="text-emerald-300 font-semibold">Powers:</span>{" "}
          {alien.powers}
        </p>

        <div className="mt-2.5 sm:mt-3 space-y-2 text-xs bg-black/60 backdrop-blur-sm p-2.5 sm:p-3 rounded-xl border border-white/10">
          <div>
            <div className="flex justify-between text-[10px] sm:text-[11px] mb-1">
              <span className="text-zinc-300">POWER</span>
              <span className="font-mono text-emerald-400 font-bold">
                {alien.power}/100
              </span>
            </div>
            <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-400 rounded-full shadow-[0_0_8px_#34d399]"
                style={{ width: `${alien.power}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[10px] sm:text-[11px] mb-1">
              <span className="text-zinc-300">STAMINA</span>
              <span className="font-mono text-cyan-400 font-bold">
                {alien.stamina}/100
              </span>
            </div>
            <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-cyan-400 rounded-full shadow-[0_0_8px_#22d3ee]"
                style={{ width: `${alien.stamina}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-2.5 pt-2 border-t border-white/15 text-[11px] sm:text-xs flex justify-between items-center gap-2">
          <span className="text-zinc-400 shrink-0">Nemesis:</span>
          <span className="text-rose-400 font-semibold truncate">
            {alien.villain}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AlienCard;
