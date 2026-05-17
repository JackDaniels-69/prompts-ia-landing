"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Preciso ter experiência com IA para usar?",
    a: "Não! Os prompts foram desenvolvidos exatamente para pessoas que nunca usaram IA. É só copiar, preencher as informações do seu negócio e colar em qualquer ferramenta de IA gratuita. Se você usa WhatsApp, consegue usar isso.",
  },
  {
    q: "Quais ferramentas de IA são compatíveis?",
    a: "Todos os prompts funcionam com ChatGPT (versão gratuita e paga), Google Gemini, Claude, Copilot e praticamente qualquer outra IA de texto disponível no mercado. Você não precisa pagar por nenhuma delas para começar.",
  },
  {
    q: "Para qual tipo de negócio funciona?",
    a: "Para qualquer negócio local: restaurante, salão, barbearia, academia, clínica, escritório, loja física, imobiliária, prestadores de serviço e muito mais. O guia inclui instruções de personalização para cada nicho.",
  },
  {
    q: "Como recebo o produto após a compra?",
    a: "O acesso é liberado imediatamente após a confirmação do pagamento. Você recebe um e-mail com o link de acesso em menos de 2 minutos — pode começar a usar na hora.",
  },
  {
    q: "E se eu não gostar? Existe garantia?",
    a: "Sim! Você tem 7 dias de garantia incondicional. Se por qualquer motivo não ficar satisfeito, basta solicitar o reembolso e devolvemos 100% do valor pago. Sem burocracia, sem perguntas.",
  },
  {
    q: "Os prompts ficam desatualizados?",
    a: "Não! Você recebe todas as atualizações futuras sem custo adicional. Conforme as ferramentas de IA evoluem, os prompts são aprimorados e você tem acesso automático às novas versões.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) =>
    setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <section id="faq" className="py-[100px]">
      <div className="max-w-[1100px] mx-auto px-6 relative z-10">
        <div className="text-center reveal">
          <span className="block text-[12px] font-bold text-[#38bdf8] uppercase tracking-[0.12em] mb-4">
            Dúvidas frequentes
          </span>
          <h2
            style={{
              fontFamily: "Syne, sans-serif",
              fontSize: "clamp(26px, 3.5vw, 40px)",
              lineHeight: 1.15,
              letterSpacing: "-0.025em",
              fontWeight: 700,
            }}
          >
            Perguntas &amp;{" "}
            <span className="text-[#38bdf8]">Respostas</span>
          </h2>
        </div>

        <div className="max-w-[700px] mx-auto mt-12 flex flex-col gap-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className={`faq-item reveal bg-[#0d1120] rounded-[12px] overflow-hidden transition-all duration-200 ${
                  isOpen
                    ? "border border-[rgba(56,189,248,0.25)]"
                    : "border border-[rgba(99,179,237,0.12)]"
                }`}
              >
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left bg-transparent border-none cursor-pointer text-[#f1f5f9] text-[15px] font-semibold gap-4"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  {faq.q}
                  <div
                    className={`faq-arrow w-[22px] h-[22px] flex-shrink-0 rounded-full flex items-center justify-center text-[#38bdf8] text-[12px] ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    style={{
                      background: "rgba(56,189,248,0.1)",
                      transition: "transform 0.3s",
                    }}
                  >
                    ▼
                  </div>
                </button>
                <div
                  className={`faq-answer overflow-hidden transition-all duration-[350ms] px-6 text-[14px] text-[#94a3b8] leading-[1.65] ${
                    isOpen ? "max-h-[300px] pb-5" : "max-h-0"
                  }`}
                >
                  {faq.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
