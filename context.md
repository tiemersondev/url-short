# Shortly — Context

## Visão Geral
Aplicação web de encurtamento de URLs baseada no desafio Frontend Mentor "Shortly URL Shortening API Challenge".

## Stack Tecnológica
- **Framework:** Next.js 14 (App Router, TypeScript)
- **Estilização:** Tailwind CSS 3.4 + custom tokens
- **Fonte:** Poppins (Google Fonts via next/font) — weights 500 e 700
- **API Externa:** Clean URI (https://cleanuri.com/api/v1/shorten)
- **Persistência:** localStorage (client-side, hook `useLinks`)
- **Deploy:** Vercel

## Arquitetura
- Route Handler `POST /api/shorten` → proxy reverso para Clean URI (evita CORS)
- `useLinks` hook centraliza: estado, localStorage, chamada à API, clipboard
- Hidratação segura: `useEffect` com flag `hydrated` antes de ler/gravar localStorage
- Componentes de layout: Navbar (mobile menu), Footer
- Componentes de seção: Hero, Shortener, Stats, CTA
- Componentes de UI: ShortenerForm (controlled), LinkCard (stateless)

## Paleta de Cores
| Token             | Valor HSL                  | Classe Tailwind           |
|-------------------|----------------------------|---------------------------|
| cyan-primary      | hsl(180, 66%, 49%)         | bg/text-cyan-primary      |
| cyan-light        | hsl(180, 57%, 75%)         | hover:bg-cyan-light       |
| purple-dark       | hsl(257, 27%, 26%)         | bg-purple-dark            |
| red-error         | hsl(0, 87%, 67%)           | text-red-error, ring      |
| gray-400          | hsl(0, 0%, 75%)            | border-gray-400           |
| gray-500          | hsl(257, 7%, 63%)          | text-gray-500             |
| gray-900          | hsl(255, 11%, 22%)         | text-gray-900             |
| gray-950          | hsl(260, 8%, 14%)          | bg-gray-950 (footer)      |
| stats-bg          | hsl(225, 33%, 95%)         | bg-stats-bg               |

## Tipografia
- Família: Poppins (next/font/google, subsets: latin)
- Pesos: 500, 700
- Base: 18px

## Regras de Negócio
1. Campo vazio → erro "Please add a link" (sem chamada à API)
2. Card novo → inserido no TOPO da lista
3. Lista persiste via localStorage após refresh
4. Botão Copy → estado "Copied!" por 3 segundos, reset automático
5. Somente um link pode estar em estado "Copied!" por vez

## Decisões Técnicas
- Proxy server-side resolve CORS em produção sem serviço extra
- `crypto.randomUUID()` para IDs dos links (disponível em contextos seguros)
- Fallback `document.execCommand('copy')` para browsers mais antigos
- StatCard tem offset progressivo de 40px (stagger visual do design)
- Mobile hamburger: animação CSS pura, sem biblioteca