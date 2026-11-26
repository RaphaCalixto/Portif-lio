# Task Plan - Adicionar Novos Projetos (ARS NOVA e Dra. Helena Prado)

## Objetivo
Integrar os 2 novos projetos ao portfólio no componente `PortfolioSection.tsx` preservando a identidade visual Developer Console (Obsidian, tags monospace, zero gradientes "AI slop", animações Framer Motion) e mantendo todos os 24 projetos anteriores, elevando o catálogo para 26 projetos no total.

## Fases do Projeto

### Phase 1: Copiar Imagens dos Novos Projetos
- [x] Copiar imagem 1 (`media_1795714280169_fc39afab.jpg`) -> `vertical-glow-portfolio-main/public/projects/ars-nova.jpg`.
- [x] Copiar imagem 2 (`media_1795714354709_c33ef118.jpg`) -> `vertical-glow-portfolio-main/public/projects/helena-prado.jpg`.
**Status:** complete

### Phase 2: Atualização do PortfolioSection.tsx
- [x] Inserir os projetos `ARS NOVA` e `Dra. Helena Prado` no início da lista com títulos, descrições detalhadas, categorias, tecnologias e URLs correspondentes.
- [x] Reindexar os IDs de 1 a 26.
**Status:** complete

### Phase 3: Verificação de Build e Deploy Git
- [x] Executar `npm.cmd run build` em `vertical-glow-portfolio-main`.
- [ ] Realizar git commit com autor `RaphaCalixto <NaoDrezzy@outlook.com>` e push para `origin master`.
**Status:** in_progress
