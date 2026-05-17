const CHECKOUT = "https://pay.kiwify.com.br/FMluUQq";

export default function FinalCTA() {
  return (
    <section
      id="final-cta"
      className="final-cta-radial py-[100px] text-center relative overflow-hidden"
    >
      <div className="max-w-[1100px] mx-auto px-6 relative z-10">
        <div className="reveal">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[rgba(56,189,248,0.08)] border border-[rgba(56,189,248,0.25)] rounded-full px-4 py-[6px] text-[13px] font-semibold text-[#38bdf8] uppercase tracking-[0.04em] mb-7">
            <span className="badge-dot w-[6px] h-[6px] rounded-full bg-[#38bdf8] inline-block" />
            ⏰ Oferta por tempo limitado
          </div>

          <h2
            className="mb-5"
            style={{
              fontFamily: "Syne, sans-serif",
              fontSize: "clamp(28px, 4vw, 48px)",
              letterSpacing: "-0.025em",
              fontWeight: 700,
              lineHeight: 1.15,
            }}
          >
            Pare de perder clientes
            <br />
            para a concorrência.
            <br />
            <span className="text-[#38bdf8]">A IA está do seu lado.</span>
          </h2>

          <p className="text-[18px] text-[#94a3b8] max-w-[500px] mx-auto mb-10 leading-[1.6]">
            Mais de 500 empreendedores locais já estão usando IA para crescer.
            Por apenas R$27, você tem acesso a tudo que precisa para não ficar
            para trás.
          </p>

          <a
            href={CHECKOUT}
            target="_blank"
            rel="noopener noreferrer"
            className="glow-pulse inline-flex items-center gap-3 text-black font-extrabold text-[20px] px-12 py-[22px] rounded-[14px] no-underline transition-all duration-[250ms] hover:-translate-y-1"
            style={{
              fontFamily: "Syne, sans-serif",
              background: "linear-gradient(135deg, #38bdf8, #0ea5e9)",
              letterSpacing: "-0.01em",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                "0 0 100px rgba(56,189,248,.6), 0 20px 60px rgba(0,0,0,.6)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = "";
            }}
          >
            🚀 Garantir Meu Acesso Por R$ 27
          </a>

          <div className="mt-[18px] text-[13px] text-[#475569] flex items-center justify-center gap-5 flex-wrap">
            <span>🔒 Pagamento 100% Seguro</span>
            <span>⚡ Acesso Imediato</span>
            <span>🛡️ Garantia de 7 Dias</span>
          </div>
        </div>
      </div>
    </section>
  );
}
