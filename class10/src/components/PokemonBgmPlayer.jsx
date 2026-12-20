import React, { useEffect, useRef, useState } from "react";

const YOUTUBE_VIDEO_ID = "JuYeHPFR3f0";

const PokemonBgmPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const playerRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    const initPlayer = () => {
      if (!isMounted || !containerRef.current || playerRef.current) return;

      playerRef.current = new window.YT.Player(containerRef.current, {
        height: "200",
        width: "200",
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: {
          autoplay: 1,
          loop: 1,
          playlist: YOUTUBE_VIDEO_ID,
          controls: 0,
          rel: 0,
          playsinline: 1,
        },
        events: {
          onReady: (event) => {
            if (!isMounted) return;
            setIsReady(true);
            event.target.setVolume(100);
            event.target.unMute();
            event.target.playVideo();
          },
          onStateChange: (event) => {
            if (!isMounted) return;
            if (event.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
            } else if (
              event.data === window.YT.PlayerState.PAUSED ||
              event.data === window.YT.PlayerState.ENDED
            ) {
              setIsPlaying(false);
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]',
      );
      if (!existingScript) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(tag);
      }
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prevCallback) prevCallback();
        initPlayer();
      };
    }

    const unlockOnFirstTouch = () => {
      if (playerRef.current && typeof playerRef.current.playVideo === "function") {
        playerRef.current.unMute();
        playerRef.current.setVolume(100);
        playerRef.current.playVideo();
      }
    };

    window.addEventListener("pointerdown", unlockOnFirstTouch, { once: true });
    window.addEventListener("keydown", unlockOnFirstTouch, { once: true });

    return () => {
      isMounted = false;
      window.removeEventListener("pointerdown", unlockOnFirstTouch);
      window.removeEventListener("keydown", unlockOnFirstTouch);
      if (playerRef.current && typeof playerRef.current.destroy === "function") {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (!playerRef.current || !isReady) return;
    if (isPlaying) {
      playerRef.current.pauseVideo();
      setIsPlaying(false);
    } else {
      playerRef.current.unMute();
      playerRef.current.setVolume(100);
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  };

  return (
    <>
      <div className="fixed -left-[9999px] -top-[9999px] w-[200px] h-[200px] opacity-0 pointer-events-none">
        <div ref={containerRef} />
      </div>

      <button
        type="button"
        onClick={toggleMusic}
        aria-label="Toggle Pokemon Theme Music"
        className="fixed top-3 right-3 z-50 px-3.5 py-2 rounded-full bg-zinc-900/90 backdrop-blur-md border border-amber-400/60 hover:border-amber-300 text-xs sm:text-sm font-bold text-amber-300 cursor-pointer active:scale-95 transition-transform shadow-lg"
      >
        {isPlaying ? "🔊 Playing" : "▶️ Play Theme"}
      </button>
    </>
  );
};

export default PokemonBgmPlayer;
