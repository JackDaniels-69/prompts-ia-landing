const benefits = [
  {
    icon: "⚡",
    title: "Resultados em minutos",
    desc: "Cole o prompt, preencha as informações do seu negócio e a IA entrega resultados prontos — sem curva de aprendizado.",
  },
  {
    icon: "🎯",
    title: "Feito para negócios locais",
    desc: "Nada genérico. Cada prompt foi pensado para a realidade de quem atende clientes na sua cidade e precisa se destacar.",
  },
  {
    icon: "📈",
    title: "Mais clientes, menos esforço",
    desc: "Geração de conteúdo, respostas a clientes, estratégias de marketing — tudo automatizado com IA.",
  },
  {
    icon: "🔒",
    title: "Funciona com qualquer IA",
    desc: "ChatGPT, Gemini, Claude — os prompts funcionam com qualquer ferramenta de IA que você já usa ou vai usar.",
  },
  {
    icon: "🚀",
    title: "Acesso imediato",
    desc: "Comprou, acessou. Sem espera, sem complicação. Em menos de 2 minutos você já está usando seus primeiros prompts.",
  },
  {
    icon: "💡",
    title: "Linguagem simples",
    desc: "Sem jargões técnicos. Se você sabe usar o WhatsApp, você consegue usar esses prompts. Prometemos.",
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-[100px]">
      <div className="max-w-[1100px] mx-auto px-6 relative z-10">
        <div className="reveal">
          <span className="block text-[12px] font-bold text-[#38bdf8] uppercase tracking-[0.12em] mb-4">
            Por que funciona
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
            Tudo que você precisa para{" "}
            <br className="hidden sm:block" />
            <span className="text-[#38bdf8]">dominar a IA</span> no seu negócio
          </h2>
          <p className="text-[17px] text-[#94a3b8] max-w-[540px] leading-[1.6]">
            Não é sobre tecnologia. É sobre resultados. Cada prompt foi criado
            para resolver um problema real do negócio local.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="benefit-card reveal relative overflow-hidden bg-[#0d1120] border border-[rgba(99,179,237,0.12)] rounded-[16px] p-7 transition-all duration-300 hover:border-[rgba(56,189,248,0.3)] hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
            >
              <span
                className="block text-[32px] mb-4"
                style={{
                  filter: "drop-shadow(0 0 12px rgba(56,189,248,0.4))",
                }}
              >
                {b.icon}
              </span>
              <div
                className="text-[17px] font-bold mb-[10px] tracking-[-0.015em]"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {b.title}
              </div>
              <p className="text-[14px] text-[#94a3b8] leading-[1.6]">
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
