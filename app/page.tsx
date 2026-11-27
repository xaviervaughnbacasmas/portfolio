"use client";

import { useState } from "react";

export default function Home() {
  const [openRes, setOpenRes] = useState(false);

  // rough draft skills list, might clean up later
  const skills = [
    "Java",
    "Android Studio",
    "Firebase Auth",
    "Firebase Realtime Database",
    "Next.js",
    "React (JSX, Props, useState)",
    "Tailwind CSS",
    "Git & GitHub",
  ];

  // projects from github
  const projects = [
    {
      title: "StudentCard",
      note: "Next.js, React, Tailwind CSS - student card with props and useState",
      url: "https://github.com/xaviervaughnbacasmas/StudentCard",
    },
    {
      title: "MyNotes-App",
      note: "Android app for saving and viewing entries",
      url: "https://github.com/xaviervaughnbacasmas/MyNotes-App",
    },
    {
      title: "cc103-project",
      note: "Java coursework project",
      url: "https://github.com/xaviervaughnbacasmas/cc103-project",
    },
    {
      title: "HCI-XAVIER-PROJECT",
      note: "HCI project - still rough",
      url: "https://github.com/xaviervaughnbacasmas/HCI-XAVIER-PROJECT",
    },
    {
      title: "xavier-project",
      note: "earlier project repo",
      url: "https://github.com/xaviervaughnbacasmas/xavier-project",
    },
    {
      title: "portfolio",
      note: "this portfolio draft",
      url: "https://github.com/xaviervaughnbacasmas/portfolio",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(90deg, black 35%, darkblue 52%, blue 80%)",
        color: "#e2e8f0",
        padding: "20px",
      }}
    >
      {/* top bar - draft */}
      <div className="max-w-4xl mx-auto flex justify-between items-center border-b border-white/15 pb-3 mb-8 text-sm">
        <span className="font-semibold text-white">Xavier Vaughn Bacasmas</span>
        <div className="flex gap-4 text-sky-300">
          <a href="#projects" className="underline">Projects</a>
          <a href="#resume" className="underline">Resume</a>
          <a href="#contact" className="underline">Contact</a>
        </div>
      </div>

      <div className="max-w-4xl mx-auto space-y-10">
        {/* face box + short text */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-black/50 border border-white/15 p-5 rounded">
          <div>
            <h1 className="text-2xl font-bold text-white mb-2">
              Xavier Vaughn Bacasmas
            </h1>
            <p className="text-sm text-slate-300 max-w-md">
              Draft portfolio. Doing Android apps with Firebase and basic web pages with Next.js. Still unfinished.
            </p>
          </div>

          {/* put face photo in public/profile.jpg */}
          <div className="border border-sky-300/50 bg-black/60 p-1.5 rounded">
            <img
              src="/profile.jpg"
              alt="face photo"
              className="w-36 h-36 object-cover rounded opacity-90"
            />
          </div>
        </div>

        {/* skills */}
        <div className="bg-black/50 border border-white/15 p-5 rounded">
          <h2 className="text-lg font-semibold text-white mb-3">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((sk) => (
              <span
                key={sk}
                className="text-xs bg-black/60 text-slate-200 border border-sky-400/30 px-2.5 py-1 rounded"
              >
                {sk}
              </span>
            ))}
          </div>
        </div>

        {/* projects */}
        <div id="projects" className="bg-black/50 border border-white/15 p-5 rounded">
          <h2 className="text-lg font-semibold text-white mb-3">Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {projects.map((p) => (
              <div
                key={p.title}
                className="bg-black/60 border border-white/10 p-3.5 rounded"
              >
                <div className="font-semibold text-sm text-white">{p.title}</div>
                <p className="text-xs text-slate-300 mt-1 mb-2">{p.note}</p>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-sky-300 underline"
                >
                  github link
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* resume image box */}
        <div id="resume" className="bg-black/50 border border-white/15 p-5 rounded">
          <h2 className="text-lg font-semibold text-white mb-1">Resume</h2>
          <p className="text-xs text-slate-300 mb-3">
            put image at public/resume.png (click to view bigger)
          </p>
          <div
            onClick={() => setOpenRes(true)}
            className="border border-dashed border-sky-300/60 bg-black/60 p-3 rounded max-w-md cursor-pointer"
          >
            <img
              src="/resume.png"
              alt="resume"
              className="w-full h-auto rounded opacity-90"
            />
          </div>
        </div>

        {/* contact - TODO fix spacing later */}
        <div id="contact" className="bg-black/50 border border-white/15 p-5 rounded text-sm">
          <h2 className="text-lg font-semibold text-white mb-2">Contact</h2>
          <p className="text-slate-300 text-xs mb-3">
            Email: replace_with_email@gmail.com
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-sky-300">
            <a
              href="https://github.com/xaviervaughnbacasmas"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              GitHub
            </a>
            <a
              href="https://www.facebook.com/replace_with_fb"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Facebook
            </a>
            <a href="mailto:replace_with_email@gmail.com" className="underline">
              Email
            </a>
          </div>
        </div>
      </div>

      {openRes && (
        <div
          onClick={() => setOpenRes(false)}
          className="fixed inset-0 bg-black/85 flex items-center justify-center p-4"
        >
          <div className="bg-black border border-sky-400/40 p-3 rounded max-w-2xl max-h-[90vh] overflow-auto">
            <button
              onClick={() => setOpenRes(false)}
              className="text-xs text-sky-300 underline mb-2 block"
            >
              close
            </button>
            <img src="/resume.png" alt="resume zoom" className="w-full" />
          </div>
        </div>
      )}
    </div>
  );
}