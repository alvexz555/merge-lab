# MERGE LAB

Protótipo jogável de puzzle Merge do universo A.RISE. Versão 0.2.0: evolução como identidade central, com foco em acabamento visual, animações e feedback.

## Executar

Não há build, dependências ou backend. Abra `index.html` em um navegador moderno. Para servir localmente, execute `python3 -m http.server 8000` na pasta e acesse `http://localhost:8000`.

## Estrutura

- `index.html`: estrutura semântica e interface.
- `css/styles.css`: identidade visual, animações e responsividade.
- `js/config.js`: configuração e catálogo de peças.
- `js/game.js`: regras, tabuleiro, fusões, pontuação e fim de partida.
- `js/ui.js`: renderização, feedback visual e eventos da interface.
- `js/storage.js`: recorde e preferências locais.
- `js/audio.js`: efeitos sintetizados via Web Audio.
- `docs/MVP-PLAN.md`: escopo e decisões do MVP.
- `docs/UPDATE-0.2.0.md`: plano e registro desta atualização.

## Regras

- Tabuleiro 5 × 5.
- Toque em uma célula vazia para posicionar a peça atual.
- Duas ou mais peças conectadas ortogonalmente do mesmo nível se fundem.
- A fusão cria a peça seguinte na célula onde o jogador colocou a peça e pode iniciar uma cadeia.
- A pontuação cresce com o nível e com fusões em cadeia.
- A partida termina quando o tabuleiro está cheio e não há fusões possíveis.
- Recorde e preferência de som ficam no armazenamento local do navegador.

## Atualização 0.2.0

- Refinamento visual da interface, tabuleiro, painéis e peças.
- Animações de entrada, fusão/evolução e remoção de peças.
- Árvore de evolução com níveis ainda não descobertos bloqueados visualmente.
- Feedback mais claro para evolução e reação em cadeia.
- Efeitos sonoros com notas em sequência por nível.
- Ajustes de semântica, rótulos e acessibilidade.
- Nenhuma mudança nas regras centrais do jogo, no balanceamento ou na integração de anúncios.

## Fora do escopo

Anúncios recompensados reais, SDK Playgama, desafios diários, coleção persistente, reações do Warko, cross-promoção e analytics de produção. Não existe anúncio simulado nesta versão.

## Testes necessários

Validar em desktop e celular: toque rápido, fusões de grupos, cadeias, descoberta de níveis, tabuleiro cheio com e sem fusão possível, reinício, persistência do recorde, áudio e preferência de movimento reduzido.
