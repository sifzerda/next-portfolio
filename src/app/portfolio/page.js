// src/app/portfolio/page.js
"use client";

import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import apps from "./apps";

export default function PortfolioPage() {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  const [selectedApp, setSelectedApp] = useState(apps[0]);

  useEffect(() => {
    const interval = setInterval(() => setCurrentDateTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Phones only: show the card that fills most of the space below the panel
  const panelRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const phone = window.matchMedia("(max-width: 639px)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!phone.matches || !panelRef.current) return;
      const top = panelRef.current.getBoundingClientRect().bottom;
      let best = -1;
      let bestVisible = 0;
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, top);
        if (visible > bestVisible + 1) {
          best = i;
          bestVisible = visible;
        }
      });
      if (best >= 0) setSelectedApp(apps[best]);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // capture: true also catches scrolling inside a layout wrapper
    window.addEventListener("scroll", onScroll, { capture: true, passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const day = currentDateTime.getDate();
  const month = currentDateTime.getMonth() + 1;
  const year = currentDateTime.getFullYear();
  const time = currentDateTime.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: true });

  return (
    <div className="w-full flex flex-col items-center justify-center p-4 pb-30">
      <div className="border border-zinc-300 bg-[radial-gradient(circle_at_top_left,_rgba(26,75,207,1), transparent_60%)] rounded-sm cursor-default w-full max-w-7xl">

        <div className="flex flex-col sm:grid sm:grid-cols-[1fr_240px] md:grid-cols-[1fr_280px]">
          {/* LEFT */}
          <div className="contents sm:block sm:relative sm:border-r border-zinc-300/60 sm:p-6 md:p-8">
            <div className="hidden sm:block absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(70,140,255,0.15), transparent_55%)] pointer-events-none" />

            <div className="contents sm:relative sm:z-10 sm:flex sm:flex-col sm:gap-12">
              {/* HEADER */}
              <div className="order-1 p-6 sm:p-0">
                <div className="flex justify-between mb-6 uppercase text-[11px] tracking-[0.3em] text-zinc-100 font-semibold">
                  <span>React</span>
                  <span>Next.js</span>
                  <span>Vercel</span>
                </div>

                <h1 className="text-[#2cff66] uppercase font-black text-5xl sm:text-6xl md:text-7xl"
                  style={{ fontFamily: "Impact, sans-serif", textShadow: "0 0 12px rgba(44,255,102,0.35)" }}>
                  My Projects
                </h1>
              </div>

              {/* GRID */}
              <div className="order-3 px-6 pb-6 sm:p-0 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {apps.map((app, idx) => (
                  <div key={app.title} ref={(el) => { cardRefs.current[idx] = el; }} onClick={() => setSelectedApp(app)}
                    className={`bg-[#0b1522] rounded-md p-4 flex flex-col border cursor-pointer hover:border-[#39ff63] transition
    ${selectedApp === app
                        ? "border-[#39ff63] ring-1 ring-[#39ff63]"
                        : "border-zinc-500"
                      }`}>

                    {/* ✅ SQUARE IMAGE */}
                    <div className="w-full aspect-square bg-black rounded-md mb-4 border border-zinc-300 p-0.5 flex items-center justify-center overflow-hidden">
                      <img
                        src={app.image}
                        alt={app.title}
                        className="w-full h-full object-contain transition duration-200 hover:brightness-50"
                      />
                    </div>

                    <h3 className="text-[#39ff63] font-bold text-lg uppercase mb-2">
                      {app.title}
                    </h3>

                    <p className="text-zinc-200 text-sm mb-4">
                      {app.description}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {app.tech.map((tech, i) => (
                        <span key={i} className="text-[9px] uppercase text-zinc-400 border border-zinc-500 px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={app.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="mt-auto text-xs uppercase font-bold border border-[#39ff63] text-[#39ff63] py-2 text-center rounded hover:bg-[#39ff63] hover:text-black transition"
                    >
                      Launch
                    </a>

                  </div>
                ))}
              </div>

              <Link href="https://github.com/sifzerda"
                className="order-4 mx-6 mb-6 sm:hidden border border-[#39ff63] text-[#39ff63] py-3 text-center uppercase text-xs font-bold">
                My GitHub
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <aside ref={panelRef} className="order-2 sticky top-11.25 z-30 h-[min(50dvh,345px)] pointer-events-none sm:pointer-events-auto sm:order-0 sm:static sm:z-auto sm:h-auto sm:border border-zinc-300/60 sm:bg-linear-to-b from-[#08131f] via-[#1a4bcf] to-[#06111b] sm:p-6 flex flex-col justify-between text-zinc-100">

            <div className="pointer-events-auto max-h-full overflow-hidden p-3 border border-zinc-300/60 bg-linear-to-b from-[#08131f]/75 via-[#1a4bcf]/65 to-[#06111b]/75 backdrop-blur-lg sm:backdrop-blur-none sm:p-0 sm:border-0 sm:bg-none flex flex-col gap-2 sm:gap-4 sm:sticky sm:top-15.25 sm:max-h-[calc(100dvh-77px)] sm:overflow-y-auto">
              <div className="hidden sm:block bg-[#0b1522] border border-zinc-500/30 px-3 py-2 text-[10px] uppercase">

                <div className="flex justify-between">
                  <span>Developer</span>
                  <span className="text-[#39ff63]">Troy Damon</span>
                </div>

                <div className="flex justify-between">
                  <span>Date</span>
                  <span className="text-[#39ff63]">{day}/{month}/{year}</span>
                </div>


                <div className="flex justify-between">
                  <span>Time</span>
                  <span className="text-[#39ff63]">{time}</span>
                </div>
              </div>

              {/* =================== APP INFO =================== */}

              <div className="flex flex-col gap-2 sm:gap-5">

                {/* SECTION TITLE */}
                <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-zinc-100 border-b border-zinc-300/40 pb-2">
                  App Info
                </h2>

                {/* APP TITLE */}
                <div>
                  <p className="text-[10px] uppercase text-zinc-300 sm:mb-1">
                    Name:
                  </p>

                  <h2 className="text-[#39ff63] text-xl sm:text-2xl font-black uppercase">
                    {selectedApp.title}
                  </h2>
                </div>

                {/* TYPE */}
                <div>
                  <p className="text-[10px] uppercase text-zinc-300 sm:mb-1">
                    Type:
                  </p>

                  <p className="text-[#39ff63] text-sm sm:text-lg font-bold">
                    {selectedApp.type}
                  </p>
                </div>

                {/* FRAMEWORK */}
                <div>
                  <p className="text-[10px] uppercase text-zinc-300 sm:mb-1">
                    Framework:
                  </p>

                  <p className="text-[#39ff63] text-sm sm:text-lg font-bold">
                    {selectedApp.framework}
                  </p>
                </div>

                {/* TECH STACK */}
                <div>
                  <p className="text-[10px] uppercase text-zinc-300 mb-1 sm:mb-2">
                    Tech Stack:
                  </p>

                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    {selectedApp.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] uppercase font-semibold text-[#39ff63] bg-[#0b1522] border border-[#39ff63]/50 px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* DESCRIPTION */}
                <div>
                  <p className="text-[10px] uppercase text-zinc-300 mb-1 sm:mb-2">
                    Description:
                  </p>

                  <p className="text-xs sm:text-sm text-zinc-100 sm:leading-relaxed line-clamp-3 sm:line-clamp-none">
                    {selectedApp.description}
                  </p>
                </div>

              </div>

            </div>

            <Link href="https://github.com/sifzerda"
              className="hidden sm:block mt-12 border border-[#39ff63] text-[#39ff63] py-3 text-center uppercase text-xs font-bold hover:bg-[#39ff63] hover:text-black transition">
              My GitHub
            </Link>

          </aside>
        </div>
      </div>
    </div>
  );
}