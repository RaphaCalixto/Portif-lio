# Task Plan - Adicionar Denguinho e Ajustar Categoria Dra. Laís Leal

## Objetivo
1. **Adicionar novo projeto ao portfólio**:
   - **Projeto**: `DENGUINHO | Bala baiana e doces artesanais`
   - **Live URL**: `https://doceria-rho-liard.vercel.app/`
   - **GitHub**: `https://github.com/RaphaCalixto/Doceria`
   - **Preview Asset**: Salvo localmente em `vertical-glow-portfolio-main/public/projects/denguinho.png`.
   - **Categoria**: `['web']`.
   - **Tecnologias**: JavaScript ES6+, Matter.js (física 2D interativa), GSAP, ScrollTrigger, Lenis, CSS 3D Transforms, HTML5.
2. **Ajustar Projeto Dra. Laís Leal**:
   - Remover da categoria `mobile`, mantendo estritamente em `web` (`categories: ['web']`).
3. **Validar Contagens dos Filtros**:
   - `--all`: 29 projetos.
   - `--web`: 29 projetos.
   - `--fullstack`: 5 projetos (`CineRapha`, `NutriPlan Pro`, `Poupe Bem`, `Elle et Lui`, `Inovative Automação`).
   - `--mobile`: 4 projetos (`CineRapha`, `NutriPlan Pro`, `Poupe Bem`, `Elle et Lui`).
4. **Build & Deploy**:
   - Compilar via Vite (`npm run build`).
   - Commit com autor `RaphaCalixto <NaoDrezzy@outlook.com>` e push para `origin master`.

## Fases do Projeto

### Phase 1: Download de Assets e Edição de PortfolioSection.tsx
- [x] Baixar preview de `RaphaCalixto/Doceria` para `public/projects/denguinho.png` (294 KB).
- [x] Inserir `DENGUINHO` como id: 1 na lista de projetos com categoria `web`.
- [x] Atualizar `Nutri — Dra. Laís Leal` para `categories: ['web']` (removido de `mobile`).
- [x] Renumerar ordenadamente todos os IDs de 1 a 29.
**Status:** complete

### Phase 2: Verificação de Build e Deploy Git
- [x] Executar `npm.cmd run build` em `vertical-glow-portfolio-main` (compilado com sucesso em 6.67s).
- [ ] Realizar git commit com autor `RaphaCalixto <NaoDrezzy@outlook.com>` e push para `origin master`.
**Status:** in_progress
