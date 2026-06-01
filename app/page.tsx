"use client";

import { useEffect, useState } from "react";

export default function NexonStudio() {
  // Prevents Next.js Server-Side Hydration mismatch for HTML5 videos
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Set to true once the page is fully mounted in the browser
    setIsMounted(true);

    // Fade reveal animation on scroll
    const elements = document.querySelectorAll(".fade");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("show");
      });
    });
    elements.forEach((el) => observer.observe(el));

    // Magnetic button interactive physics
    const btn = document.querySelector(".magnetic");
    if (btn) {
      const element = btn as HTMLElement;
      const move = (e: MouseEvent) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        element.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
      };
      const reset = () => {
        element.style.transform = "translate(0,0)";
      };
      element.addEventListener("mousemove", move as EventListener);
      element.addEventListener("mouseleave", reset as EventListener);
    }

    // Dynamic background mouse tracking movement
    const bg = document.querySelector(".bg-effect");
    const moveBg = (e: MouseEvent) => {
      if (bg) {
        (bg as HTMLElement).style.backgroundPosition = `${e.clientX / 25}px ${
          e.clientY / 25
        }px`;
      }
    };
    window.addEventListener("mousemove", moveBg as EventListener);

    return () => {
      window.removeEventListener("mousemove", moveBg as EventListener);
    };
  }, []);

  // Portfolio Video Data Mapping with your real working video URLs and aspect ratios
  const videos = [
    {
      title: "Hero Product",
      video: "https://files.catbox.moe/1fmfep.mp4",
      aspect: "16/9",
    },
    {
      title: "Cinematic Showcase",
      video: "https://files.catbox.moe/y8g2gd.mp4",
      aspect: "16/9",
    },
    {
      title: "Vertical Campaign Ads 01",
      video: "https://files.catbox.moe/5yv7e9.mp4",
      aspect: "9/16",
    },
    {
      title: "Vertical Campaign Ads 02",
      video: "https://files.catbox.moe/aw2f4v.mp4",
      aspect: "9/16",
    },
  ];

  return (
    <div className="page bg-[#020202] text-white overflow-x-hidden antialiased selection:bg-white selection:text-black">
      {/* GLOBAL FIXED 3D RADIAL BACKGROUND GRADIENT */}
      <div className="bg-effect"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,rgba(24,24,27,0.4),transparent_70%)] pointer-events-none z-0"></div>

      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center text-center">
        {/* WEBM/MP4 OPTIMIZED HERO BACKGROUND VIDEO - Loads safely on client side */}
        {isMounted && (
          <video
            src="https://files.catbox.moe/1fmfep.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="absolute w-full h-full object-cover opacity-[0.28] pointer-events-none z-0"
          />
        )}

        {/* Cinematic Master Graded Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#020202] z-10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#020202_95%)] z-10"></div>

        <div className="relative z-20 px-6 max-w-3xl fade">
          <p className="text-xs tracking-[8px] text-zinc-500 mb-6 font-medium drop-shadow-sm">
            CGI • AI • MOTION
          </p>

          <h1 className="text-5xl md:text-[90px] font-bold leading-tight tracking-tight text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">
            Cinematic Ads <br /> That Capture Attention
          </h1>

          <p className="mt-6 text-[#A1A1AA] text-lg font-light tracking-wide max-w-xl mx-auto">
            We create high-impact visuals for modern brands.
          </p>

          <button className="magnetic mt-10 shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_45px_rgba(255,255,255,0.3)] transition-shadow duration-300">
            Start a Project
          </button>
        </div>
      </section>

      {/* BRAND POSITIONING STATEMENT */}
      <section className="py-32 text-center max-w-2xl mx-auto px-6 fade relative z-20">
        <p className="text-[#A1A1AA] text-lg font-light leading-relaxed tracking-wide">
          We design visuals that stand out in a crowded digital world. Every
          project is built to capture attention instantly.
        </p>
      </section>

      {/* SELECTED WORK GRID (PORTFOLIO SHOWCASE WITH 3D POP COLOURING) */}
      <section className="max-w-6xl mx-auto px-6 py-32 space-y-32 relative z-20">
        <h2 className="text-4xl md:text-6xl font-bold text-center tracking-tight fade text-white">
          Selected Work
        </h2>

        {videos.map((item, i) => (
          <div key={i} className="grid md:grid-cols-2 gap-16 items-center fade">
            {/* Video Container Frame - Configured to support both 16:9 and 9:16 layouts gracefully */}
            <div
              className="overflow-hidden rounded-2xl bg-zinc-950/60 border border-zinc-800/40 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] transition-all duration-500 hover:border-zinc-700 hover:shadow-[0_30px_70px_rgba(0,0,0,0.95)] w-full max-h-[520px] mx-auto"
              style={{ aspectRatio: item.aspect }}
            >
              {isMounted && (
                <video
                  src={item.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover hover:scale-102 transition duration-1000 ease-out pointer-events-none"
                />
              )}
            </div>

            <div className="space-y-4">
              <h3 className="text-3xl font-semibold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-4 text-[#A1A1AA] font-light leading-relaxed">
                Designed to engage, attract and convert attention into impact.
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* CORE SERVICES SECTION */}
      <section className="py-32 bg-[#050506] border-t border-b border-zinc-900/60 relative z-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 tracking-tight fade text-white">
            Services
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "CGI Advertising",
              "AI Campaigns",
              "Motion Ads",
              "Creative Direction",
            ].map((item, i) => (
              <div
                key={i}
                className="p-8 border border-zinc-800/40 bg-zinc-900/10 backdrop-blur-md rounded-xl text-center hover:border-zinc-700 hover:bg-zinc-900/30 transition duration-500 shadow-sm fade"
              >
                <span className="text-zinc-200 font-medium tracking-wide">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION / CONTACT */}
      <section className="py-32 text-center fade relative z-20">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
          Let’s Create Something Powerful
        </h2>

        <p className="mt-4 text-[#A1A1AA] font-light tracking-wide">
          Have an idea? Let’s turn it into a cinematic visual.
        </p>

        <div className="mt-8">
          <button className="magnetic shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_45px_rgba(255,255,255,0.3)] transition-shadow duration-300">
            Start a Project
          </button>
        </div>
      </section>

      {/* EMBEDDED GLOBAL ULTRALUXURY STYLESHEET */}
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
          background-color: #020202;
        }

        .page {
          animation: fadeIn 1.2s cubic-bezier(0.2, 1, 0.2, 1);
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fade {
          opacity: 0;
          transform: translateY(35px);
          will-change: transform, opacity;
        }

        .fade.show {
          opacity: 1;
          transform: translateY(0);
          transition: all 1s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .magnetic {
          padding: 12px 30px;
          border-radius: 999px;
          background: white;
          color: black;
          font-weight: 600;
          will-change: transform;
          transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1),
            background-color 0.4s ease, color 0.4s ease;
        }

        .bg-effect {
          position: fixed;
          width: 100%;
          height: 100%;
          background: radial-gradient(
            circle at 50% 50%,
            #0d0d11 0%,
            #020202 100%
          );
          z-index: -1;
          top: 0;
          left: 0;
        }
      `}</style>
    </div>
  );
}
