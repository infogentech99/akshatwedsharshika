"use client";

import { useEffect, useState, useRef } from "react";
import HeroSection from "./components/HeroSection";
import SecondSection from "./components/SecondSection";
import IntroVideo from "./components/IntroVideo";
import RoseHeroTemp from "./components/RoseHeroTemp";
export default function Home() {
  const audioRef = useRef(null);
  const backgroundVideoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);

  const [showScroll, setShowScroll] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY < 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio || started) return;
    try {
      audio.volume = 0.3;
      await audio.play();
      setStarted(true);
      setPlaying(true);
    } catch (err) {
      console.log("Audio play failed:", err);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch (err) {
        console.log("Audio play failed:", err);
      }
    }
  };

  const startBackgroundVideo = async () => {
    const video = backgroundVideoRef.current;
    if (!video) return;
    try {
      await video.play();
    } catch (err) {
      console.error("Background video playback failed:", err);
    }
  };

  useEffect(() => {
    if (started) return;
    const handler = () => startMusic();
    window.addEventListener("click", handler);
    window.addEventListener("touchstart", handler);
    return () => {
      window.removeEventListener("click", handler);
      window.removeEventListener("touchstart", handler);
    };
  }, [started]);
  return (
    <>
      <button
        onClick={(e) => {
          e.stopPropagation();
          started ? toggleMusic() : startMusic();
        }}
        className="fixed top-4 right-4 z-50 bg-[#A26700] text-white px-3 py-2 rounded-xl text-xl"
      >
        {playing ? "⏸" : "▶"}
      </button>

      <audio
        ref={audioRef}
        src="/assets/song.mp3"
        loop
        preload="auto"
        playsInline
      />

      <div className="fixed bottom-20 right-2 z-50 flex flex-col items-center">
        <button
          type="button"
          onClick={() => {
            window.scrollBy({
              top: window.innerHeight * 0.7,
              behavior: "smooth",
            });
          }}
          className="flex flex-col items-center gap-2 text-[#A26700]"
          aria-label="Scroll down to explore"
        >
          <span className="flex h-12 w-5 items-center justify-center rounded-full border-2 border-[#A26700]  cursor-pointer">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m7 10 5 5 5-5" />
              <path d="m7 5 5 5 5-5" />
            </svg>
          </span>

          <span className="animate-pulse text-[10px] tracking-[1px] poppins-bold  font-bold text-[#A26700]">
            SCROLL <br /> DOWN
          </span>
        </button>
      </div>

      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
          <video
          ref={backgroundVideoRef}
          src="/assets/priyanka.webm"
          autoPlay
          loop
          muted
          playsInline
          webkit-playsinline="true"
          preload="auto"
          className="block w-full h-[950px] md:h-auto lg:h-auto object-cover"
        /> 
         <div className="pointer-events-none fixed inset-0 z-20 h-screen w-screen">
    <RoseHeroTemp />
  </div>
        <IntroVideo onStart={startBackgroundVideo} />
        <HeroSection />
        <SecondSection />
      </div>
    </>
  );
}
