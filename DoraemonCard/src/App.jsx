import React, { useEffect, useRef, useState } from "react";
import DoraemonPocket from "./components/DoraemonPocket";
import { gadgetsData } from "./data/gadgetsData";

const YOUTUBE_VIDEO_ID = "iwncGYFPxmU";

const App = () => {
  const [isScreenOpen, setIsScreenOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const startXRef = useRef(null);
  const stripRef = useRef(null);
  const iframeRef = useRef(null);
  const audioCtxRef = useRef(null);
  const hasStartedRef = useRef(false);

  const currentGadget = gadgetsData[activeIndex];

  const sendYouTubeCommand = (func) => {
    if (!iframeRef.current || !iframeRef.current.contentWindow) return;
    iframeRef.current.contentWindow.postMessage(
      JSON.stringify({
        event: "command",
        func,
        args: "",
      }),
      "*",
    );
  };

  const startMusicNow = () => {
    if (isMuted) return;
    sendYouTubeCommand("unMute");
    sendYouTubeCommand("playVideo");
    hasStartedRef.current = true;
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      startMusicNow();
    }, 600);

    const unlockOnFirstTouch = () => {
      if (!hasStartedRef.current && !isMuted) {
        startMusicNow();
      }
    };

    window.addEventListener("pointerdown", unlockOnFirstTouch, { once: true });
    window.addEventListener("keydown", unlockOnFirstTouch, { once: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointerdown", unlockOnFirstTouch);
      window.removeEventListener("keydown", unlockOnFirstTouch);
    };
  }, []);

  const playSwipeSound = () => {
    if (isMuted) return;
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(620, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.09);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    } catch {}
  };

  const handleNext = () => {
    playSwipeSound();
    setActiveIndex((prev) => (prev + 1) % gadgetsData.length);
  };

  const handlePrev = () => {
    playSwipeSound();
    setActiveIndex(
      (prev) => (prev - 1 + gadgetsData.length) % gadgetsData.length,
    );
  };

  const handleOpenPocket = () => {
    setIsScreenOpen(true);
    if (!isMuted) {
      startMusicNow();
    }
  };

  const toggleAudio = () => {
    if (isMuted) {
      sendYouTubeCommand("unMute");
      sendYouTubeCommand("playVideo");
      hasStartedRef.current = true;
      setIsMuted(false);
    } else {
      sendYouTubeCommand("pauseVideo");
      setIsMuted(true);
    }
  };

  useEffect(() => {
    if (!isScreenOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") {
        setIsScreenOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isScreenOpen, isMuted]);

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
    <div
      className="min-h-dvh w-full bg-zinc-950 text-white flex flex-col items-center justify-center px-2.5 py-4 sm:p-5 select-none overflow-x-hidden transition-colors duration-500"
      style={{
        backgroundImage: isScreenOpen
          ? `radial-gradient(circle at 50% 15%, ${currentGadget.color}30, transparent 55%), radial-gradient(circle at 85% 85%, #38bdf822, transparent 50%)`
          : "radial-gradient(circle at 50% 25%, #0284c735, transparent 60%)",
      }}
    >
      <div className="w-0 h-0 overflow-hidden opacity-0 pointer-events-none absolute">
        <iframe
          ref={iframeRef}
          title="Doraemon BGM"
          width="200"
          height="200"
          allow="autoplay; encrypted-media"
          onLoad={startMusicNow}
          src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?enablejsapi=1&autoplay=1&loop=1&playlist=${YOUTUBE_VIDEO_ID}&controls=0&rel=0`}
        />
      </div>

      {!isScreenOpen ? (
        <div className="screen-enter flex flex-col items-center text-center">
          <div className="mb-3">
            <button
              type="button"
              onClick={toggleAudio}
              aria-label="Toggle Background Music"
              className="px-4 py-2 rounded-full bg-zinc-900 border border-sky-500/40 hover:border-sky-400 text-xs sm:text-sm font-bold text-amber-300 cursor-pointer active:scale-95 transition-transform shadow-lg"
            >
              {isMuted ? "🔇 Music Off" : "🔊 Music On"}
            </button>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-sky-400 via-cyan-300 to-pink-400 bg-clip-text text-transparent tracking-tight mb-1.5">
            Doraemon 4D Pocket
          </h1>
          <p className="text-zinc-300 text-sm sm:text-base mb-6">
            Tap Doraemon to open all {gadgetsData.length} gadgets
          </p>

          <DoraemonPocket onOpenScreen={handleOpenPocket} />
        </div>
      ) : (
        <div className="screen-enter w-full max-w-2xl flex flex-col items-center">
          <div className="w-full max-w-[95vw] sm:max-w-[560px] flex items-center justify-between mb-3.5 px-1">
            <div>
              <h2 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-sky-300 via-white to-amber-200 bg-clip-text text-transparent">
                4D Gadget Vault
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300">
                Swipe card or scroll pills below
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleAudio}
                aria-label="Toggle Background Music"
                className="px-3.5 py-2 rounded-full bg-zinc-900/90 border border-amber-400/50 hover:border-amber-300 text-xs sm:text-sm font-bold text-amber-300 cursor-pointer active:scale-95 transition-transform"
              >
                {isMuted ? "🔇 Off" : "🔊 BGM"}
              </button>

              <button
                type="button"
                onClick={() => setIsScreenOpen(false)}
                className="px-4 py-2 rounded-full bg-zinc-900/90 border border-sky-400/50 hover:border-sky-300 text-xs sm:text-sm font-bold text-sky-300 flex items-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
              >
                <span>✕</span>
                <span>Doraemon</span>
              </button>
            </div>
          </div>

          <div className="w-full flex items-center justify-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Gadget"
              className="hidden sm:flex shrink-0 w-13 h-13 rounded-full bg-zinc-900 border-2 border-zinc-700 hover:border-sky-400 text-white text-lg items-center justify-center cursor-pointer active:scale-90 transition-transform shadow-xl"
            >
              ◀
            </button>

            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative w-full max-w-[95vw] sm:max-w-[465px] rounded-[28px] p-[3.5px] overflow-hidden transition-shadow duration-500 touch-pan-y"
              style={{
                boxShadow: `0 0 46px ${currentGadget.color}70, 0 14px 36px ${currentGadget.color}40`,
              }}
            >
              <div
                className="gadget-border-spin absolute -inset-[55%] pointer-events-none"
                style={{
                  background: `conic-gradient(from 0deg, ${currentGadget.color} 0%, #38bdf8 20%, #f472b6 40%, ${currentGadget.color} 60%, #facc15 80%, ${currentGadget.color} 100%)`,
                }}
              />

              <div
                key={currentGadget.id}
                className="card-pop relative w-full bg-zinc-950 rounded-[25px] p-4 sm:p-6 flex flex-col justify-between overflow-hidden"
                style={{
                  backgroundImage: `radial-gradient(circle at 50% 18%, ${currentGadget.color}38, transparent 62%), linear-gradient(180deg, ${currentGadget.color}12 0%, #09090b 100%)`,
                }}
              >
                <div
                  className="aura-pulse absolute -top-12 -right-12 w-36 h-36 rounded-full blur-2xl pointer-events-none"
                  style={{ backgroundColor: `${currentGadget.color}45` }}
                />
                <div
                  className="aura-pulse absolute -bottom-12 -left-12 w-36 h-36 rounded-full blur-2xl pointer-events-none"
                  style={{ backgroundColor: "#38bdf835" }}
                />

                <div className="relative z-10 flex justify-between items-center text-xs sm:text-sm font-mono mb-3.5">
                  <span
                    className="px-3.5 py-1 rounded-full font-extrabold border shadow-sm"
                    style={{
                      backgroundColor: `${currentGadget.color}28`,
                      borderColor: currentGadget.color,
                      color: "#ffffff",
                      boxShadow: `0 0 14px ${currentGadget.color}55`,
                    }}
                  >
                    #{activeIndex + 1} / {gadgetsData.length}
                  </span>
                  <span
                    className="px-3 py-1 rounded-full uppercase font-bold text-xs border"
                    style={{
                      backgroundColor: "#18181b",
                      borderColor: `${currentGadget.color}60`,
                      color: currentGadget.color,
                    }}
                  >
                    {currentGadget.category}
                  </span>
                </div>

                <div
                  className="relative z-10 w-full h-56 sm:h-64 bg-zinc-900/90 rounded-2xl border-2 overflow-hidden mb-4 flex items-center justify-center p-2.5"
                  style={{
                    borderColor: `${currentGadget.color}65`,
                    boxShadow: `inset 0 0 28px ${currentGadget.color}28`,
                  }}
                >
                  <img
                    src={currentGadget.image}
                    alt={currentGadget.name}
                    draggable={false}
                    className="gadget-shake w-full h-full object-contain rounded-xl pointer-events-none"
                  />
                </div>

                <h3
                  className="relative z-10 text-2xl sm:text-[26px] font-black leading-tight mb-3.5 text-center drop-shadow"
                  style={{ color: currentGadget.color }}
                >
                  {currentGadget.name}
                </h3>

                <div
                  className="relative z-10 space-y-3 text-sm sm:text-base bg-zinc-900/90 backdrop-blur-sm p-4 rounded-2xl border"
                  style={{ borderColor: `${currentGadget.color}40` }}
                >
                  <div>
                    <span
                      className="text-xs font-mono font-bold uppercase tracking-wider block"
                      style={{ color: currentGadget.color }}
                    >
                      Gadget Use
                    </span>
                    <p className="text-zinc-100 mt-1 leading-relaxed">
                      {currentGadget.use}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-zinc-800">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-400 block">
                      Famous Episode / Movie
                    </span>
                    <p className="text-amber-200 font-semibold mt-1 leading-snug">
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
              className="hidden sm:flex shrink-0 w-13 h-13 rounded-full bg-zinc-900 border-2 border-zinc-700 hover:border-sky-400 text-white text-lg items-center justify-center cursor-pointer active:scale-90 transition-transform shadow-xl"
            >
              ▶
            </button>
          </div>

          <div
            ref={stripRef}
            className="w-full max-w-[95vw] sm:max-w-[465px] flex items-center gap-2.5 overflow-x-auto no-scrollbar py-3.5 mt-2 px-1"
          >
            {gadgetsData.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playSwipeSound();
                    setActiveIndex(idx);
                  }}
                  className={`shrink-0 px-3.5 py-2 rounded-full text-xs sm:text-sm font-mono font-bold border transition-all cursor-pointer ${
                    active
                      ? "text-white scale-105"
                      : "bg-zinc-900 text-zinc-300 border-zinc-800 hover:text-white"
                  }`}
                  style={{
                    backgroundColor: active ? `${item.color}40` : undefined,
                    borderColor: active ? item.color : undefined,
                    boxShadow: active ? `0 0 16px ${item.color}70` : undefined,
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
