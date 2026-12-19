# MERGE LAB

Protótipo jogável de puzzle Merge do universo A.RISE. Experimento de gameplay, ainda não versão final de publicação.

## Executar

Não há build, dependências ou backend. Abra index.html em um navegador moderno. Para servir localmente, execute python3 -m http.server 8000 na pasta e acesse http://localhost:8000.

## Estrutura

- index.html: estrutura semântica e interface.
- css/styles.css: identidade visual e responsividade.
- js/config.js: configuração e catálogo de peças.
- js/game.js: regras, tabuleiro, fusões, pontuação e fim de partida.
- js/ui.js: renderização e eventos da interface.
- js/storage.js: recorde e preferências locais.
- js/audio.js: efeitos sintetizados via Web Audio.
- docs/MVP-PLAN.md: escopo, decisões, riscos e próximos testes.

## Regras do protótipo 0.1.0

- Tabuleiro 5 × 5.
- Toque em uma célula vazia para posicionar a peça atual.
- Duas ou mais peças conectadas ortogonalmente do mesmo nível se fundem.
- A fusão cria a peça seguinte na célula tocada e pode iniciar uma cadeia.
- A pontuação cresce com o nível e com fusões em cadeia.
- A partida termina quando o tabuleiro está cheio e não há fusões possíveis.
- Recorde e preferência de som ficam no armazenamento local do navegador.

## Fora do MVP

Anúncios recompensados reais, SDK Playgama, desafio diário, coleção persistente, reações do Warko, cross-promoção e analytics de produção. Não existe anúncio simulado nesta versão.

## Testes importantes

Validar em desktop e celular: toque rápido, fusões de grupos, cadeias, peça de nível máximo, tabuleiro cheio com e sem fusão possível, reinício, persistência do recorde e áudio bloqueado pelo navegador.
