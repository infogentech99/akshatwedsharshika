"use client";

import { useEffect, useRef, useState } from "react";

export default function IntroVideo({ onFinish, onComplete, onStart, onReady }) {
  const videoRef = useRef(null);
  const readyCalledRef = useRef(false);
  const endedRef = useRef(false);
  const [started, setStarted] = useState(false);
  const [hide, setHide] = useState(false);
  const [show, setShow] = useState(true);

  const notifyReady = () => {
    if (readyCalledRef.current) return;
    readyCalledRef.current = true;
    onReady?.();
  };

  useEffect(() => {
    if (show) {
      document.body.style.position = "fixed";
      document.body.style.top = "0";
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
    };
  }, [show]);

  useEffect(() => {
    const video = videoRef.current;
    // Handle already-buffered/cached video before listeners attached
    if (video && video.readyState >= 4) {
      notifyReady();
      return;
    }

    // Fallback in case a browser (e.g. iOS Safari) defers video preload until interaction
    const fallbackTimer = setTimeout(() => {
      notifyReady();
    }, 4000);

    return () => clearTimeout(fallbackTimer);
  }, []);

  const handleEnd = () => {
    if (endedRef.current) return;
    endedRef.current = true;
    notifyReady();
    onComplete?.();
    setHide(true);
    setTimeout(() => {
      setShow(false);
      onFinish?.();
    }, 700);
  };

  const playVideo = async () => {
    const video = videoRef.current;
    if (!video || started) return;
    notifyReady();
    onStart?.();
    try {
      setStarted(true);
      await video.play();
    } catch (e) {
      console.log(e);
      if (video.error) {
        handleEnd();
        return;
      }
      setStarted(false);
    }
  };

  if (!show) return null;
  return (
    <div
      onClick={playVideo}
      className={`fixed inset-0 z-[999999] cursor-pointer bg-[#faf4e8] transition-opacity duration-700 ${
        hide ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ height: "100%" }}
    >
      <video
        ref={videoRef}
        poster="/assets/hero-poster.png"
        playsInline
        webkit-playsinline="true"
        muted
        preload="auto"
        onCanPlayThrough={notifyReady}
        onError={notifyReady}
        onEnded={handleEnd}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          pointerEvents: "none",
        }}
      >
        <source src="/assets/hero_video.webm" type="video/webm" />
      </video>
    </div>
  );
}