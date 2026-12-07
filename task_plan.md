# Task Plan - Stack Arrastável com Inércia (Drag & Fling) e Novo Site Lais Leal Nutricionista

## Objetivo
1. **Faixas do Stack Interativas (Drag & Fling)**:
   - Criar `DraggableMarqueeRow.tsx` substituindo CSS keyframes por um loop físico contínuo com Pointer Events (`setPointerCapture`), rastreamento 1:1 durante o arrasto, arremesso com inércia/fricção suave ao soltar ("jogar" para o lado), suporte a scroll horizontal de trackpad, pausa no hover (permitindo arremessar mesmo com o mouse em cima) e wrap modular infinito sem saltos.
2. **Incluir Novo Site da Nutri Lais Leal**:
   - Baixar screenshot oficial (`01-hero.png`) para `public/projects/nutri-lais-leal.png`.
   - Adicionar `Lais Leal Nutricionista | Emagrecimento, Atletas & Gestantes` (`https://nutrilaisleal.com.br/`, `RaphaCalixto/nutri-lais-leal`) no topo do `PortfolioSection.tsx` (categoria `['web']`) e renumerar todos os 30 projetos.
3. **Build & Deploy**:
   - Validar `npx tsc --noEmit` e `npm.cmd run build`.
   - Commit com autor `RaphaCalixto <NaoDrezzy@outlook.com>` e push para `origin master`.

## Fases do Projeto

### Phase 1: DraggableMarqueeRow (Drag & Fling Físico)
- [x] Criar `src/components/DraggableMarqueeRow.tsx` (1:1 tracking, fling momentum, wrap infinito modular, trackpad horizontal, reduced-motion).
- [x] Integrar nas 3 faixas de `AboutSection.tsx` e limpar keyframes obsoletos em `src/index.css`.
**Status:** complete

### Phase 2: Inclusão do Site Lais Leal Nutricionista
- [x] Baixar `docs/screenshots/01-hero.png` para `public/projects/nutri-lais-leal.png`.
- [x] Adicionar projeto ao `PortfolioSection.tsx` com stack real (`Next.js 16`, `React 19`, `TypeScript`, `Tailwind CSS v4`, `GSAP`, `ScrollTrigger`, `Framer Motion`) e renumerar IDs (total: 30).
**Status:** complete

### Phase 3: Build & Deploy Git
- [x] Executar `npx tsc --noEmit` e `npm.cmd run build` (sucesso em 5.09s).
- [x] Commit e push para `origin master`.
**Status:** complete
