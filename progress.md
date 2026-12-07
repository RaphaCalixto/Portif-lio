# Progress Log

## [2026-12-07]
- **Efeito Verde Interativo (inspirado em Trama — Rede Viva de Dados)**:
  - Criado componente `vertical-glow-portfolio-main/src/components/TramaParticlesCanvas.tsx` com motor de partículas 3D em HTML5 Canvas 2D + sprites bioluminescentes pré-renderizados em offscreen canvas (esmeralda, verde-limão `#b8f947` e núcleo quente com additive blending).
  - Morfogênese contínua sincronizada com o scroll através das 5 seções do portfólio (`home`, `about`, `portfolio`, `services`, `contact`).
  - Interação direta com o ponteiro do mouse (`pointermove`): parallax 3D da cena + física elástica (repulsão/ondulação suave das partículas sob o cursor), intensificação de brilho verde e filamentos luminosos dinâmicos ligando partículas ativadas pelo mouse.
  - Fundos das seções ajustados para `bg-transparent` sobre o canvas global fixo (`#050706`), mantendo `backdrop-blur-md` nos cards para legibilidade ideal.
- **Stack & Ecossistema de Ferramentas Unificado e Animado**:
  - Refatorado `AboutSection.tsx` para consolidar as 3 categorias (`Front-end Engineering`, `Back-end & Databases`, `DevOps, Security & Tools`) dentro de um único bloco console (`~/stack/ecosystem.lock`, `[35 pacotes]`).
  - Eliminadas as quebras em 2 e 3 linhas: cada categoria agora ocupa exatamente 1 linha horizontal contínua com animação marquee infinita acelerada por GPU (`translate3d`), alternando direções (esquerda / direita / esquerda), fade suave nas bordas e pausa automática no hover.
- **Reordenação de Seções**:
  - Movido `ServicesSection` ("Serviços & Soluções Técnicas") para baixo, logo após `PortfolioSection` ("Projetos Selecionados") em `Index.tsx`.
  - Atualizados `Sidebar.tsx` e o scroll-spy em `Index.tsx` para a nova ordem: `Início` → `Sobre` → `Projetos` → `Serviços` → `Contato`.
- **Validação**:
  - `npx tsc --noEmit` e `npm.cmd run build` concluídos com sucesso (exit code 0, build em 6.68s).

## [2026-11-29]
- Adicionado projeto **DENGUINHO | Bala baiana e doces artesanais** em `--web` e ajustada **Dra. Laís Leal** para `--web`.
