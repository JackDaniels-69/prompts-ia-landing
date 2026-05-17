const CHECKOUT = "https://pay.kiwify.com.br/FMluUQq";

const includes = [
  "20 prompts prontos para usar imediatamente",
  "Funciona com ChatGPT, Gemini, Claude e outros",
  "Guia de personalização por nicho incluído",
  "Atualizações gratuitas para sempre",
  "Acesso imediato após o pagamento",
  "Garantia de 7 dias — ou seu dinheiro de volta",
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-[100px] text-center">
      <div className="max-w-[1100px] mx-auto px-6 relative z-10">
        <div className="reveal">
          <span className="block text-[12px] font-bold text-[#38bdf8] uppercase tracking-[0.12em] mb-4">
            Investimento
          </span>
          <h2
            className="mb-4"
            style={{
              fontFamily: "Syne, sans-serif",
              fontSize: "clamp(26px, 3.5vw, 40px)",
              lineHeight: 1.15,
              letterSpacing: "-0.025em",
              fontWeight: 700,
            }}
          >
            Preço que cabe no bolso.
            <br />
            <span className="text-[#38bdf8]">Resultado que impressiona.</span>
          </h2>
          <p className="text-[17px] text-[#94a3b8] max-w-[540px] mx-auto leading-[1.6]">
            Uma única vez. Sem mensalidade. Sem pegadinha.
          </p>
        </div>

        {/* Card */}
        <div
          className="price-card reveal relative overflow-hidden max-w-[560px] mx-auto mt-14 bg-[#0d1120] border border-[rgba(56,189,248,0.25)] rounded-[24px] px-10 py-12 text-center"
          style={{
            boxShadow:
              "0 0 80px rgba(56,189,248,.08), 0 40px 80px rgba(0,0,0,.4)",
          }}
        >
          {/* Offer badge */}
          <div className="inline-flex items-center gap-2 rounded-full px-[14px] py-[5px] text-[12px] font-bold text-[#f59e0b] uppercase tracking-[0.05em] mb-6"
            style={{
              background: "linear-gradient(135deg, rgba(245,158,11,0.12), rgba(252,211,77,0.08))",
              border: "1px solid rgba(245,158,11,0.3)",
            }}
          >
            🔥 Oferta por tempo limitado
          </div>

          <div className="text-[20px] font-semibold text-[#94a3b8] mb-3">
            20 Prompts de IA para Negócios Locais
          </div>
          <div className="text-[20px] text-[#475569] line-through mb-1">
            De R$ 97,00
          </div>
          <div
            className="leading-none mb-[6px]"
            style={{
              fontFamily: "Syne, sans-serif",
              fontSize: 68,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "#f1f5f9",
            }}
          >
            <sup
              className="text-[28px] align-top text-[#94a3b8]"
              style={{ marginTop: 12 }}
            >
              R$
            </sup>
            27
          </div>
          <div className="text-[14px] text-[#94a3b8] mb-8">
            Pagamento único • Acesso vitalício • Entrega imediata
          </div>

          {/* Includes list */}
          <div
            className="flex flex-col gap-3 text-left mb-9 p-6 rounded-[12px]"
            style={{
              background: "rgba(56,189,248,0.04)",
              border: "1px solid rgba(56,189,248,0.1)",
            }}
          >
            {includes.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 text-[14px] text-[#94a3b8]"
              >
                <span className="text-[#34d399] text-[16px]">✓</span>
                {item}
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href={CHECKOUT}
            target="_blank"
            rel="noopener noreferrer"
            className="glow-pulse flex items-center justify-center gap-3 w-full text-black font-extrabold text-[18px] px-8 py-5 rounded-[14px] mb-[14px] transition-all duration-[250ms] hover:-translate-y-[3px] no-underline"
            style={{
              fontFamily: "Syne, sans-serif",
              background: "linear-gradient(135deg, #38bdf8, #0ea5e9)",
              letterSpacing: "-0.01em",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                "0 0 80px rgba(56,189,248,.55), 0 16px 40px rgba(0,0,0,.5)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = "";
            }}
          >
            🚀 Quero Meu Acesso Por R$ 27
          </a>
          <div className="flex items-center justify-center gap-[6px] text-[13px] text-[#475569]">
            <span className="text-[16px]">🛡️</span>
            Garantia de 7 dias. Se não gostar, devolvemos 100% do valor.
          </div>
        </div>
      </div>
    </section>
  );
}
