import React, { useEffect, useRef, useState } from "react";
import PokemonCard from "./components/src/components/PokemonCard";
import PokemonBgmPlayer from "./components/PokemonBgmPlayer";

const extractEvolutions = (chainNode) => {
  const list = [];

  const traverse = (node) => {
    if (!node) return;
    const urlParts = node.species.url.split("/").filter(Boolean);
    const id = Number(urlParts[urlParts.length - 1]);

    list.push({
      id,
      name: node.species.name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
    });

    if (node.evolves_to && node.evolves_to.length > 0) {
      node.evolves_to.forEach((child) => traverse(child));
    }
  };

  traverse(chainNode);
  return list;
};

const App = () => {
  const [activeIndex, setActiveIndex] = useState(5);
  const [pokemon, setPokemon] = useState(null);
  const [isFetching, setIsFetching] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchError, setSearchError] = useState("");
  const [dragOffset, setDragOffset] = useState(0);
  const [slideDir, setSlideDir] = useState("next");
  const cacheRef = useRef({});
  const pointerStartXRef = useRef(null);
  const isDraggingRef = useRef(false);
  const wheelLockRef = useRef(false);
  const stripRef = useRef(null);
  const bgmRef = useRef(null);

  const handleNext = () => {
    bgmRef.current?.startMusic();
    setSearchError("");
    setSlideDir("next");
    setActiveIndex((prev) => (prev < 1024 ? prev + 1 : 0));
  };

  const handlePrev = () => {
    bgmRef.current?.startMusic();
    setSearchError("");
    setSlideDir("prev");
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : 1024));
  };

  useEffect(() => {
    const id = activeIndex + 1;

    if (cacheRef.current[id]) {
      setPokemon(cacheRef.current[id]);
      setIsFetching(false);
      return;
    }

    const controller = new AbortController();

    const fetchPokemon = async () => {
      setIsFetching(true);
      try {
        const [res, speciesRes] = await Promise.all([
          fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
            signal: controller.signal,
          }),
          fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`, {
            signal: controller.signal,
          }),
        ]);

        const [data, speciesData] = await Promise.all([
          res.json(),
          speciesRes.json(),
        ]);

        const evoRes = await fetch(speciesData.evolution_chain.url, {
          signal: controller.signal,
        });
        const evoData = await evoRes.json();
        const evolutions = extractEvolutions(evoData.chain);

        const statLabels = ["HP", "ATK", "DEF", "SP. ATK", "SP. DEF", "SPEED"];
        const stats = data.stats.map((s, idx) => ({
          label: statLabels[idx] || s.stat.name,
          value: s.base_stat,
        }));

        const totalStats = stats.reduce((acc, item) => acc + item.value, 0);

        const formatted = {
          id: data.id,
          name: data.name,
          height: data.height,
          weight: data.weight,
          primaryType: data.types[0].type.name,
          typeList: data.types.map((t) => t.type.name),
          image:
            data.sprites.other["official-artwork"].front_default ||
            data.sprites.front_default,
          abilities: data.abilities.map((a) => ({
            name: a.ability.name,
            isHidden: a.is_hidden,
          })),
          stats,
          totalStats,
          evolutions,
        };

        cacheRef.current[id] = formatted;
        setPokemon(formatted);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Fetch error:", err);
        }
      } finally {
        setIsFetching(false);
      }
    };

    fetchPokemon();
    return () => controller.abort();
  }, [activeIndex]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (document.activeElement?.tagName === "INPUT") return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const container = stripRef.current;
    if (!container) return;
    const activePill = container.querySelector('[data-active="true"]');
    if (activePill) {
      activePill.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeIndex]);

  const handleSearch = async (e) => {
    e.preventDefault();
    bgmRef.current?.startMusic();
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    setSearchError("");
    const numId = Number(query);
    if (!Number.isNaN(numId) && numId >= 1 && numId <= 1025) {
      setSlideDir(numId - 1 >= activeIndex ? "next" : "prev");
      setActiveIndex(numId - 1);
      setSearchQuery("");
      return;
    }

    try {
      setIsFetching(true);
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`);
      if (!res.ok) throw new Error("Not found");
      const data = await res.json();
      if (data.id >= 1 && data.id <= 1025) {
        setSlideDir(data.id - 1 >= activeIndex ? "next" : "prev");
        setActiveIndex(data.id - 1);
        setSearchQuery("");
      } else {
        setSearchError("Pokémon not in 1–1025 range");
      }
    } catch {
      setSearchError("Pokémon nahi mila! Naam ya ID (1–1025) check karo");
    } finally {
      setIsFetching(false);
    }
  };

  const handlePointerDown = (e) => {
    bgmRef.current?.startMusic();
    if (e.target.closest("button")) return;
    pointerStartXRef.current = e.clientX;
    isDraggingRef.current = true;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current || pointerStartXRef.current === null) return;
    const delta = e.clientX - pointerStartXRef.current;
    const clamped = Math.max(-95, Math.min(95, delta));
    setDragOffset(clamped);
  };

  const finishSwipe = () => {
    if (!isDraggingRef.current) return;
    if (dragOffset < -45) {
      handleNext();
    } else if (dragOffset > 45) {
      handlePrev();
    }
    pointerStartXRef.current = null;
    isDraggingRef.current = false;
    setDragOffset(0);
  };

  const handleWheel = (e) => {
    if (wheelLockRef.current) return;
    if (Math.abs(e.deltaX) > 35 && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      wheelLockRef.current = true;
      if (e.deltaX > 0) handleNext();
      else handlePrev();
      setTimeout(() => {
        wheelLockRef.current = false;
      }, 320);
    }
  };

  const windowStart = Math.max(0, Math.min(activeIndex - 6, 1025 - 15));
  const nearbyIndices = Array.from({ length: 15 }, (_, i) => windowStart + i);

  if (!pokemon) {
    return (
      <div className="min-h-dvh bg-zinc-950 text-zinc-300 flex items-center justify-center font-mono text-sm">
        <PokemonBgmPlayer ref={bgmRef} />
        Loading Pokémon...
      </div>
    );
  }

  return (
    <div
      className="min-h-dvh w-full bg-zinc-950 text-white flex flex-col items-center justify-center py-4 px-2.5 sm:px-4 select-none overflow-x-hidden"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 15%, #38bdf822, transparent 55%), radial-gradient(circle at 80% 85%, #f59e0b18, transparent 50%)",
      }}
    >
      <PokemonBgmPlayer ref={bgmRef} />

      <div className="text-center mb-3 sm:mb-4 mt-7 sm:mt-0">
        <h1 className="text-2xl sm:text-4xl font-black bg-gradient-to-r from-amber-300 via-sky-300 to-emerald-300 bg-clip-text text-transparent tracking-tight">
          Pokémon Explorer
        </h1>
        <p className="text-zinc-400 text-xs sm:text-sm mt-0.5">
          Swipe card left or right • Drag on desktop • Search by name or ID
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        className="w-full max-w-[94vw] sm:max-w-[440px] flex items-center gap-2 mb-3.5"
      >
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search Pikachu or 25..."
          className="w-full px-3.5 py-2 rounded-full bg-zinc-900 border border-zinc-700 focus:border-sky-400 text-xs sm:text-sm text-white placeholder-zinc-500 outline-none"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-full bg-sky-400 hover:bg-sky-300 text-zinc-950 text-xs sm:text-sm font-extrabold shrink-0 cursor-pointer active:scale-95 transition-transform"
        >
          Search
        </button>
      </form>

      {searchError && (
        <p className="text-rose-400 text-xs font-medium mb-2.5">
          {searchError}
        </p>
      )}

      <div className="w-full max-w-xl flex items-center justify-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous"
          className="hidden sm:flex shrink-0 w-12 h-12 rounded-full bg-zinc-900 border border-zinc-700 hover:border-sky-400 text-white items-center justify-center active:scale-90 transition-transform cursor-pointer shadow-lg"
        >
          ◀
        </button>

        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishSwipe}
          onPointerCancel={finishSwipe}
          onWheel={handleWheel}
          className="w-full flex justify-center touch-pan-y cursor-grab active:cursor-grabbing"
        >
          <div
            key={pokemon.id}
            className={`w-full flex justify-center ${
              dragOffset === 0
                ? slideDir === "next"
                  ? "slide-next"
                  : "slide-prev"
                : ""
            }`}
            style={{
              transform:
                dragOffset !== 0
                  ? `translateX(${dragOffset}px) rotate(${dragOffset * 0.04}deg)`
                  : undefined,
              transition: dragOffset === 0 ? "transform 0.2s ease-out" : "none",
            }}
          >
            <PokemonCard
              pokemon={pokemon}
              isFetching={isFetching}
              onSelectEvolution={(targetIndex) => {
                bgmRef.current?.startMusic();
                setSlideDir(targetIndex >= activeIndex ? "next" : "prev");
                setActiveIndex(targetIndex);
              }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next"
          className="hidden sm:flex shrink-0 w-12 h-12 rounded-full bg-zinc-900 border border-zinc-700 hover:border-sky-400 text-white items-center justify-center active:scale-90 transition-transform cursor-pointer shadow-lg"
        >
          ▶
        </button>
      </div>

      <div
        ref={stripRef}
        className="w-full max-w-[94vw] sm:max-w-[440px] flex items-center gap-2 overflow-x-auto no-scrollbar py-3 mt-1.5 px-1"
      >
        {nearbyIndices.map((idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={idx}
              type="button"
              data-active={isCurrent}
              onClick={() => {
                bgmRef.current?.startMusic();
                setSlideDir(idx >= activeIndex ? "next" : "prev");
                setActiveIndex(idx);
              }}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-mono font-bold border transition-all cursor-pointer ${
                isCurrent
                  ? "bg-sky-400/20 border-sky-400 text-sky-300 scale-105 shadow-md"
                  : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white"
              }`}
            >
              #{String(idx + 1).padStart(4, "0")}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default App;
