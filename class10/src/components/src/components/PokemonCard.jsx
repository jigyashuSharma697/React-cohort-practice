import React from "react";

const typeColors = {
  fire: "#f97316",
  water: "#3b82f6",
  grass: "#22c55e",
  electric: "#eab308",
  psychic: "#ec4899",
  ice: "#38bdf8",
  dragon: "#8b5cf6",
  dark: "#64748b",
  fairy: "#f472b6",
  fighting: "#ef4444",
  poison: "#a855f7",
  ground: "#d97706",
  rock: "#a8a29e",
  bug: "#84cc16",
  ghost: "#6366f1",
  steel: "#94a3b8",
  flying: "#60a5fa",
  normal: "#a1a1aa",
};

const PokemonCard = ({ pokemon, isFetching, onSelectEvolution }) => {
  if (!pokemon) return null;
  const glowColor = typeColors[pokemon.primaryType] || "#34d399";

  return (
    <div
      className="relative w-full max-w-[330px] sm:max-w-[400px] md:max-w-[440px] rounded-3xl p-[3px] overflow-hidden transition-shadow duration-300"
      style={{
        boxShadow: `0 0 30px ${glowColor}35`,
      }}
    >
      <div
        className="pokemon-border-spin absolute -inset-[50%] pointer-events-none"
        style={{
          background: `conic-gradient(from 0deg, transparent 0%, ${glowColor} 20%, transparent 45%, ${glowColor} 70%, transparent 100%)`,
        }}
      />

      <div
        className="relative w-full bg-zinc-950 rounded-[21px] overflow-hidden flex flex-col justify-between p-3.5 sm:p-5"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 15%, ${glowColor}22, transparent 55%)`,
        }}
      >
        <div className="flex justify-between items-center text-[11px] sm:text-xs font-mono">
          <span
            className="px-2.5 py-1 rounded-full bg-zinc-900 border font-bold"
            style={{ borderColor: glowColor, color: glowColor }}
          >
            #{String(pokemon.id).padStart(4, "0")}
          </span>

          <div className="flex gap-1.5">
            {pokemon.typeList.map((type) => (
              <span
                key={type}
                className="px-2.5 py-1 rounded-full uppercase text-[10px] sm:text-[11px] font-bold text-white"
                style={{
                  backgroundColor: `${typeColors[type] || glowColor}40`,
                }}
              >
                {type}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center my-1.5 sm:my-2">
          <div className="w-36 h-36 sm:w-48 sm:h-48 flex items-center justify-center relative">
            <img
              src={pokemon.image}
              alt={pokemon.name}
              className={`w-34 h-34 sm:w-44 sm:h-44 object-contain pokemon-float transition-opacity duration-200 ${
                isFetching ? "opacity-40" : "opacity-100"
              }`}
            />
          </div>

          <h2
            className="text-2xl sm:text-3xl font-black uppercase tracking-wide text-center"
            style={{ color: glowColor }}
          >
            {pokemon.name}
          </h2>

          <div className="flex items-center gap-2.5 text-[11px] font-mono text-zinc-400 mt-1">
            <span>Height: {(pokemon.height / 10).toFixed(1)}m</span>
            <span>•</span>
            <span>Weight: {(pokemon.weight / 10).toFixed(1)}kg</span>
          </div>
        </div>

        <div className="mt-2">
          <p className="text-[11px] font-mono uppercase text-zinc-400 mb-1">
            Abilities
          </p>
          <div className="flex flex-wrap gap-1.5">
            {pokemon.abilities.map((ab) => (
              <span
                key={ab.name}
                className="px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold capitalize bg-zinc-900 border border-zinc-800 text-zinc-100 flex items-center gap-1.5"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: glowColor }}
                />
                {ab.name.replace("-", " ")}
                {ab.isHidden && (
                  <span className="text-[10px] font-mono text-amber-400">
                    (Hidden)
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-2.5 bg-zinc-900/90 p-3 rounded-2xl border border-zinc-800">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-[11px] font-mono uppercase text-zinc-400">
              Power Stats
            </span>
            <span
              className="text-[11px] font-mono font-bold"
              style={{ color: glowColor }}
            >
              Total: {pokemon.totalStats}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-3 sm:gap-x-4 gap-y-2 text-xs">
            {pokemon.stats.map((stat) => (
              <div key={stat.label}>
                <div className="flex justify-between text-[10px] sm:text-[11px] mb-0.5">
                  <span className="text-zinc-400">{stat.label}</span>
                  <span className="font-mono font-bold text-white">
                    {stat.value}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min((stat.value / 180) * 100, 100)}%`,
                      backgroundColor: glowColor,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-2.5 pt-2.5 border-t border-zinc-800">
          <p className="text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
            Evolutions
          </p>

          <div className="flex items-center justify-center gap-1.5 sm:gap-2 overflow-x-auto pb-1">
            {pokemon.evolutions.map((evo, idx) => {
              const isCurrent = evo.id === pokemon.id;
              return (
                <React.Fragment key={evo.id}>
                  <button
                    type="button"
                    onClick={() => onSelectEvolution(evo.id - 1)}
                    className={`flex flex-col items-center p-1.5 rounded-xl border transition-transform duration-200 cursor-pointer shrink-0 ${
                      isCurrent
                        ? "bg-zinc-800 scale-105"
                        : "bg-zinc-900 border-zinc-800 opacity-75 hover:opacity-100"
                    }`}
                    style={{
                      borderColor: isCurrent ? glowColor : undefined,
                    }}
                  >
                    <img
                      src={evo.image}
                      alt={evo.name}
                      className="w-10 h-10 sm:w-11 sm:h-11 object-contain"
                    />
                    <span className="text-[10px] font-bold capitalize mt-0.5 text-zinc-200">
                      {evo.name}
                    </span>
                  </button>

                  {idx < pokemon.evolutions.length - 1 && (
                    <span className="text-zinc-500 font-bold text-xs">➔</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;
