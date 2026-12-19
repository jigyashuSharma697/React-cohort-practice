import React, { useEffect, useRef, useState } from "react";
import PokemonCard from "./components/src/components/PokemonCard";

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
  const cacheRef = useRef({});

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

  if (!pokemon) {
    return (
      <div className="min-h-dvh bg-zinc-950 text-zinc-300 flex items-center justify-center font-mono text-sm">
        Loading Pokémon...
      </div>
    );
  }

  return (
    <div className="min-h-dvh w-full bg-zinc-950 text-white flex flex-col items-center justify-center py-4 px-2 sm:px-4 select-none overflow-x-hidden">
      <div className="text-center mb-3 sm:mb-4">
        <h1 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight">
          Pokémon Explorer
        </h1>
        <p className="text-zinc-400 text-xs mt-0.5">
          Tap arrows to switch Pokémon
        </p>
      </div>

      <div className="w-full max-w-xl flex items-center justify-center gap-1.5 sm:gap-4">
        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev > 0 ? prev - 1 : 1024))}
          aria-label="Previous"
          className="shrink-0 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-zinc-900 border border-zinc-700 hover:border-white text-white flex items-center justify-center active:scale-90 transition-transform cursor-pointer"
        >
          ◀
        </button>

        <PokemonCard
          pokemon={pokemon}
          isFetching={isFetching}
          onSelectEvolution={(targetIndex) => setActiveIndex(targetIndex)}
        />

        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev < 1024 ? prev + 1 : 0))}
          aria-label="Next"
          className="shrink-0 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-zinc-900 border border-zinc-700 hover:border-white text-white flex items-center justify-center active:scale-90 transition-transform cursor-pointer"
        >
          ▶
        </button>
      </div>
    </div>
  );
};

export default App;
