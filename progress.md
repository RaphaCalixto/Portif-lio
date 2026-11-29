# Progress Log

## [2026-11-29]
- Adicionados 2 novos projetos ao portfólio:
  1. **Trama — Rede Viva de Dados** (Live: `https://rede-rho.vercel.app/` | GitHub: `https://github.com/RaphaCalixto/Rede`)
  2. **Arbo · Vila Nova Conceição** (Live: `https://apartamento-eight.vercel.app/` | GitHub: `https://github.com/RaphaCalixto/apartamento`)
- Imagens salvas localmente em `vertical-glow-portfolio-main/public/projects/trama.png` e `arbo.png`.
- Catálogo do portfólio expandido para 28 projetos completos no componente `PortfolioSection.tsx`.
- Revisão completa e balanceamento dos filtros em `PortfolioSection.tsx`:
  - **Filtro `--mobile` (5 projetos)**:
    - `CineRapha` (Player & streaming app desktop/local)
    - `NutriPlan Pro` (SaaS com suporte nativo a PWA e mobile)
    - `Nutri — Dra. Laís Leal` (Mobile experience nutricional)
    - `Poupe Bem` (Sistema financeiro PWA / mobile)
    - `Elle et Lui` (E-commerce mobile-first / m-commerce com PDV)
  - **Filtro `--fullstack` (5 projetos)**:
    - Removida a tag `backend` de `PAYROT` (confirmado via inspeção de dependências: trata-se puramente de frontend React/Tailwind/Framer Motion).
    - Mantidos os 5 projetos verdadeiramente fullstack com APIs, bancos de dados ou serviços backend: `CineRapha`, `NutriPlan Pro`, `Poupe Bem`, `Elle et Lui` e `Inovative Automação`.
  - **Filtro `--web` (28 projetos)** e **Filtro `--all` (28 projetos)** perfeitamente integrados.
- Compilação validada com sucesso via `npm.cmd run build` em 6.13s sem erros.
