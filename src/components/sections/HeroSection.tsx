"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

// Bright, daylight property interior & exterior videos, self-hosted in public/videos/hero.
// Sources (commercial use allowed, no attribution required; see each site's licence page):
// - interior-luxury-home: pexels.com/video/modern-luxury-interiors-with-spacious-design-31617692
// - interior-white-living-room: pexels.com/video/a-modern-living-room-7533207
// - exterior-stone-estate: coverr.co/videos/villa-with-a-swimming-pool-iozxsbfseu
// - exterior-beachfront-villa: coverr.co/videos/villas-by-the-beach-zlrf4arczq
const HERO_VIDEOS = [
  {
    id: "interior-luxury-home",
    label: "Modern Luxury Residence (Interior)",
    url: "/videos/hero/interior-luxury-home.mp4",
    mobileUrl: "/videos/hero/interior-luxury-home-mobile.mp4",
    poster: "/videos/hero/interior-luxury-home.jpg"
  },
  {
    id: "exterior-stone-estate",
    label: "Stone Country Estate (Exterior)",
    url: "/videos/hero/exterior-stone-estate.mp4",
    mobileUrl: "/videos/hero/exterior-stone-estate-mobile.mp4",
    poster: "/videos/hero/exterior-stone-estate.jpg"
  },
  {
    id: "interior-white-living-room",
    label: "Sunlit Living Room (Interior)",
    url: "/videos/hero/interior-white-living-room.mp4",
    mobileUrl: "/videos/hero/interior-white-living-room-mobile.mp4",
    poster: "/videos/hero/interior-white-living-room.jpg"
  },
  {
    id: "exterior-beachfront-villa",
    label: "Beachfront Villa Drone (Exterior)",
    url: "/videos/hero/exterior-beachfront-villa.mp4",
    mobileUrl: "/videos/hero/exterior-beachfront-villa-mobile.mp4",
    poster: "/videos/hero/exterior-beachfront-villa.jpg"
  }
];

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const requestedVideos = useRef(new Set<number>());

  // Randomly select starting video on page load
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);

  // Stays false on the server and for visitors on Data Saver, 2G or reduced motion, who get the poster image only
  const [videoEnabled, setVideoEnabled] = useState(false);
  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * HERO_VIDEOS.length);
    setActiveVideoIndex(randomIndex);

    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    const slowConnection = Boolean(connection?.saveData) || /2g/.test(connection?.effectiveType ?? "");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setVideoEnabled(!slowConnection && !reducedMotion);
  }, []);

  // Stop playback while the hero is scrolled out of view
  useEffect(() => {
    const hero = containerRef.current;
    if (!hero || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver((entries) => {
      setHeroInView(entries[0]?.isIntersecting ?? true);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // Only download the visible video and the next one, so visitors don't pay for clips they never see
  const nextVideoIndex = (activeVideoIndex + 1) % HERO_VIDEOS.length;
  if (videoEnabled) {
    requestedVideos.current.add(activeVideoIndex);
    requestedVideos.current.add(nextVideoIndex);
  }

  // A newly selected video always starts from the beginning
  useEffect(() => {
    const currentVideo = videoRefs.current[activeVideoIndex];
    if (currentVideo && videoEnabled) {
      currentVideo.currentTime = 0;
    }
  }, [activeVideoIndex, videoEnabled]);

  // Only the visible video plays, and only while the hero is on screen
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (video && idx !== activeVideoIndex) video.pause();
    });

    const currentVideo = videoRefs.current[activeVideoIndex];
    if (!currentVideo || !videoEnabled) return;

    if (heroInView) {
      currentVideo.play().catch(() => {
        // Autoplay can be refused (e.g. iOS Low Power Mode); the poster stays visible
      });
    } else {
      currentVideo.pause();
    }
  }, [activeVideoIndex, videoEnabled, heroInView]);

  // When the visible video completes playing, automatically transition to the next video
  const handleVideoEnded = (endedIndex: number) => {
    setActiveVideoIndex((prev) => (prev === endedIndex ? (prev + 1) % HERO_VIDEOS.length : prev));
  };

  // Scroll dynamics inspired by John Taylor
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Cinematic background video scale on scroll
  const videoScale = useTransform(smoothProgress, [0, 1], [1, 1.1]);

  // Headline parallax shift and soft fade as user scrolls
  const textY = useTransform(smoothProgress, [0, 1], ["0px", "-70px"]);
  const textOpacity = useTransform(smoothProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={containerRef} className="hero-viewport relative bg-background w-full overflow-hidden select-none">
      {/* Full-bleed video background container */}
      <motion.div
        style={{ scale: videoScale }}
        className="absolute inset-0 h-full w-full overflow-hidden"
      >
        {HERO_VIDEOS.map((vid, idx) => (
          <div
            key={vid.id}
            className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out ${
              idx === activeVideoIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <video
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              muted
              playsInline
              preload={idx === activeVideoIndex ? "auto" : "metadata"}
              poster={idx === activeVideoIndex || requestedVideos.current.has(idx) ? vid.poster : undefined}
              onEnded={() => handleVideoEnded(idx)}
              className="absolute inset-0 h-full w-full object-cover"
            >
              {requestedVideos.current.has(idx) && (
                <>
                  <source media="(max-width: 767px)" src={vid.mobileUrl} type="video/mp4" />
                  <source src={vid.url} type="video/mp4" />
                </>
              )}
            </video>
          </div>
        ))}

        {/* Light overlay: keeps the footage bright, with a soft scrim behind the headline for legibility */}
        <div
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.06) 38%, rgba(0,0,0,0.06) 75%, rgba(0,0,0,0.2) 100%), radial-gradient(ellipse 62% 40% at 50% 50%, rgba(0,0,0,0.36) 0%, rgba(0,0,0,0) 100%)"
          }}
        />
      </motion.div>

      {/* Headline Layer: Only 'Your Global Partner in Real Estate & Finance.' */}
      <motion.div
        style={{
          y: textY,
          opacity: textOpacity
        }}
        className="absolute inset-0 z-30 flex flex-col items-center px-6 pt-[76px] sm:pt-[92px] pb-8 [@media(max-height:480px)]:pb-3 text-center select-none pointer-events-none"
      >
        {/* Headline and controls share one column, so they cannot overlap however short the screen is */}
        <div className="flex min-h-0 w-full flex-1 items-center justify-center pb-3">
          <h1
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl [@media(max-height:480px)]:text-3xl text-white max-w-5xl tracking-tight leading-[1.1] drop-shadow-[0_6px_30px_rgba(0,0,0,0.95)] font-bold"
            style={{
              letterSpacing: "-0.03em"
            }}
          >
            Your Global Partner in Real Estate & Finance.
          </h1>
        </div>

        {/* Minimal John Taylor Scroll Cue & Interactive Video Pagination Dots */}
        <div className="flex shrink-0 flex-col items-center gap-3 text-white/80 pointer-events-auto">
          {/* Interactive Video Switcher Dots */}
          <div className="flex items-center bg-black/40 backdrop-blur-md px-1.5 rounded-full border border-white/20 shadow-lg">
            {HERO_VIDEOS.map((vid, idx) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => setActiveVideoIndex(idx)}
                className="group flex h-[44px] min-w-[40px] items-center justify-center"
                title={vid.label}
                aria-label={`Switch to: ${vid.label}`}
              >
                <span
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeVideoIndex
                      ? "w-7 bg-legacy-red shadow-[0_0_10px_#e1122d]"
                      : "w-1.5 bg-white/40 group-hover:bg-white/80"
                  }`}
                />
              </button>
            ))}
          </div>

          <span className="[@media(max-height:480px)]:hidden text-[10px] tracking-[0.3em] uppercase font-mono text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
            Scroll to explore
          </span>
          <div className="[@media(max-height:480px)]:hidden h-6 w-px bg-gradient-to-b from-white/80 to-transparent animate-pulse" />
        </div>
      </motion.div>
    </section>
  );
}
