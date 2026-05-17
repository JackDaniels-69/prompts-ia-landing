# 20 Prompts de IA Para Negócios Locais — Landing Page

Landing page premium em Next.js 14 com App Router, TypeScript e Tailwind CSS.

## Stack

- **Next.js 14** — App Router
- **TypeScript**
- **Tailwind CSS**
- **Google Fonts** — Syne + DM Sans

## Estrutura

```
app/
├── layout.tsx          # Root layout + metadata SEO
├── page.tsx            # Página principal (compõe todos os sections)
├── globals.css         # Estilos globais, animações, variáveis CSS
└── components/
    ├── Background.tsx      # Grid + orbs de glow
    ├── Navbar.tsx          # Navegação fixa com scroll effect
    ├── Hero.tsx            # Hero com mockup 3D do ebook
    ├── TrustBar.tsx        # Barra de nichos
    ├── Benefits.tsx        # 6 cards de benefícios
    ├── PromptsSection.tsx  # Prévia dos 20 prompts
    ├── LearnSection.tsx    # O que está incluso + stats + depoimentos
    ├── Pricing.tsx         # Card de preço com CTA
    ├── FAQ.tsx             # Accordion de perguntas frequentes
    ├── FinalCTA.tsx        # Seção final de conversão
    ├── Footer.tsx          # Rodapé
    ├── RevealProvider.tsx  # Client wrapper para scroll reveal
    └── useScrollReveal.ts  # Hook de animação de entrada
```

## Como rodar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Deploy na Vercel

### Opção 1 — Via CLI

```bash
npm install -g vercel
vercel
```

### Opção 2 — Via GitHub

1. Suba o projeto para um repositório GitHub
2. Acesse [vercel.com](https://vercel.com) e clique em **"Add New Project"**
3. Importe o repositório
4. Clique em **Deploy** — zero configuração necessária

A Vercel detecta Next.js automaticamente.

## Checkout

Todos os botões apontam para:
```
https://pay.kiwify.com.br/FMluUQq
```

Para trocar o link, edite a constante `CHECKOUT` nos arquivos:
- `app/components/Hero.tsx`
- `app/components/PromptsSection.tsx`
- `app/components/Pricing.tsx`
- `app/components/FinalCTA.tsx`
- `app/components/Footer.tsx`
- `app/components/Navbar.tsx`
