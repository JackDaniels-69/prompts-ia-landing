const niches = [
  "🍕 Restaurantes",
  "💇 Salões de Beleza",
  "🏋️ Academias",
  "🏠 Imobiliárias",
  "🔧 Prestadores de Serviço",
  "🛒 Comércio Local",
];

export default function TrustBar() {
  return (
    <div
      className="py-7 border-t border-b border-[rgba(99,179,237,0.12)] relative z-10"
    >
      <div className="max-w-[1100px] mx-auto px-6 flex items-center justify-center gap-3 flex-wrap">
        <span
          className="text-[12px] font-semibold text-[#475569] uppercase tracking-[0.08em]"
        >
          Funciona para:
        </span>
        <div className="flex items-center gap-7 flex-wrap justify-center">
          {niches.map((n) => (
            <span
              key={n}
              className="text-[14px] font-bold text-[#475569] tracking-tight transition-colors duration-200 hover:text-[#94a3b8]"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              {n}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
