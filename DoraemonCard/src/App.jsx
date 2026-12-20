import React, { useEffect, useRef, useState } from "react";
import DoraemonPocket from "./components/DoraemonPocket";
import { gadgetsData } from "./data/gadgetsData";

const App = () => {
  const [isScreenOpen, setIsScreenOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const startXRef = useRef(null);
  const stripRef = useRef(null);

  const currentGadget = gadgetsData[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % gadgetsData.length);
  };

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + gadgetsData.length) % gadgetsData.length,
    );
  };

  useEffect(() => {
    if (!isScreenOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") setIsScreenOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isScreenOpen]);

  useEffect(() => {
    const container = stripRef.current;
    if (!container) return;
    const activeChip = container.children[activeIndex];
    if (activeChip) {
      activeChip.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeIndex, isScreenOpen]);

  const handleTouchStart = (e) => {
    startXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (startXRef.current === null) return;
    const diff = startXRef.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 35) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    startXRef.current = null;
  };

  return (
    <div className="min-h-dvh w-full bg-zinc-950 text-white flex flex-col items-center justify-center p-3 sm:p-5 select-none overflow-x-hidden">
      {!isScreenOpen ? (
        <div className="screen-enter flex flex-col items-center text-center">
          <h1 className="text-2xl sm:text-4xl font-black text-sky-400 tracking-tight mb-1">
            Doraemon 4D Pocket
          </h1>
          <p className="text-zinc-400 text-xs sm:text-sm mb-6">
            Tap Doraemon to open all {gadgetsData.length} gadgets
          </p>

          <DoraemonPocket onOpenScreen={() => setIsScreenOpen(true)} />
        </div>
      ) : (
        <div className="screen-enter w-full max-w-2xl flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-3 px-1">
            <div>
              <h2 className="text-lg sm:text-2xl font-extrabold text-white">
                4D Gadget Vault
              </h2>
              <p className="text-[11px] sm:text-xs text-zinc-400">
                Swipe or scroll on mobile • Use buttons on laptop
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsScreenOpen(false)}
              className="px-3.5 py-2 rounded-full bg-zinc-900 border border-zinc-700 hover:border-sky-400 text-xs sm:text-sm font-bold text-sky-300 flex items-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
            >
              <span>✕</span>
              <span>Doraemon</span>
            </button>
          </div>

          <div className="w-full flex items-center justify-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Gadget"
              className="hidden sm:flex shrink-0 w-12 h-12 rounded-full bg-zinc-900 border border-zinc-700 hover:border-white text-white items-center justify-center cursor-pointer active:scale-90 transition-transform shadow-lg"
            >
              ◀
            </button>

            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative w-full max-w-[360px] sm:max-w-[440px] rounded-3xl p-[3px] overflow-hidden transition-shadow duration-500 touch-pan-y"
              style={{
                boxShadow: `0 0 38px ${currentGadget.color}55, 0 12px 30px ${currentGadget.color}30`,
              }}
            >
              <div
                className="gadget-border-spin absolute -inset-[50%] pointer-events-none"
                style={{
                  background: `conic-gradient(from 0deg, transparent 0%, ${currentGadget.color} 22%, transparent 48%, ${currentGadget.color} 72%, transparent 100%)`,
                }}
              />

              <div
                key={currentGadget.id}
                className="relative w-full bg-zinc-950 rounded-[21px] p-4 sm:p-5 flex flex-col justify-between"
                style={{
                  backgroundImage: `radial-gradient(circle at 50% 20%, ${currentGadget.color}24, transparent 60%)`,
                }}
              >
                <div className="flex justify-between items-center text-xs font-mono mb-3">
                  <span
                    className="px-3 py-1 rounded-full font-bold border"
                    style={{
                      backgroundColor: `${currentGadget.color}20`,
                      borderColor: currentGadget.color,
                      color: currentGadget.color,
                    }}
                  >
                    #{activeIndex + 1} / {gadgetsData.length}
                  </span>
                  <span className="text-zinc-300 uppercase font-semibold text-[11px]">
                    {currentGadget.category}
                  </span>
                </div>

                <div
                  className="w-full h-48 sm:h-56 bg-zinc-900/90 rounded-2xl border overflow-hidden mb-3.5 flex items-center justify-center p-2"
                  style={{ borderColor: `${currentGadget.color}45` }}
                >
                  <img
                    src={currentGadget.image}
                    alt={currentGadget.name}
                    draggable={false}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = currentGadget.fallbackImage;
                    }}
                    className="gadget-shake w-full h-full object-contain rounded-xl pointer-events-none"
                  />
                </div>

                <h3
                  className="text-xl sm:text-2xl font-black leading-snug mb-3 text-center"
                  style={{ color: currentGadget.color }}
                >
                  {currentGadget.name}
                </h3>

                <div className="space-y-2.5 text-xs sm:text-sm bg-zinc-900/95 p-3.5 rounded-2xl border border-zinc-800">
                  <div>
                    <span className="text-[11px] font-mono uppercase text-zinc-400 block">
                      Gadget Use
                    </span>
                    <p className="text-zinc-100 mt-0.5 leading-relaxed">
                      {currentGadget.use}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-zinc-800">
                    <span className="text-[11px] font-mono uppercase text-zinc-400 block">
                      Famous Episode / Movie
                    </span>
                    <p className="text-sky-300 font-medium mt-0.5">
                      {currentGadget.episode}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Gadget"
              className="hidden sm:flex shrink-0 w-12 h-12 rounded-full bg-zinc-900 border border-zinc-700 hover:border-white text-white items-center justify-center cursor-pointer active:scale-90 transition-transform shadow-lg"
            >
              ▶
            </button>
          </div>

          <div
            ref={stripRef}
            className="w-full max-w-[440px] flex items-center gap-2 overflow-x-auto no-scrollbar py-3 mt-2 px-1"
          >
            {gadgetsData.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-mono font-bold border transition-all cursor-pointer ${
                    active
                      ? "text-white scale-105"
                      : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200"
                  }`}
                  style={{
                    backgroundColor: active ? `${item.color}30` : undefined,
                    borderColor: active ? item.color : undefined,
                    boxShadow: active ? `0 0 12px ${item.color}55` : undefined,
                  }}
                >
                  #{idx + 1} {item.name.split(" (")[0]}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
