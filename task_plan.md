# Task Plan - Efeito Verde Trama, Stack Marquee Unificado e Reordenação de Serviços

## Objetivo
1. **Efeito Verde Interativo (estilo Trama — Rede Viva de Dados)**:
   - Criar `TramaParticlesCanvas.tsx`: nuvem 3D de partículas verdes bioluminescentes (esmeralda + verde-limão `#b8f947` + núcleo quente) com morfogênese por scroll entre as seções e reação imediata ao ponteiro do mouse (parallax 3D + campo de força elástico que move/ilumina partículas e conecta filamentos verdes ao passar o mouse).
   - Tornar os fundos das seções translúcidos/transparentes para o efeito verde brilhar atrás de todo o portfólio mantendo contraste e legibilidade nos cards.
2. **Seção "Stack & Ecossistema de Ferramentas" em Bloco Único com Animação Contínua**:
   - Unificar os 3 blocos/grids estáticos (que quebravam em 2, 2 e 3 linhas) em **um único bloco container** com faixas horizontais de 1 linha por categoria rolando automaticamente para o lado (marquee infinito alternando direções, pause on hover, fade lateral e 60fps via `translate3d`).
3. **Mover Seção de Serviços para depois de Projetos**:
   - Reordenar em `Index.tsx`: `Hero` → `About` → `Portfolio` → `Services` → `Contact`.
   - Atualizar ordem no `Sidebar.tsx` e no scroll-spy do `Index.tsx`.
4. **Build & Deploy**:
   - Validar build via `npm.cmd run build`.
   - Commit com autor `RaphaCalixto <NaoDrezzy@outlook.com>` e push para `origin master`.

## Fases do Projeto

### Phase 1: Efeito Verde Interativo (TramaParticlesCanvas) e CSS
- [x] Criar `src/components/TramaParticlesCanvas.tsx`.
- [x] Adicionar keyframes de marquee GPU-accelerated e máscaras no `src/index.css`.
**Status:** complete

### Phase 2: Stack Unificado com Marquee em AboutSection.tsx
- [x] Refatorar bloco "Stack & Ecossistema de Ferramentas" para 1 único container com 3 faixas de linha única animadas em marquee infinito.
**Status:** complete

### Phase 3: Reordenação de Seções e Integração Visual
- [x] Mover `<ServicesSection />` para depois de `<PortfolioSection />` em `Index.tsx`.
- [x] Integrar `<TramaParticlesCanvas />` no `Index.tsx` e ajustar transparência de fundo das seções.
- [x] Atualizar ordem do menu em `Sidebar.tsx`.
**Status:** complete

### Phase 4: Verificação de Build e Deploy Git
- [x] Executar `npx tsc --noEmit` e `npm.cmd run build` em `vertical-glow-portfolio-main` (compilado com sucesso em 6.68s).
- [x] Atualizar `task_plan.md` e `progress.md`.
- [x] Commit e push para `origin master`.
**Status:** complete
