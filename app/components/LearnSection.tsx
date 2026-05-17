const learnItems = [
  {
    title: "20 prompts completos e prontos para usar",
    desc: "Copie, adapte ao seu negócio e cole em qualquer IA. Simples assim.",
  },
  {
    title: "Estratégias de marketing digital local",
    desc: "Descubra como usar IA para atrair clientes na sua cidade com custo zero.",
  },
  {
    title: "Automações de atendimento e vendas",
    desc: "Scripts testados que transformam curiosos em clientes pagantes.",
  },
  {
    title: "Guia de personalização para o seu nicho",
    desc: "Como adaptar cada prompt para o seu tipo específico de negócio.",
  },
  {
    title: "Acesso imediato e vitalício",
    desc: "Comprou uma vez, tem para sempre. E todas as atualizações sem custo extra.",
  },
];

const stats = [
  { num: "20", label: "Prompts Prontos" },
  { num: "500+", label: "Usuários Ativos" },
  { num: "5min", label: "Para Primeiros Resultados" },
  { num: "100%", label: "Satisfação Garantida" },
];

const testimonials = [
  {
    text: '"Usei o prompt de Instagram e em 3 dias recebi 12 mensagens de novos clientes. Melhor investimento do mês."',
    author: "— Carla S., dona de salão de beleza, SP",
  },
  {
    text: '"O prompt de reativação de clientes trouxe 8 pessoas antigas de volta em uma semana. Incrível."',
    author: "— Rodrigo M., dono de restaurante, RJ",
  },
];

export default function LearnSection() {
  return (
    <section id="learn" className="py-[100px]">
      <div className="max-w-[1100px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px] items-center">
          {/* Left */}
          <div>
            <div className="reveal">
              <span className="block text-[12px] font-bold text-[#38bdf8] uppercase tracking-[0.12em] mb-4">
                O que você vai receber
              </span>
              <h2
                className="mb-0"
                style={{
                  fontFamily: "Syne, sans-serif",
                  fontSize: "clamp(26px, 3.5vw, 40px)",
                  lineHeight: 1.15,
                  letterSpacing: "-0.025em",
                  fontWeight: 700,
                }}
              >
                Tudo que está incluído{" "}
                <span className="text-[#38bdf8]">no seu acesso</span>
              </h2>
            </div>

            <div className="flex flex-col gap-4 mt-10">
              {learnItems.map((item) => (
                <div
                  key={item.title}
                  className="reveal flex gap-4 items-start px-5 py-[18px] bg-[#0d1120] border border-[rgba(99,179,237,0.12)] rounded-[12px] transition-all duration-[250ms] hover:border-[rgba(56,189,248,0.25)] hover:translate-x-1"
                >
                  <div
                    className="w-[22px] h-[22px] rounded-full flex items-center justify-center flex-shrink-0 mt-[2px]"
                    style={{
                      background:
                        "linear-gradient(135deg, #38bdf8, #818cf8)",
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      className="w-3 h-3 text-black"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="text-[15px] text-[#94a3b8] leading-[1.5]">
                    <strong className="block mb-1 text-[#f1f5f9] font-semibold text-[15px]">
                      {item.title}
                    </strong>
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="reveal flex flex-col gap-5">
            {/* Stats */}
            <div
              className="bg-[#0d1120] border border-[rgba(99,179,237,0.12)] rounded-[20px] p-9 grid grid-cols-2 gap-7"
            >
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div
                    className="text-[38px] font-bold leading-none mb-[6px]"
                    style={{
                      fontFamily: "Syne, sans-serif",
                      letterSpacing: "-0.03em",
                      background:
                        "linear-gradient(135deg, #38bdf8, #818cf8)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {s.num}
                  </div>
                  <div className="text-[13px] text-[#94a3b8] font-medium">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Testimonials */}
            <div className="bg-[#0d1120] border border-[rgba(99,179,237,0.12)] rounded-[16px] p-6">
              <div className="text-[13px] font-bold text-[#38bdf8] uppercase tracking-[0.06em] mb-[14px]">
                💬 O que dizem os usuários
              </div>
              {testimonials.map((t, i) => (
                <div key={i}>
                  <p className="text-[14px] text-[#94a3b8] leading-[1.6] italic mb-3">
                    {t.text}
                  </p>
                  <p className="text-[12px] text-[#475569] font-semibold">
                    {t.author}
                  </p>
                  {i < testimonials.length - 1 && (
                    <div className="border-t border-[rgba(99,179,237,0.12)] my-4" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
