import Link from "next/link";

const CHECKOUT = "https://pay.kiwify.com.br/FMluUQq";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-[90px] relative overflow-hidden"
    >
      <div className="max-w-[1100px] mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px] items-center">
          {/* ── Left content ── */}
          <div className="text-center md:text-left">
            {/* Badge */}
            <div className="mb-6 reveal">
              <span className="inline-flex items-center gap-2 bg-[rgba(56,189,248,0.08)] border border-[rgba(56,189,248,0.25)] rounded-full px-4 py-[6px] text-[13px] font-semibold text-[#38bdf8] uppercase tracking-[0.04em]">
                <span className="badge-dot w-[6px] h-[6px] rounded-full bg-[#38bdf8] inline-block" />
                🤖 Ferramenta Essencial para 2025
              </span>
            </div>

            {/* Headline */}
            <h1
              className="reveal mb-[22px]"
              style={{
                fontFamily: "Syne, sans-serif",
                fontSize: "clamp(32px, 4vw, 52px)",
                lineHeight: 1.12,
                letterSpacing: "-0.02em",
                fontWeight: 700,
                color: "#f1f5f9",
              }}
            >
              <span
                style={{
                  background: "linear-gradient(135deg, #38bdf8, #818cf8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                20 Prompts de IA
              </span>
              <br />
              que vão transformar
              <br />
              seu Negócio Local
            </h1>

            {/* Subtitle */}
            <p
              className="reveal mb-[38px] mx-auto md:mx-0 max-w-[480px]"
              style={{
                fontSize: 18,
                color: "#94a3b8",
                lineHeight: 1.65,
                fontWeight: 400,
              }}
            >
              Chega de perder tempo tentando descobrir como usar IA. Esses
              prompts prontos fazem a IA trabalhar{" "}
              <strong className="text-[#f1f5f9]">por você</strong> — gerar
              clientes, criar conteúdo e automatizar sua rotina em minutos.
            </p>

            {/* Actions */}
            <div className="reveal flex items-center gap-4 flex-wrap justify-center md:justify-start">
              <a
                href={CHECKOUT}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-[10px] text-black font-bold text-[16px] px-8 py-4 rounded-[12px] transition-all duration-[250ms] hover:-translate-y-[2px]"
                style={{
                  fontFamily: "Syne, sans-serif",
                  background: "linear-gradient(135deg, #38bdf8, #0ea5e9)",
                  boxShadow:
                    "0 0 40px rgba(56,189,248,.3), 0 4px 20px rgba(0,0,0,.4)",
                  letterSpacing: "-0.01em",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    "0 0 60px rgba(56,189,248,.5), 0 8px 30px rgba(0,0,0,.5)";
                  (e.currentTarget as HTMLAnchorElement).style.background =
                    "linear-gradient(135deg, #7dd3fc, #38bdf8)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    "0 0 40px rgba(56,189,248,.3), 0 4px 20px rgba(0,0,0,.4)";
                  (e.currentTarget as HTMLAnchorElement).style.background =
                    "linear-gradient(135deg, #38bdf8, #0ea5e9)";
                }}
              >
                Quero os Prompts Agora
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-[18px] h-[18px] transition-transform duration-200 group-hover:translate-x-1"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              <a
                href="#prompts"
                className="inline-flex items-center gap-2 text-[#94a3b8] text-[15px] font-medium no-underline transition-colors duration-200 hover:text-[#f1f5f9]"
              >
                ▶ Ver exemplos
              </a>
            </div>

            {/* Social proof */}
            <div
              className="reveal mt-10 inline-flex items-center gap-[14px] px-5 py-4 rounded-[12px] border border-[rgba(99,179,237,0.12)]"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <div className="flex">
                {["JM", "CS", "RP", "AL"].map((init, i) => (
                  <div
                    key={init}
                    className="w-8 h-8 rounded-full border-2 border-[#050508] flex items-center justify-center text-[11px] font-bold text-black"
                    style={{
                      background:
                        "linear-gradient(135deg, #38bdf8, #818cf8)",
                      marginLeft: i === 0 ? 0 : -8,
                    }}
                  >
                    {init}
                  </div>
                ))}
              </div>
              <div>
                <div className="text-[#f59e0b] text-[13px]">★★★★★</div>
                <div className="text-[13px] text-[#94a3b8]">
                  <strong className="text-[#f1f5f9] font-semibold">
                    +500 empreendedores
                  </strong>{" "}
                  já usam esses prompts
                </div>
              </div>
            </div>
          </div>

          {/* ── Right: 3D Book ── */}
          <div className="hidden md:flex items-center justify-center relative">
            <div className="relative w-[280px] h-[360px] book-3d">
              {/* Spine */}
              <div className="book-spine">
                <span
                  className="text-[rgba(56,189,248,0.5)] text-[9px] font-bold tracking-[0.1em]"
                  style={{
                    fontFamily: "Syne, sans-serif",
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                  }}
                >
                  20 PROMPTS DE IA
                </span>
              </div>

              {/* Book face */}
              <div
                className="w-full h-full rounded-[4px_12px_12px_4px] border border-[rgba(56,189,248,0.2)] overflow-hidden relative flex flex-col justify-between p-7"
                style={{
                  background: "linear-gradient(145deg, #0d1120, #111827)",
                }}
              >
                {/* Inner glow */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(56,189,248,.08) 0%, transparent 60%)",
                  }}
                />

                <div>
                  <span className="inline-flex items-center gap-[6px] bg-[rgba(56,189,248,0.15)] border border-[rgba(56,189,248,0.3)] rounded-full px-3 py-[4px] text-[10px] font-bold text-[#38bdf8] uppercase tracking-[0.05em]">
                    ✦ Edição 2025
                  </span>
                </div>

                <div
                  className="text-[52px] text-center"
                  style={{
                    filter: "drop-shadow(0 0 20px rgba(56,189,248,0.5))",
                  }}
                >
                  🤖
                </div>

                <div>
                  <div
                    className="h-[2px] rounded-[2px] mb-[10px]"
                    style={{
                      background:
                        "linear-gradient(90deg, #38bdf8, #818cf8)",
                    }}
                  />
                  <div
                    className="text-[18px] font-extrabold leading-[1.2] text-[#f1f5f9] tracking-tight"
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    <span className="text-[#38bdf8]">20 Prompts</span> de IA
                    <br />
                    Para Negócios Locais
                  </div>
                  <div className="text-[11px] text-[#94a3b8] mt-[6px] tracking-[0.02em]">
                    Transforme sua Presença Digital
                  </div>
                  <div className="flex flex-col gap-[5px] mt-3">
                    <div className="h-[6px] rounded-[3px] bg-[rgba(255,255,255,0.06)] w-[95%]" />
                    <div className="h-[6px] rounded-[3px] bg-[rgba(255,255,255,0.06)] w-[80%]" />
                    <div className="h-[6px] rounded-[3px] bg-[rgba(255,255,255,0.06)] w-[60%]" />
                  </div>
                </div>
              </div>

              {/* Shadow */}
              <div className="book-shadow" />
            </div>

            {/* Float chips */}
            <div
              className="chip-1 absolute top-[10%] right-[-30px] bg-[#0d1120] border border-[rgba(99,179,237,0.12)] rounded-[10px] px-[14px] py-[10px] text-[12px] font-semibold flex items-center gap-2 whitespace-nowrap"
              style={{ boxShadow: "0 8px 32px rgba(0,0,0,.4)" }}
            >
              <span className="w-2 h-2 rounded-full bg-[#34d399]" style={{ boxShadow: "0 0 8px #34d399" }} />
              Gera clientes em 5min
            </div>
            <div
              className="chip-2 absolute bottom-[18%] left-[-40px] bg-[#0d1120] border border-[rgba(99,179,237,0.12)] rounded-[10px] px-[14px] py-[10px] text-[12px] font-semibold flex items-center gap-2 whitespace-nowrap"
              style={{ boxShadow: "0 8px 32px rgba(0,0,0,.4)" }}
            >
              <span className="w-2 h-2 rounded-full bg-[#f59e0b]" style={{ boxShadow: "0 0 8px #f59e0b" }} />
              Sem experiência em IA
            </div>
            <div
              className="chip-3 absolute top-[55%] right-[-20px] bg-[#0d1120] border border-[rgba(99,179,237,0.12)] rounded-[10px] px-[14px] py-[10px] text-[12px] font-semibold flex items-center gap-2 whitespace-nowrap"
              style={{ boxShadow: "0 8px 32px rgba(0,0,0,.4)" }}
            >
              <span className="w-2 h-2 rounded-full bg-[#38bdf8]" style={{ boxShadow: "0 0 8px #38bdf8" }} />
              100% prontos pra usar
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
