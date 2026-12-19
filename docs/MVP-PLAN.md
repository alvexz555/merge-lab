# MERGE LAB 0.2.0 — Plano de gameplay

## Loop principal
1. Posicionar a peça atual em uma célula vazia.
2. Fundir grupos ortogonais conectados de duas ou mais peças do mesmo nível.
3. Repetir cadeias, pontuar e administrar o espaço.
4. Quando todas as 25 células estiverem ocupadas, entra o modo de emergência.
5. No modo de emergência, o jogador pode fazer até 20 trocas adjacentes válidas durante a partida.

## Modo de emergência
- Só é habilitado com o tabuleiro completamente cheio.
- O jogador seleciona duas peças vizinhas na horizontal ou vertical para trocar.
- A troca só é aceita se criar uma fusão em uma das posições envolvidas.
- Trocas inválidas são revertidas e não consomem movimentos.
- Cada troca válida consome um dos 20 movimentos totais da partida.
- Se uma fusão abrir espaços, o jogo volta ao posicionamento normal. Os movimentos restantes ficam guardados para quando o tabuleiro lotar novamente.
- A partida termina quando o tabuleiro está cheio e não há troca válida possível, ou quando os 20 movimentos acabam.

## Critérios de aceite
- Sem movimentação enquanto existir espaço vazio.
- Sem troca diagonal ou entre células não adjacentes.
- Troca inválida não altera o tabuleiro nem consome movimento.
- Troca válida cria fusão e consome exatamente um movimento.
- Movimentos restantes persistem ao retornar ao modo normal e ao lotar novamente.
- Mouse, toque e navegação por botão funcionam.
- Reiniciar restaura os 20 movimentos.
