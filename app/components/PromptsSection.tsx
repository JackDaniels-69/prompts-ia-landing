const CHECKOUT = "https://pay.kiwify.com.br/FMluUQq";

const prompts = [
  {
    num: "01",
    category: "Marketing",
    title: "Criador de Posts Magnéticos para Instagram",
    preview:
      '"Crie 5 posts irresistíveis para [tipo de negócio] em [cidade] com chamada para ação que gere mensagens no WhatsApp..."',
  },
  {
    num: "02",
    category: "Atendimento",
    title: "Roteiro de Atendimento que Converte",
    preview:
      '"Escreva um script de atendimento para [produto/serviço] que responda dúvidas, elimine objeções e conduza ao fechamento..."',
  },
  {
    num: "05",
    category: "Google Meu Negócio",
    title: "Respostas Profissionais para Avaliações",
    preview:
      '"Responda esta avaliação [positiva/negativa] de forma que demonstre profissionalismo e converta leitores em novos clientes..."',
  },
  {
    num: "08",
    category: "Vendas",
    title: "Sequência de Mensagens para Reativar Clientes",
    preview:
      '"Crie uma sequência de 3 mensagens para trazer de volta clientes que não compram há 60 dias sem parecer desesperado..."',
  },
  {
    num: "12",
    category: "Conteúdo",
    title: "Calendário Editorial Mensal Completo",
    preview:
      '"Crie um calendário de conteúdo para 30 dias para [negócio] com temas, formatos e melhores horários de publicação..."',
  },
  {
    num: "17",
    category: "Estratégia",
    title: "Análise de Concorrentes e Diferenciais",
    preview:
      '"Analise os pontos fracos de concorrentes em [nicho] e crie uma estratégia de posicionamento única para meu negócio em [cidade]..."',
  },
];

export default function PromptsSection() {
  return (
    <section
      id="prompts"
      className="py-[100px]"
      style={{
        background:
          "linear-gradient(180deg, transparent, rgba(56,189,248,0.02), transparent)",
      }}
    >
      <div className="max-w-[1100px] mx-auto px-6 relative z-10">
        <div className="reveal text-center">
          <span className="block text-[12px] font-bold text-[#38bdf8] uppercase tracking-[0.12em] mb-4">
            Prévia exclusiva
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
            Veja alguns dos{" "}
            <span className="text-[#38bdf8]">20 prompts</span> que você vai
            receber
          </h2>
          <p className="text-[17px] text-[#94a3b8] max-w-[540px] mx-auto leading-[1.6]">
            Esses são apenas exemplos. O material completo traz estratégias
            ainda mais poderosas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
          {prompts.map((p) => (
            <div
              key={p.num}
              className="reveal bg-[#0d1120] border border-[rgba(99,179,237,0.12)] rounded-[14px] px-6 py-[22px] transition-all duration-300 hover:border-[rgba(56,189,248,0.3)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)]"
            >
              <div className="flex items-center gap-[10px] mb-3">
                <div
                  className="w-7 h-7 rounded-[6px] flex items-center justify-center text-[12px] font-extrabold text-[#38bdf8] flex-shrink-0"
                  style={{
                    fontFamily: "Syne, sans-serif",
                    background: "rgba(56,189,248,0.12)",
                    border: "1px solid rgba(56,189,248,0.25)",
                  }}
                >
                  {p.num}
                </div>
                <span className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-[0.06em]">
                  {p.category}
                </span>
              </div>
              <div
                className="text-[15px] font-bold mb-2 tracking-[-0.01em]"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {p.title}
              </div>
              <div
                className="text-[13px] text-[#475569] leading-[1.5] italic border-l-2 border-[rgba(56,189,248,0.2)] pl-3 mt-[10px]"
              >
                {p.preview}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10 reveal">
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
          >
            Ver os 20 Prompts Completos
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
        </div>
      </div>
    </section>
  );
}
