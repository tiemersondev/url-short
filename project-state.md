# Shortly — Project State

## Status Atual
**Passo 2 — Concluído. Aguardando aprovação para Passo 3.**

---

## ✅ Concluído
- [x] Análise do design (desktop, mobile, active states, mobile nav)
- [x] Definição de arquitetura, paleta de cores, decisões técnicas
- [x] package.json, tailwind.config.ts, postcss.config.js, next.config.ts
- [x] globals.css com tokens de componente (.btn-primary, .nav-link)
- [x] app/layout.tsx com Poppins via next/font
- [x] types/index.ts (ShortenedLink, ShortenApiResponse)
- [x] app/page.tsx (composição das seções)
- [x] Navbar — desktop + menu mobile com animação hamburger
- [x] Footer — 3 colunas de links + 4 ícones sociais SVG
- [x] HeroSection — ilustração + texto + CTA
- [x] ShortenerSection — composição com form + lista de cards
- [x] StatsSection — 3 cards com offset escalonado + barra conectora
- [x] CtaSection — fundo roxo com background image
- [x] ShortenerForm — input controlado, estado de erro, loading spinner
- [x] LinkCard — layout desktop e mobile, botão copy com feedback
- [x] useLinks hook — estado, localStorage, shortenUrl, copyLink, copiedId
- [x] Route Handler /api/shorten — proxy para Clean URI API
- [x] context.md atualizado
- [x] project-state.md atualizado

---

## 🔄 Em andamento
- [ ] Aguardando aprovação do Passo 2

---

## 📋 Próximos Passos
- **Passo 3:** Validação de URL mais robusta no proxy, testes de erro da API, 
  refinamentos de acessibilidade (aria-live para lista de links)
- **Passo 4:** .env.example, vercel.json se necessário, README personalizado,
  checklist de deploy

---

## 🐛 Bugs Conhecidos / Pendências
- Imagens (illustration-working.svg, icons de stats, bg SVGs) devem ser 
  copiadas para /public/images/ do pacote original do Frontend Mentor
- Clean URI pode retornar 422 para URLs malformadas — tratado no proxy com 
  mensagem genérica amigável
- crypto.randomUUID() requer contexto seguro (HTTPS) — em produção Vercel OK; 
  localhost OK; HTTP puro falharia
- StatsSection: offset mobile desativado (apenas desktop) para evitar overlap