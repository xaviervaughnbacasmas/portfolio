"use client";

import React, { useState, useEffect, useRef } from "react";

type Category = "ALL" | "MOBILE" | "WEB" | "ACADEMIC";

interface RepoItem {
  id: number;
  name: string;
  category: Exclude<Category, "ALL">;
  desc: string;
  lang: string;
  stars: number;
  url: string;
}

const GITHUB_USERNAME = "xaviervaughnbacasmas";
const GMAIL_ADDRESS = "xaviervbacasmas@gmail.com";
const FACEBOOK_URL = "https://www.facebook.com/xavier.bacasmas";
const FACEBOOK_HANDLE = "fb.com/xavier.bacasmas";

const INITIAL_REPOS: RepoItem[] = [
  {
    id: 1,
    name: "xavier-project",
    category: "WEB",
    desc: "Personal development project showcasing core web and software engineering work.",
    lang: "Project",
    stars: 0,
    url: "https://github.com/xaviervaughnbacasmas/xavier-project",
  },
  {
    id: 2,
    name: "HCI-XAVIER-PROJECT",
    category: "ACADEMIC",
    desc: "Human-Computer Interaction project focused on intuitive interface design and usability.",
    lang: "UI / UX",
    stars: 0,
    url: "https://github.com/xaviervaughnbacasmas/HCI-XAVIER-PROJECT",
  },
  {
    id: 3,
    name: "cc103-project",
    category: "ACADEMIC",
    desc: "CC103 coursework project implementing structured programming and core logic.",
    lang: "Coursework",
    stars: 0,
    url: "https://github.com/xaviervaughnbacasmas/cc103-project",
  },
  {
    id: 4,
    name: "StudentCard",
    category: "MOBILE",
    desc: "Digital student ID card application for organizing and displaying student details.",
    lang: "App",
    stars: 0,
    url: "https://github.com/xaviervaughnbacasmas/StudentCard",
  },
  {
    id: 5,
    name: "fast_note",
    category: "MOBILE",
    desc: "Lightweight note-taking app built for quick capture and fast daily workflows.",
    lang: "App",
    stars: 0,
    url: "https://github.com/xaviervaughnbacasmas/fast_note",
  },
  {
    id: 6,
    name: "Anrdroid-Firestore-Authentication",
    category: "MOBILE",
    desc: "Android application integrating Firebase Authentication and Cloud Firestore.",
    lang: "Android",
    stars: 0,
    url: "https://github.com/xaviervaughnbacasmas/Anrdroid-Firestore-Authentication",
  },
  {
    id: 7,
    name: "MyNotes-App",
    category: "MOBILE",
    desc: "Personal notes management app with clean CRUD functionality and structured storage.",
    lang: "Mobile",
    stars: 0,
    url: "https://github.com/xaviervaughnbacasmas/MyNotes-App",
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

export default function PixelPortfolio() {
  const [sfxOn, setSfxOn] = useState(false);
  const [filter, setFilter] = useState<Category>("ALL");
  const [repos, setRepos] = useState<RepoItem[]>(INITIAL_REPOS);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Elevator scroll state
  const [scrollPct, setScrollPct] = useState(0);
  const [scrollDir, setScrollDir] = useState<"UP" | "DOWN" | "IDLE">("IDLE");
  const [currentFloor, setCurrentFloor] = useState(1);
  const lastScrollY = useRef(0);
  const idleTimer = useRef<NodeJS.Timeout | null>(null);

  // Hydrate your 7 repos with live GitHub metadata (stars, language, description)
  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!Array.isArray(data)) return;
        const repoMap = new Map(
          data.map(
            (r: {
              name: string;
              description: string | null;
              language: string | null;
              stargazers_count: number;
            }) => [r.name.toLowerCase(), r]
          )
        );

        setRepos((prev) =>
          prev.map((item) => {
            const live = repoMap.get(item.name.toLowerCase());
            if (!live) return item;
            return {
              ...item,
              desc: live.description || item.desc,
              lang: live.language || item.lang,
              stars: live.stargazers_count ?? item.stars,
            };
          })
        );
      })
      .catch(() => {
        // Silently keep fallback data if offline or rate-limited
      });
  }, []);

  // 8-bit Web Audio beep
  const playBeep = (freq = 520, duration = 0.06) => {
    if (!sfxOn || typeof window === "undefined") return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.value = freq;
      gain.gain.value = 0.04;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore audio errors if blocked
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0;

      setScrollPct(pct);
      setScrollDir(
        y > lastScrollY.current
          ? "DOWN"
          : y < lastScrollY.current
          ? "UP"
          : "IDLE"
      );
      lastScrollY.current = y;

      if (pct < 25) setCurrentFloor(1);
      else if (pct < 58) setCurrentFloor(2);
      else if (pct < 82) setCurrentFloor(3);
      else setCurrentFloor(4);

      if (idleTimer.current) clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => setScrollDir("IDLE"), 180);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarUrl(URL.createObjectURL(file));
      playBeep(700, 0.08);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(GMAIL_ADDRESS);
    setCopiedEmail(true);
    playBeep(880, 0.08);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const filteredRepos =
    filter === "ALL" ? repos : repos.filter((r) => r.category === filter);

  return (
    <div className="min-h-screen bg-pixel-grid relative overflow-x-hidden pr-14 sm:pr-20">
      {/* TOP ARCADE HUD */}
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

      {/* STICKMAN ELEVATOR SCROLL TRACKER (FIXED RIGHT) */}
      <aside
        aria-label="Elevator Scroll Indicator"
        className="fixed right-2 sm:right-4 top-20 bottom-4 w-12 sm:w-16 z-30 flex flex-col items-center bg-[#121226]/90 border-2 border-[#3a3a6a] py-2 select-none"
      >
        {/* Floor Display LED */}
        <div className="font-pixel text-[9px] sm:text-[10px] bg-black text-[#39ff14] px-1.5 py-1 border border-[#3a3a6a] mb-2 text-center w-10 sm:w-12">
          F{currentFloor}
          <span className="ml-0.5 text-[#ffd700]">
            {scrollDir === "UP" ? "▲" : scrollDir === "DOWN" ? "▼" : "•"}
          </span>
        </div>

        {/* Elevator Shaft */}
        <div className="relative flex-1 w-full flex justify-center overflow-hidden">
          <div className="w-0.5 h-full bg-[#4a4a7a]" />

          {/* Clickable Floor Markers */}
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

          {/* Moving Elevator Car + Stickman */}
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
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-24">
        {/* FLOOR 1: PLAYER PROFILE */}
        <section id="floor-1" className="scroll-mt-24 pt-4">
          <div className="pixel-box-cyan bg-[#14142b] p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Avatar / Face Frame */}
            <div className="md:col-span-4 flex flex-col items-center gap-4">
              <div className="w-44 h-44 sm:w-52 sm:h-52 pixel-box bg-[#0d0d1a] overflow-hidden flex items-center justify-center relative">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt="Xavier Portrait"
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

              <label className="pixel-btn bg-[#1f1f3d] text-[#ffd700] font-pixel text-[10px] px-3 py-2 cursor-pointer">
                UPLOAD PHOTO
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Bio & Stats */}
            <div className="md:col-span-8 space-y-4">
              <p className="font-pixel text-xs text-[#39ff14]">
                &gt; FLOOR 1 // CHARACTER SELECT
              </p>
              <h1 className="font-pixel text-2xl sm:text-3xl leading-snug text-white">
                HI, I&apos;M{" "}
                <span className="text-[#00f0ff]">XAVIER VAUGHN</span>
              </h1>
              <p className="text-2xl text-[#c8c8ee] leading-relaxed">
                Developer building mobile apps, web projects, and clean
                human-centered interfaces.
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

        {/* FLOOR 2: GITHUB QUEST LOG */}
        <section id="floor-2" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-pixel text-xs text-[#ffd700]">
                &gt; FLOOR 2 // GITHUB QUEST LOG
              </p>
              <h2 className="font-pixel text-xl sm:text-2xl mt-2">
                MY REPOSITORIES ({filteredRepos.length})
              </h2>
            </div>

            {/* Category Filters */}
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
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="font-pixel text-[11px] sm:text-xs text-[#00f0ff] group-hover:text-[#ffd700] break-all leading-relaxed">
                      <span className="inline-block mr-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        ▶
                      </span>
                      {repo.name}
                    </span>
                    <span className="text-lg text-[#ffd700] shrink-0">
                      ★ {repo.stars}
                    </span>
                  </div>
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

        {/* FLOOR 3: CHARACTER SHEET / RESUME */}
        <section id="floor-3" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-pixel text-xs text-[#39ff14]">
                &gt; FLOOR 3 // CHARACTER SHEET
              </p>
              <h2 className="font-pixel text-xl sm:text-2xl mt-2">
                SKILLS &amp; RESUME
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
                href="/resume.pdf"
                download
                onClick={() => playBeep(720)}
                className="pixel-btn bg-[#14142b] text-[#00f0ff] font-pixel text-[10px] px-4 py-2.5"
              >
                DOWNLOAD PDF
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Skill Bars */}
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

            {/* Experience Timeline */}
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
                    Web &amp; Mobile Developer
                  </p>
                  <p className="text-lg text-[#a0a0cc]">
                    Building Android, Firebase, and Next.js applications.
                  </p>
                </div>
                <div>
                  <p className="font-pixel text-[10px] text-[#ffd700]">
                    COURSEWORK
                  </p>
                  <p className="text-2xl text-white">
                    HCI &amp; Software Engineering
                  </p>
                  <p className="text-lg text-[#a0a0cc]">
                    Focused on usability, clean architecture, and real-world
                    apps.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FLOOR 4: COMMS TERMINAL */}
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
            {/* Gmail */}
            <div className="pixel-box bg-[#0d0d1a] p-5 flex flex-col justify-between gap-4">
              <div>
                <p className="font-pixel text-xs text-[#ff2a85] mb-2">GMAIL</p>
                <p className="text-xl text-[#c8c8ee] break-all">
                  {GMAIL_ADDRESS}
                </p>
              </div>
              <div className="flex gap-2">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${GMAIL_ADDRESS}&su=Portfolio%20Inquiry`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playBeep(600)}
                  className="pixel-btn bg-[#ff2a85] text-white font-pixel text-[10px] px-3 py-2 text-center flex-1"
                >
                  SEND GMAIL
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="pixel-btn bg-[#1f1f3d] text-[#ffd700] font-pixel text-[10px] px-3 py-2 cursor-pointer"
                >
                  {copiedEmail ? "COPIED!" : "COPY"}
                </button>
              </div>
            </div>

            {/* Facebook */}
            <div className="pixel-box bg-[#0d0d1a] p-5 flex flex-col justify-between gap-4">
              <div>
                <p className="font-pixel text-xs text-[#00f0ff] mb-2">
                  FACEBOOK
                </p>
                <p className="text-xl text-[#c8c8ee] break-all">
                  {FACEBOOK_HANDLE}
                </p>
              </div>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
                onClick={() => playBeep(600)}
                className="pixel-btn bg-[#00f0ff] text-[#0d0d1a] font-pixel text-[10px] px-3 py-2 text-center"
              >
                OPEN PROFILE
              </a>
            </div>

            {/* GitHub */}
            <div className="pixel-box bg-[#0d0d1a] p-5 flex flex-col justify-between gap-4">
              <div>
                <p className="font-pixel text-xs text-[#39ff14] mb-2">GITHUB</p>
                <p className="text-xl text-[#c8c8ee] break-all">
                  github.com/{GITHUB_USERNAME}
                </p>
              </div>
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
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
          <div className="pixel-box-cyan bg-[#14142b] max-w-2xl w-full p-6 sm:p-8 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b-2 border-[#3a3a6a] pb-3">
              <h3 className="font-pixel text-sm text-[#00f0ff]">
                RESUME // XAVIER VAUGHN
              </h3>
              <button
                onClick={() => setResumeOpen(false)}
                className="pixel-btn bg-[#ff2a85] text-white font-pixel text-[10px] px-3 py-1 cursor-pointer"
              >
                X
              </button>
            </div>
            <p className="text-2xl text-white">
              Xavier Vaughn Bacasmas — Developer
            </p>
            <p className="text-xl text-[#c8c8ee]">
              Place your `resume.pdf` file inside the `public/` folder of your
              Next.js project so the Download PDF button works automatically.
            </p>
            <div className="pt-2">
              <a
                href="/resume.pdf"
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