const CHECKOUT = "https://pay.kiwify.com.br/FMluUQq";

export default function Footer() {
  return (
    <footer className="py-10 border-t border-[rgba(99,179,237,0.12)] text-center relative z-10">
      <div className="max-w-[1100px] mx-auto px-6">
        <div
          className="font-extrabold text-[18px] text-[#f1f5f9] tracking-tight mb-[10px]"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          Prompts<span className="text-[#38bdf8]">IA</span>
        </div>
        <p className="text-[13px] text-[#475569]">
          © 2025 20 Prompts de IA Para Negócios Locais. Todos os direitos
          reservados.
        </p>
        <p className="mt-[6px]">
          <a
            href={CHECKOUT}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] text-[#38bdf8] no-underline hover:underline"
          >
            Adquirir Agora
          </a>
        </p>
      </div>
    </footer>
  );
}
