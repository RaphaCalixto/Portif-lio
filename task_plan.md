# Task Plan - Adicionar Projetos Trama e Arbo

## Objetivo
Adicionar os projetos "Trama — Rede Viva de Dados" e "Arbo · Vila Nova Conceição" ao portfólio no componente `PortfolioSection.tsx`, elevando o catálogo total para 28 projetos.

## Fases do Projeto

### Phase 1: Download e Salvamento de Imagens
- [x] Baixar `trama.png` de `https://raw.githubusercontent.com/RaphaCalixto/Rede/main/docs/preview-hero.png` para `vertical-glow-portfolio-main/public/projects/trama.png`.
- [x] Baixar `arbo.png` de `https://raw.githubusercontent.com/RaphaCalixto/apartamento/main/docs/screenshots/hero-facade.png` para `vertical-glow-portfolio-main/public/projects/arbo.png`.
**Status:** complete

### Phase 2: Atualização do PortfolioSection.tsx
- [x] Inserir "Trama" e "Arbo" no início da lista de projetos com metadados completos (título, descrição, tecnologias, categorias, liveUrl, githubUrl).
- [x] Reindexar os IDs de 1 a 28 mantendo todos os projetos anteriores intactos.
**Status:** complete

### Phase 3: Verificação de Build e Deploy Git
- [x] Executar `npm.cmd run build` em `vertical-glow-portfolio-main`.
- [ ] Realizar git commit com autor `RaphaCalixto <NaoDrezzy@outlook.com>` e push para `origin master`.
**Status:** in_progress
