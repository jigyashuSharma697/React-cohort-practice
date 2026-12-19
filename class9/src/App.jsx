import React, { useEffect, useRef, useState } from "react";
import AlienCard from "./components/AlienCard";

const aliensData = [
  {
    name: "Swampfire",
    planet: "Methanos",
    powers: "Pyrokinesis, Chlorokinesis, Regeneration, Super Strength",
    power: 88,
    stamina: 92,
    winRate: "84%",
    villain: "Highbreed Commander",
    image: "https://i.pinimg.com/736x/05/5d/c1/055dc100b9822413d2936cd2e29b964f.jpg",
  },
  {
    name: "Humungousaur",
    planet: "Terradino",
    powers: "Size Alteration (up to 60ft), Immense Strength, Armored Skin",
    power: 95,
    stamina: 85,
    winRate: "78%",
    villain: "Vilgax / Aggregor",
    image: "https://i.pinimg.com/1200x/14/4d/45/144d454a2de7739e6e9235a8c7e79ef6.jpg",
  },
  {
    name: "Big Chill",
    planet: "Kylmyys",
    powers: "Cryokinesis, Intangibility, Invisibility, Flight",
    power: 84,
    stamina: 88,
    winRate: "86%",
    villain: "Vulkanus / DNAliens",
    image: "https://i.pinimg.com/736x/05/b6/2d/05b62d5d00fc89683f7f74686d9665a5.jpg",
  },
  {
    name: "Echo Echo",
    planet: "Sonorosia",
    powers: "Sonic Screams, Self-Duplication, Echo Location",
    power: 82,
    stamina: 80,
    winRate: "81%",
    villain: "Darkstar (Michael Morningstar)",
    image: "https://i.pinimg.com/736x/44/96/bd/4496bd10e46257943373aa61e3dfaf73.jpg",
  },
  {
    name: "Chromastone",
    planet: "MorOtesi",
    powers: "Energy Absorption, Ultraviolet Beams, Flight",
    power: 91,
    stamina: 87,
    winRate: "74%",
    villain: "Vilgax",
    image: "https://i.pinimg.com/736x/d7/75/4d/d7754d5ac8222b9beb107ed1d8fa8603.jpg",
  },
  {
    name: "Jetray",
    planet: "Aeropela",
    powers: "Hypersonic Flight, Neuroshock Blasts, Space Survival",
    power: 80,
    stamina: 90,
    winRate: "83%",
    villain: "Forever Knights",
    image: "https://i.pinimg.com/736x/97/5c/86/975c86b621153bec795016f7dc1615b8.jpg",
  },
  {
    name: "Spidermonkey",
    planet: "Aranhaschimmia",
    powers: "Web Generation, Super Agility, Wall Crawling",
    power: 74,
    stamina: 89,
    winRate: "76%",
    villain: "Simian / DNAliens",
    image: "https://i.pinimg.com/736x/45/e7/04/45e704cb4d0f808c5255547e6adefc45.jpg",
  },
  {
    name: "Goop",
    planet: "Viscosia",
    powers: "Shapeshifting, Acidic Slime, Anti-Gravity Projector",
    power: 79,
    stamina: 94,
    winRate: "80%",
    villain: "Albedo",
    image: "https://i.pinimg.com/736x/90/95/65/90956597585452904a4a24e38c40958c.jpg",
  },
  {
    name: "Brainstorm",
    planet: "Encephalonus IV",
    powers: "Electrokinesis, 10^30 IQ Genius Intellect, Force Fields",
    power: 85,
    stamina: 78,
    winRate: "85%",
    villain: "Dr. Animo / Albedo",
    image: "https://i.pinimg.com/736x/59/e0/b5/59e0b5d9f37f4a1583fa9fbf860f2afa.jpg",
  },
  {
    name: "Alien X",
    planet: "Forge of Creation",
    powers: "Omnipotence, Reality Warping, Time & Space Control",
    power: 100,
    stamina: 100,
    winRate: "99%",
    villain: "Galactic Gladiator",
    image: "https://i.pinimg.com/736x/d9/1a/0b/d91a0b8a5cede3307a58ff3dffe94871.jpg",
  },
];

const App = () => {
  const sliderRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (sliderRef.current) {
        sliderRef.current.scrollTo({
          left: activeIndex * sliderRef.current.clientWidth,
          behavior: "auto",
        });
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeIndex]);

  const dayName = now.toLocaleDateString("en-IN", { weekday: "long" });
  const dateString = now.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const timeString = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  const goToIndex = (newIndex) => {
    const wrappedIndex = (newIndex + aliensData.length) % aliensData.length;
    setActiveIndex(wrappedIndex);

    if (sliderRef.current) {
      const slideWidth = sliderRef.current.clientWidth;
      sliderRef.current.scrollTo({
        left: wrappedIndex * slideWidth,
        behavior: "smooth",
      });
    }
  };

  const handleScroll = () => {
    if (!sliderRef.current) return;
    const { scrollLeft, clientWidth } = sliderRef.current;
    if (clientWidth === 0) return;
    const currentIndex = Math.round(scrollLeft / clientWidth);
    if (
      currentIndex !== activeIndex &&
      currentIndex >= 0 &&
      currentIndex < aliensData.length
    ) {
      setActiveIndex(currentIndex);
    }
  };

  const handleWheel = (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      if (e.deltaY > 0) {
        goToIndex(activeIndex + 1);
      } else {
        goToIndex(activeIndex - 1);
      }
    }
  };

  return (
    <div className="min-h-dvh w-full bg-zinc-950 text-white flex flex-col items-center justify-center py-4 sm:py-6 px-2 sm:px-4 overflow-x-hidden">
      <div className="text-center mb-3 sm:mb-5 w-full max-w-md px-2">
        <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 text-[10px] sm:text-xs font-mono mb-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{dayName.toUpperCase()}</span>
          <span>•</span>
          <span>{dateString}</span>
          <span>•</span>
          <span className="text-emerald-300 font-bold">{timeString}</span>
        </div>

        <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-emerald-400 leading-tight">
          Ben 10: Alien Force Arsenal
        </h1>
        <p className="text-zinc-400 text-[11px] sm:text-xs mt-1">
          {aliensData[activeIndex].name} ({activeIndex + 1} / {aliensData.length})
        </p>
      </div>

      <div className="w-full max-w-xl flex items-center justify-center gap-1.5 sm:gap-4 md:gap-5">
        <button
          onClick={() => goToIndex(activeIndex - 1)}
          aria-label="Previous Alien"
          className="shrink-0 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-zinc-900 border-2 border-emerald-400 text-emerald-400 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.45)] hover:bg-emerald-400 hover:text-black active:scale-90 transition-all cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 sm:w-6 sm:h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div
          ref={sliderRef}
          onScroll={handleScroll}
          onWheel={handleWheel}
          className="omnitrix-scroll w-[calc(100vw-6.5rem)] max-w-[330px] sm:max-w-[380px] md:max-w-[410px] flex overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2.5"
        >
          {aliensData.map((alien, idx) => (
            <AlienCard key={alien.name} alien={alien} index={idx} />
          ))}
        </div>

        <button
          onClick={() => goToIndex(activeIndex + 1)}
          aria-label="Next Alien"
          className="shrink-0 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-zinc-900 border-2 border-emerald-400 text-emerald-400 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.45)] hover:bg-emerald-400 hover:text-black active:scale-90 transition-all cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 sm:w-6 sm:h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-1.5 sm:gap-2 mt-3 sm:mt-4 px-4">
        {aliensData.map((alien, idx) => (
          <button
            key={alien.name}
            onClick={() => goToIndex(idx)}
            title={alien.name}
            className={`h-2 sm:h-2.5 rounded-full transition-all cursor-pointer ${
              idx === activeIndex
                ? "w-6 sm:w-7 bg-emerald-400 shadow-[0_0_10px_#34d399]"
                : "w-2 sm:w-2.5 bg-zinc-700 hover:bg-emerald-500/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
