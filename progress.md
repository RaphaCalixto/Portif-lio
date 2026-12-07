# Progress Log

## [2026-12-07] — Stack Drag & Fling + Site Lais Leal Nutricionista
- **Faixas do Stack Arrastáveis com Inércia (`DraggableMarqueeRow.tsx`)**:
  - Substituídos os keyframes CSS por motor físico 60/120fps via `requestAnimationFrame` + `translate3d` direto na ref (zero re-renders durante o gesto).
  - Rastreamento 1:1 ao segurar e arrastar (`cursor-grab` / `cursor-grabbing`, `touch-action: pan-y`).
  - Arremesso com momentum/inércia (`fling`): ao jogar a faixa para a esquerda ou direita, ela desliza com desaceleração suave mesmo com o mouse sobre a faixa, voltando ao auto-scroll contínuo assim que o mouse sai.
  - Wrap modular infinito com 3 cópias e `ResizeObserver`, além de suporte a swipe horizontal em trackpad (`wheel`).
- **Novo Projeto Adicionado ao Portfólio**:
  - **Lais Leal Nutricionista | Emagrecimento, Atletas & Gestantes**
  - Live: `https://nutrilaisleal.com.br/` | GitHub: `https://github.com/RaphaCalixto/nutri-lais-leal`
  - Screenshot oficial salvo em `vertical-glow-portfolio-main/public/projects/nutri-lais-leal.png`.
  - Total atualizado do catálogo: **30 projetos** (`--all: 30`, `--web: 30`, `--fullstack: 5`, `--mobile: 4`).
- **Validação**:
  - `npx tsc --noEmit` e `npm.cmd run build` concluídos sem erros em 5.09s.

## [2026-12-07] — Efeito Verde Trama, Stack Unificado e Reordenação de Serviços
- Criado `TramaParticlesCanvas.tsx` com partículas verdes interativas ao mouse e morfogênese por scroll.
- Consolidado Stack em bloco único com faixas contínuas.
- Movido `ServicesSection` para depois de `PortfolioSection` e atualizada a `Sidebar`.
