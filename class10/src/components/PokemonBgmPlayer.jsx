import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

const YOUTUBE_VIDEO_ID = "JuYeHPFR3f0";

const PokemonBgmPlayer = forwardRef((_, ref) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef(null);
  const containerRef = useRef(null);
  const userPausedRef = useRef(false);

  const triggerPlay = () => {
    if (userPausedRef.current) return;
    if (playerRef.current && typeof playerRef.current.playVideo === "function") {
      playerRef.current.unMute();
      playerRef.current.setVolume(100);
      playerRef.current.playVideo();
    }
  };

  useImperativeHandle(ref, () => ({
    startMusic: () => {
      triggerPlay();
    },
  }));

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

    const handleFirstGesture = () => {
      triggerPlay();
    };

    window.addEventListener("pointerdown", handleFirstGesture);
    window.addEventListener("touchstart", handleFirstGesture);
    window.addEventListener("keydown", handleFirstGesture);

    return () => {
      isMounted = false;
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("touchstart", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
      if (playerRef.current && typeof playerRef.current.destroy === "function") {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, []);

  const toggleMusic = (e) => {
    e.stopPropagation();
    if (!playerRef.current || typeof playerRef.current.playVideo !== "function") {
      return;
    }
    if (isPlaying) {
      userPausedRef.current = true;
      playerRef.current.pauseVideo();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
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
});

export default PokemonBgmPlayer;
