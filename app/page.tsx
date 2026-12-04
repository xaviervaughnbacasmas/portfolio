"use client";

import React, { useState, useEffect, useRef } from "react";

type Category = "ALL" | "MOBILE" | "WEB" | "ACADEMIC";

const PROFILE = {
  name: "XAVIER VAUGHN",
  fullName: "XAVIER VAUGHN BACASMAS",
  role: "Mobile & Web Developer",
  location: "Davao City, Philippines",
  github: "xaviervaughnbacasmas",
  gmail: "xaviervbacasmas@gmail.com",
  facebookUrl: "https://www.facebook.com/xavier.bacasmas",
  facebookHandle: "fb.com/xavier.bacasmas",
};

const TECH_STACK = [
  {
    category: "LANGUAGES",
    color: "text-[#00f0ff]",
    items: ["Java", "Kotlin", "TypeScript", "JavaScript", "HTML", "CSS", "SQL"],
  },
  {
    category: "FRAMEWORKS & LIBRARIES",
    color: "text-[#39ff14]",
    items: ["Android SDK", "Next.js", "React", "Tailwind CSS"],
  },
  {
    category: "TOOLS & CLOUD",
    color: "text-[#ffd700]",
    items: ["Firebase Auth", "Cloud Firestore", "Git", "GitHub", "Vercel"],
  },
];

const REPOS: {
  id: number;
  name: string;
  category: Exclude<Category, "ALL">;
  desc: string;
  lang: string;
  url: string;
}[] = [
  {
    id: 1,
    name: "xavier-project",
    category: "WEB",
    desc: "Personal development project showcasing core web and software engineering work.",
    lang: "Project",
    url: `https://github.com/${PROFILE.github}/xavier-project`,
  },
  {
    id: 2,
    name: "HCI-XAVIER-PROJECT",
    category: "ACADEMIC",
    desc: "Human-Computer Interaction project focused on intuitive interface design and usability.",
    lang: "UI / UX",
    url: `https://github.com/${PROFILE.github}/HCI-XAVIER-PROJECT`,
  },
  {
    id: 3,
    name: "cc103-project",
    category: "ACADEMIC",
    desc: "CC103 coursework project implementing structured programming and core logic.",
    lang: "Coursework",
    url: `https://github.com/${PROFILE.github}/cc103-project`,
  },
  {
    id: 4,
    name: "StudentCard",
    category: "MOBILE",
    desc: "Digital student ID card application for organizing and displaying student details.",
    lang: "App",
    url: `https://github.com/${PROFILE.github}/StudentCard`,
  },
  {
    id: 5,
    name: "Anrdroid-Firestore-Authentication",
    category: "MOBILE",
    desc: "Android application integrating Firebase Authentication and Cloud Firestore.",
    lang: "Android",
    url: `https://github.com/${PROFILE.github}/Anrdroid-Firestore-Authentication`,
  },
  {
    id: 6,
    name: "MyNotes-App",
    category: "MOBILE",
    desc: "Personal notes management app with clean CRUD functionality and structured storage.",
    lang: "Mobile",
    url: `https://github.com/${PROFILE.github}/MyNotes-App`,
  },
];

const SKILLS = [
  { name: "Next.js / React", level: 90, color: "bg-[#00f0ff]" },
  { name: "Tailwind CSS", level: 92, color: "bg-[#39ff14]" },
  { name: "Android / Firebase", level: 85, color: "bg-[#ffd700]" },
  { name: "UI/UX & HCI Design", level: 88, color: "bg-[#ff2a85]" },
];

const FLOORS = [
  { id: "floor-1", label: "F1", name: "LOBBY" },
  { id: "floor-2", label: "F2", name: "REPOS" },
  { id: "floor-3", label: "F3", name: "RESUME" },
  { id: "floor-4", label: "F4", name: "COMMS" },
];

const SPRITES = {
  invaderA: [
    "00100000100",
    "00010001000",
    "00111111100",
    "01101110110",
    "11111111111",
    "10111111101",
    "10100000101",
    "00011011000",
  ],
  invaderB: [
    "00100000100",
    "10010001001",
    "10111111101",
    "11101110111",
    "11111111111",
    "01111111110",
    "00100000100",
    "01000000010",
  ],
  ghost: [
    "00111100",
    "01111110",
    "11011011",
    "11011011",
    "11111111",
    "11111111",
    "11111111",
    "10100101",
  ],
  chomperOpen: [
    "0011100",
    "0111110",
    "1111000",
    "1110000",
    "1111000",
    "0111110",
    "0011100",
  ],
  chomperClosed: [
    "0011100",
    "0111110",
    "1111111",
    "1111111",
    "1111111",
    "0111110",
    "0011100",
  ],
  ship: [
    "0001000",
    "0011100",
    "0011100",
    "0111110",
    "1101011",
    "1111111",
    "1001001",
  ],
};

function drawSprite(
  ctx: CanvasRenderingContext2D,
  grid: string[],
  x: number,
  y: number,
  pixelSize: number,
  color: string,
  flipX = false
) {
  ctx.fillStyle = color;
  const cols = grid[0].length;
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "1") {
        const drawCol = flipX ? cols - 1 - c : c;
        ctx.fillRect(
          Math.floor(x + drawCol * pixelSize),
          Math.floor(y + r * pixelSize),
          pixelSize,
          pixelSize
        );
      }
    }
  }
}

function ArcadeBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const colors = ["#00f0ff", "#39ff14", "#ffd700", "#ff2a85", "#e8e8ff"];

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() > 0.8 ? 4 : 2,
      speedY: 0.15 + Math.random() * 0.4,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0.2 + Math.random() * 0.5,
      twinkleSpeed: 0.01 + Math.random() * 0.025,
      phase: Math.random() * Math.PI * 2,
    }));

    type SpriteKind = "invader" | "ghost" | "chomper" | "ship";
    const spriteConfigs: { kind: SpriteKind; color: string }[] = [
      { kind: "invader", color: "#39ff14" },
      { kind: "invader", color: "#00f0ff" },
      { kind: "ghost", color: "#ff2a85" },
      { kind: "ghost", color: "#00f0ff" },
      { kind: "chomper", color: "#ffd700" },
      { kind: "ship", color: "#e8e8ff" },
      { kind: "invader", color: "#ffd700" },
      { kind: "ghost", color: "#ff2a85" },
    ];

    const actors = spriteConfigs.map((cfg, i) => {
      const dir = i % 2 === 0 ? 1 : -1;
      return {
        kind: cfg.kind,
        color: cfg.color,
        x: Math.random() * width,
        y: 80 + ((i * 115) % Math.max(300, height - 120)),
        vx: dir * (0.35 + Math.random() * 0.45),
        pixelSize: 3,
        bobPhase: Math.random() * Math.PI * 2,
        bobSpeed: 0.02 + Math.random() * 0.02,
      };
    });

    let gridOffset = 0;
    const gridSize = 48;
    let frameCount = 0;

    const render = () => {
      frameCount++;
      ctx.clearRect(0, 0, width, height);

      gridOffset = (gridOffset + 0.25) % gridSize;
      ctx.strokeStyle = "rgba(0, 240, 255, 0.05)";
      ctx.lineWidth = 1;

      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = gridOffset; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      for (const p of particles) {
        p.y -= p.speedY;
        p.phase += p.twinkleSpeed;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * (0.5 + 0.5 * Math.sin(p.phase));
        ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
      }

      const toggleFrame = Math.floor(frameCount / 22) % 2 === 0;
      ctx.globalAlpha = 0.22;

      for (const a of actors) {
        a.x += a.vx;
        a.bobPhase += a.bobSpeed;
        const yOffset = Math.sin(a.bobPhase) * 6;

        if (a.vx > 0 && a.x > width + 50) a.x = -50;
        if (a.vx < 0 && a.x < -50) a.x = width + 50;

        let grid = SPRITES.ghost;
        if (a.kind === "invader") {
          grid = toggleFrame ? SPRITES.invaderA : SPRITES.invaderB;
        } else if (a.kind === "chomper") {
          grid = toggleFrame ? SPRITES.chomperOpen : SPRITES.chomperClosed;
        } else if (a.kind === "ship") {
          grid = SPRITES.ship;
        }

        drawSprite(ctx, grid, a.x, a.y + yOffset, a.pixelSize, a.color, a.vx < 0);
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}

export default function PixelPortfolio() {
  const [sfxOn, setSfxOn] = useState(false);
  const [filter, setFilter] = useState<Category>("ALL");
  const [avatarError, setAvatarError] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [fastNoteImgError, setFastNoteImgError] = useState(false);

  const [scrollPct, setScrollPct] = useState(0);
  const [scrollDir, setScrollDir] = useState<"UP" | "DOWN" | "IDLE">("IDLE");
  const [currentFloor, setCurrentFloor] = useState(1);
  const lastScrollY = useRef(0);
  const idleTimer = useRef<NodeJS.Timeout | null>(null);

  const playBeep = (freq = 520, duration = 0.06) => {
    if (!sfxOn || typeof window === "undefined") return;
    try {
      const ctx = new window.AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.value = freq;
      gain.gain.value = 0.04;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {}
  };

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;

      setScrollPct(pct);
      setScrollDir(y > lastScrollY.current ? "DOWN" : y < lastScrollY.current ? "UP" : "IDLE");
      lastScrollY.current = y;
      setCurrentFloor(pct < 25 ? 1 : pct < 58 ? 2 : pct < 82 ? 3 : 4);

      if (idleTimer.current) clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => setScrollDir("IDLE"), 180);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredRepos =
    filter === "ALL" ? REPOS : REPOS.filter((r) => r.category === filter);

  return (
    <div className="min-h-screen bg-[#0d0d1a] relative overflow-x-hidden pr-14 sm:pr-20">
      <ArcadeBackground />

      {/* TOP HUD */}
      <header className="sticky top-0 z-40 bg-[#0d0d1a]/95 border-b-4 border-[#2a2a4a] px-4 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-block w-3 h-3 bg-[#39ff14] animate-pulse" />
            <span className="font-pixel text-xs sm:text-sm text-[#00f0ff]">
              XAVIER.DEV
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-5 font-pixel text-[10px]">
            {FLOORS.map((f) => (
              <a
                key={f.id}
                href={`#${f.id}`}
                onClick={() => playBeep(600)}
                className="hover:text-[#ffd700] transition-colors"
              >
                [{f.label}:{f.name}]
              </a>
            ))}
          </nav>

          <button
            onClick={() => {
              setSfxOn(!sfxOn);
              if (!sfxOn) playBeep(740, 0.08);
            }}
            className={`pixel-btn font-pixel text-[10px] px-3 py-1.5 cursor-pointer ${
              sfxOn
                ? "bg-[#39ff14]/20 text-[#39ff14]"
                : "bg-[#1a1a32] text-[#a0a0cc]"
            }`}
          >
            SFX: {sfxOn ? "ON" : "OFF"}
          </button>
        </div>
      </header>

      {/* STICKMAN ELEVATOR TRACKER */}
      <aside
        aria-label="Elevator Scroll Indicator"
        className="fixed right-2 sm:right-4 top-20 bottom-4 w-12 sm:w-16 z-30 flex flex-col items-center bg-[#121226]/90 border-2 border-[#3a3a6a] py-2 select-none"
      >
        <div className="font-pixel text-[9px] sm:text-[10px] bg-black text-[#39ff14] px-1.5 py-1 border border-[#3a3a6a] mb-2 text-center w-10 sm:w-12">
          F{currentFloor}
          <span className="ml-0.5 text-[#ffd700]">
            {scrollDir === "UP" ? "▲" : scrollDir === "DOWN" ? "▼" : "•"}
          </span>
        </div>

        <div className="relative flex-1 w-full flex justify-center overflow-hidden">
          <div className="w-0.5 h-full bg-[#4a4a7a]" />

          <div className="absolute inset-y-2 left-0.5 flex flex-col justify-between">
            {FLOORS.map((f, idx) => (
              <a
                key={f.id}
                href={`#${f.id}`}
                title={`Go to ${f.name}`}
                onClick={() => playBeep(440 + idx * 80)}
                className={`w-2 h-2 border border-[#00f0ff] transition-colors ${
                  currentFloor === idx + 1 ? "bg-[#00f0ff]" : "bg-[#121226]"
                }`}
              />
            ))}
          </div>

          <div
            className="absolute w-9 sm:w-12 h-14 sm:h-16 bg-[#1e1e3f] border-2 border-[#ffd700] flex flex-col items-center justify-end pb-1 transition-all duration-100 ease-out shadow-md"
            style={{ top: `calc(${scrollPct}% - ${scrollPct * 0.64}px)` }}
          >
            <div className="w-4 h-1 bg-[#00f0ff] mb-auto mt-0.5" />
            <svg
              viewBox="0 0 24 32"
              className="w-6 h-8 sm:w-8 sm:h-10 stroke-[#e8e8ff]"
              fill="none"
              strokeWidth="2.2"
              strokeLinecap="square"
            >
              <circle cx="12" cy="6" r="3.5" />
              <line x1="12" y1="10" x2="12" y2="21" />
              {scrollDir === "UP" ? (
                <>
                  <line x1="12" y1="13" x2="6" y2="8" />
                  <line x1="12" y1="13" x2="18" y2="8" />
                </>
              ) : scrollDir === "DOWN" ? (
                <>
                  <line x1="12" y1="13" x2="6" y2="17" />
                  <line x1="12" y1="13" x2="18" y2="17" />
                </>
              ) : (
                <>
                  <line x1="12" y1="13" x2="6" y2="15" />
                  <line x1="12" y1="13" x2="18" y2="10" />
                </>
              )}
              <line x1="12" y1="21" x2="8" y2="29" />
              <line x1="12" y1="21" x2="16" y2="29" />
            </svg>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-24">
        {/* FLOOR 1: PROFILE */}
        <section id="floor-1" className="scroll-mt-24 pt-4">
          <div className="pixel-box-cyan bg-[#14142b] p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 flex flex-col items-center">
              <div className="w-44 h-44 sm:w-52 sm:h-52 pixel-box bg-[#0d0d1a] overflow-hidden flex items-center justify-center">
                {!avatarError ? (
                  <img
                    src="/profile.jpg"
                    alt="Xavier Portrait"
                    onError={() => setAvatarError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-4">
                    <div className="font-pixel text-3xl text-[#00f0ff] mb-2">
                      P1
                    </div>
                    <p className="text-lg text-[#a0a0cc]">YOUR FACE HERE</p>
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-8 space-y-4">
              <p className="font-pixel text-xs text-[#39ff14]">
                &gt; FLOOR 1 // CHARACTER SELECT
              </p>
              <h1 className="font-pixel text-2xl sm:text-3xl leading-snug text-white">
                HI, I&apos;M{" "}
                <span className="text-[#00f0ff]">{PROFILE.name}</span>
              </h1>
              <p className="text-2xl text-[#c8c8ee] leading-relaxed">
                Developer building mobile apps, web projects, and clean
                CRUD-centered interfaces.
              </p>

              <div className="flex flex-wrap gap-4 pt-3">
                <a
                  href="#floor-2"
                  onClick={() => playBeep(620)}
                  className="pixel-btn bg-[#00f0ff] text-[#0d0d1a] font-pixel text-xs px-5 py-3"
                >
                  VIEW QUESTS (REPOS)
                </a>
                <a
                  href="#floor-4"
                  onClick={() => playBeep(540)}
                  className="pixel-btn bg-[#ff2a85] text-white font-pixel text-xs px-5 py-3"
                >
                  CONTACT ME
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FLOOR 2: FEATURED CREATION & OTHER REPOS */}
        <section id="floor-2" className="scroll-mt-24 space-y-8">
          {/* FAST NOTE SPOTLIGHT */}
          <div className="border-4 border-[#ffd700] bg-[#161633] p-6 sm:p-8 shadow-[6px_6px_0_#000]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <span className="font-pixel text-[10px] sm:text-xs bg-[#ffd700] text-[#0d0d1a] px-3 py-1.5">
                ★ BEST CREATION TO DATE
              </span>
              <span className="font-pixel text-[10px] text-[#39ff14]">
                ANDROID APP
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5">
                <div className="pixel-box bg-[#0d0d1a] h-80 sm:h-96 w-full p-2 overflow-hidden flex items-center justify-center">
                  {!fastNoteImgError ? (
                    <img
                      src="/fastnote.jpg"
                      alt="Fast Note Android App Preview"
                      onError={() => setFastNoteImgError(true)}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="text-center p-4 space-y-2">
                      <div className="font-pixel text-xs text-[#ffd700]">
                        FASTNOTE.JPG
                      </div>
                      <p className="text-base text-[#a0a0cc]">
                        Drop fastnote.jpg into public/
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="md:col-span-7 space-y-4">
                <h2 className="font-pixel text-xl sm:text-2xl text-[#00f0ff]">
                  FAST NOTE
                </h2>
                <p className="text-2xl text-[#e0e0ff] leading-relaxed">
                  A simple, lightweight Android notes app designed for quick
                  capture and distraction-free daily note-taking.
                </p>
                <div className="flex flex-wrap gap-2 font-pixel text-[9px]">
                  {["ANDROID", "QUICK CAPTURE", "CLEAN UI"].map((tag) => (
                    <span
                      key={tag}
                      className="bg-[#0d0d1a] border border-[#3a3a6a] text-[#00f0ff] px-2.5 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="pt-2">
                  <a
                    href={`https://github.com/${PROFILE.github}/fast_note`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playBeep(720)}
                    className="pixel-btn inline-block bg-[#ffd700] text-[#0d0d1a] font-pixel text-xs px-5 py-3.5"
                  >
                    VIEW FAST NOTE ▶
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* OTHER REPOSITORIES */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div>
              <p className="font-pixel text-xs text-[#ffd700]">
                &gt; FLOOR 2 // GITHUB QUEST LOG
              </p>
              <h2 className="font-pixel text-xl sm:text-2xl mt-2">
                OTHER REPOSITORIES ({filteredRepos.length})
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["ALL", "MOBILE", "WEB", "ACADEMIC"] as Category[]).map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setFilter(cat);
                      playBeep(500);
                    }}
                    className={`pixel-btn font-pixel text-[10px] px-3 py-2 cursor-pointer ${
                      filter === cat
                        ? "bg-[#ffd700] text-[#0d0d1a]"
                        : "bg-[#14142b] text-[#c8c8ee]"
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredRepos.map((repo) => (
              <a
                key={repo.id}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => playBeep(420, 0.03)}
                className="group pixel-box bg-[#14142b] p-6 flex flex-col justify-between transition-transform hover:-translate-y-1 hover:border-[#00f0ff]"
              >
                <div>
                  <span className="block font-pixel text-[11px] sm:text-xs text-[#00f0ff] group-hover:text-[#ffd700] break-all leading-relaxed mb-3">
                    <span className="inline-block mr-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      ▶
                    </span>
                    {repo.name}
                  </span>
                  <p className="text-xl text-[#c8c8ee] mb-4">{repo.desc}</p>
                </div>

                <div className="flex items-center justify-between text-lg text-[#8888bb] pt-2 border-t-2 border-[#232346]">
                  <span>[{repo.category}]</span>
                  <span className="text-[#39ff14]">{repo.lang}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* FLOOR 3: TECH STACK & RESUME */}
        <section id="floor-3" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-pixel text-xs text-[#39ff14]">
                &gt; FLOOR 3 // CHARACTER SHEET
              </p>
              <h2 className="font-pixel text-xl sm:text-2xl mt-2">
                TECH STACK &amp; RESUME
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  setResumeOpen(true);
                  playBeep(660);
                }}
                className="pixel-btn bg-[#39ff14] text-[#0d0d1a] font-pixel text-[10px] px-4 py-2.5 cursor-pointer"
              >
                VIEW FULL RESUME
              </button>
              <a
                href="/xavier_resume.pdf"
                download
                onClick={() => playBeep(720)}
                className="pixel-btn bg-[#14142b] text-[#00f0ff] font-pixel text-[10px] px-4 py-2.5"
              >
                DOWNLOAD PDF
              </a>
            </div>
          </div>

          {/* SEGREGATED LANGUAGES, FRAMEWORKS & TOOLS */}
          <div className="pixel-box bg-[#14142b] p-6 space-y-5">
            <h3 className="font-pixel text-xs text-[#00f0ff]">
              TECH ARSENAL // ENCOUNTERED STACK
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TECH_STACK.map((group) => (
                <div
                  key={group.category}
                  className="bg-[#0d0d1a] border-2 border-[#2a2a4a] p-4 space-y-3"
                >
                  <p className={`font-pixel text-[10px] ${group.color}`}>
                    {group.category}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="text-lg bg-[#14142b] border border-[#3a3a6a] text-[#e8e8ff] px-2.5 py-0.5"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="pixel-box bg-[#14142b] p-6 space-y-5">
              <h3 className="font-pixel text-xs text-[#ffd700]">
                SKILL STATS (HP / MP)
              </h3>
              {SKILLS.map((skill) => (
                <div key={skill.name} className="space-y-1">
                  <div className="flex justify-between text-xl">
                    <span>{skill.name}</span>
                    <span className="text-[#ffd700]">{skill.level}/100</span>
                  </div>
                  <div className="w-full h-4 bg-[#0d0d1a] border-2 border-[#3a3a6a]">
                    <div
                      className={`h-full ${skill.color}`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pixel-box bg-[#14142b] p-6 space-y-5">
              <h3 className="font-pixel text-xs text-[#00f0ff]">
                QUEST HISTORY
              </h3>
              <div className="space-y-4 border-l-4 border-[#3a3a6a] pl-4">
                <div>
                  <p className="font-pixel text-[10px] text-[#39ff14]">
                    PRESENT
                  </p>
                  <p className="text-2xl text-white">
                    Mobile &amp; Web Developer
                  </p>
                  <p className="text-lg text-[#a0a0cc]">
                    Building Android, Firebase, and Next.js applications with a
                    focus on clean functionality and fast workflows.
                  </p>
                </div>
                <div>
                  <p className="font-pixel text-[10px] text-[#ffd700]">
                    UI / UX &amp; SOFTWARE
                  </p>
                  <p className="text-2xl text-white">
                    HCI &amp; Software Engineering
                  </p>
                  <p className="text-lg text-[#a0a0cc]">
                    Focused on usability, structured programming, and
                    human-centered interface design.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FLOOR 4: COMMS */}
        <section id="floor-4" className="scroll-mt-24 space-y-6 pb-12">
          <div>
            <p className="font-pixel text-xs text-[#ff2a85]">
              &gt; FLOOR 4 // COMMS TERMINAL
            </p>
            <h2 className="font-pixel text-xl sm:text-2xl mt-2">
              CONNECT WITH XAVIER
            </h2>
          </div>

          <div className="pixel-box bg-[#14142b] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="pixel-box bg-[#0d0d1a] p-5 flex flex-col justify-between gap-4">
              <div>
                <p className="font-pixel text-xs text-[#ff2a85] mb-2">GMAIL</p>
                <p className="text-xl text-[#c8c8ee] break-all">
                  {PROFILE.gmail}
                </p>
              </div>
              <div className="flex gap-2">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.gmail}&su=Portfolio%20Inquiry`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playBeep(600)}
                  className="pixel-btn bg-[#ff2a85] text-white font-pixel text-[10px] px-3 py-2 text-center flex-1"
                >
                  SEND GMAIL
                </a>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(PROFILE.gmail);
                    setCopiedEmail(true);
                    playBeep(880, 0.08);
                    setTimeout(() => setCopiedEmail(false), 2000);
                  }}
                  className="pixel-btn bg-[#1f1f3d] text-[#ffd700] font-pixel text-[10px] px-3 py-2 cursor-pointer"
                >
                  {copiedEmail ? "COPIED!" : "COPY"}
                </button>
              </div>
            </div>

            <div className="pixel-box bg-[#0d0d1a] p-5 flex flex-col justify-between gap-4">
              <div>
                <p className="font-pixel text-xs text-[#00f0ff] mb-2">
                  FACEBOOK
                </p>
                <p className="text-xl text-[#c8c8ee] break-all">
                  {PROFILE.facebookHandle}
                </p>
              </div>
              <a
                href={PROFILE.facebookUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => playBeep(600)}
                className="pixel-btn bg-[#00f0ff] text-[#0d0d1a] font-pixel text-[10px] px-3 py-2 text-center"
              >
                OPEN PROFILE
              </a>
            </div>

            <div className="pixel-box bg-[#0d0d1a] p-5 flex flex-col justify-between gap-4">
              <div>
                <p className="font-pixel text-xs text-[#39ff14] mb-2">GITHUB</p>
                <p className="text-xl text-[#c8c8ee] break-all">
                  github.com/{PROFILE.github}
                </p>
              </div>
              <a
                href={`https://github.com/${PROFILE.github}`}
                target="_blank"
                rel="noreferrer"
                onClick={() => playBeep(600)}
                className="pixel-btn bg-[#39ff14] text-[#0d0d1a] font-pixel text-[10px] px-3 py-2 text-center"
              >
                VIEW GITHUB
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* RESUME MODAL */}
      {resumeOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="pixel-box-cyan bg-[#14142b] max-w-2xl w-full p-6 sm:p-8 space-y-5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b-2 border-[#3a3a6a] pb-3">
              <h3 className="font-pixel text-sm text-[#00f0ff]">
                RESUME // {PROFILE.name}
              </h3>
              <button
                onClick={() => setResumeOpen(false)}
                className="pixel-btn bg-[#ff2a85] text-white font-pixel text-[10px] px-3 py-1 cursor-pointer"
              >
                X
              </button>
            </div>

            <div>
              <p className="text-2xl text-white">{PROFILE.fullName}</p>
              <p className="text-lg text-[#39ff14]">
                {PROFILE.role} • {PROFILE.location}
              </p>
              <p className="text-base text-[#a0a0cc]">
                {PROFILE.gmail} • github.com/{PROFILE.github}
              </p>
            </div>

            <div className="space-y-2 border-t-2 border-[#2a2a4a] pt-4">
              <p className="font-pixel text-[10px] text-[#ffd700]">
                TECHNICAL SKILLS
              </p>
              {TECH_STACK.map((group) => (
                <p key={group.category} className="text-lg text-[#c8c8ee]">
                  <span className={group.color}>{group.category}:</span>{" "}
                  {group.items.join(", ")}
                </p>
              ))}
            </div>

            <div className="space-y-2 border-t-2 border-[#2a2a4a] pt-4">
              <p className="font-pixel text-[10px] text-[#ffd700]">
                FEATURED PROJECTS
              </p>
              <ul className="space-y-2 text-lg text-[#c8c8ee] list-disc pl-5">
                <li>
                  <strong className="text-white">Fast Note:</strong>{" "}
                  Lightweight Android notes app built for quick capture and
                  clean daily workflows.
                </li>
                <li>
                  <strong className="text-white">
                    Android Firestore Authentication:
                  </strong>{" "}
                  Firebase Authentication and Cloud Firestore user session and
                  data system.
                </li>
                <li>
                  <strong className="text-white">Developer Portfolio:</strong>{" "}
                  Interactive Next.js, TypeScript, and Tailwind CSS web
                  application.
                </li>
                <li>
                  <strong className="text-white">
                    StudentCard &amp; MyNotes-App:
                  </strong>{" "}
                  Android mobile utility and CRUD note-management applications.
                </li>
              </ul>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="/xavier_resume.pdf"
                download
                className="pixel-btn inline-block bg-[#39ff14] text-[#0d0d1a] font-pixel text-[10px] px-4 py-2.5"
              >
                DOWNLOAD PDF
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}