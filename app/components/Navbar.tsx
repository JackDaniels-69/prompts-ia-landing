"use client";

import { useEffect, useState } from "react";

const CHECKOUT = "https://pay.kiwify.com.br/FMluUQq";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[100] py-[18px] border-b border-[rgba(99,179,237,0.12)] backdrop-blur-[20px] transition-all duration-300"
      style={{
        background: scrolled ? "rgba(5,5,8,0.95)" : "rgba(5,5,8,0.70)",
      }}
    >
      <div className="max-w-[1100px] mx-auto px-6 flex items-center justify-between">
        <div
          className="font-syne font-extrabold text-[18px] text-[#f1f5f9] tracking-tight"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          Prompts<span className="text-[#38bdf8]">IA</span>
        </div>
        <a
          href={CHECKOUT}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-block bg-[#38bdf8] text-black font-bold text-[14px] px-[22px] py-[10px] rounded-[8px] tracking-[0.01em] transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#7dd3fc] hover:shadow-[0_8px_30px_rgba(56,189,248,0.35)]"
        >
          Quero Meu Acesso →
        </a>
      </div>
    </nav>
  );
}
