# MERGE LAB — Plano do MVP 0.1.0

## Visão
Puzzle Merge de sessões curtas, identidade preto/vermelho/branco e peças que evoluem dentro do universo ON RED. Primeiro validar se posicionar peças e planejar fusões é divertido. A referência informada de qualificação Playgama para Merge é 9 minutos; isso será métrica posterior, não motivo para inflar artificialmente a partida.

## Escada de peças
1. Quadrado azul: peça inicial.
2. Hexágono branco: primeira evolução.
3. Serra vermelha: energia/perigo.
4. Orbe: núcleo de energia.
5. Boss: marco máximo do protótipo.

Duas ou mais peças conectadas ortogonalmente do mesmo nível viram uma peça do nível seguinte na célula onde o jogador colocou a peça. Diagonais não contam. A peça recém-criada pode iniciar uma nova fusão em cadeia.

## Loop principal
1. Observar peça atual e próxima peça.
2. Escolher uma célula vazia.
3. Posicionar a peça.
4. Fundir grupos conectados iguais.
5. Pontuar e continuar a cadeia, se possível.
6. Administrar espaço e preparar o próximo movimento.
7. Encerrar quando não houver espaço nem fusão possível.

## MVP incluído
- Tabuleiro 5 × 5 e cinco níveis de peças.
- Prévia da peça atual e da próxima.
- Fusões ortogonais e cadeias.
- Pontuação, número de fusões e maior nível da sessão.
- Recorde local.
- Efeitos sonoros sintetizados com controle.
- Tutorial, reinício e layout responsivo.
- Mensagem de fim de partida.

## Fora do MVP
Anúncio recompensado real, SDK Playgama, desafio diário, coleção/álbum de peças, reações do Warko, cross-promoção com ON RED, missões longas, login, nuvem, ranking online e compras.

## Monetização e integridade
O anúncio recompensado só deve ser implementado quando o SDK oficial estiver disponível e o fluxo de recompensa puder ser confirmado pelo callback de conclusão. Uma recompensa possível para teste futuro é continuação opcional após derrota, com limite claro. Nunca conceder recompensa apenas porque o jogador clicou no botão. Não usar contas novas, convites automáticos ou tráfego artificial. Medir sessões reais e validar diversão antes de otimizar duração.

## Etapas
1. Protótipo jogável: HTML, CSS, JavaScript separados; loop de posicionamento e fusão; pontuação, combo, recorde e tutorial; teste inicial no celular.
2. Ajuste de gameplay: distribuição de peças, ritmo de progressão, espaço, duração natural e dificuldade com dados reais.
3. Polimento: feedback visual/sonoro, acessibilidade, telas pequenas e aparelhos modestos.
4. Playgama: SDK oficial, preview, callback real de anúncios, eventos e salvamento. Publicação somente após aprovação explícita do responsável.

## Riscos e mitigação
- Partidas curtas demais: ajustar spawn e espaço após testes, sem espera artificial.
- Cadeias confusas: feedback claro e regras ortogonais consistentes.
- Toques acidentais: alvos grandes e teste em aparelho real.
- Recorde não persistir: localStorage com tratamento de falha; nuvem depois.
- Áudio bloqueado: Web Audio após interação e opção de desligar.
- SDK indisponível: jogo continua funcional sem SDK; não simular anúncios.
- Desempenho: sem bibliotecas ou imagens pesadas.

## Critérios de aceite
- Peça pode ser posicionada em célula vazia; célula ocupada não aceita.
- Grupo conectado com pelo menos duas peças iguais se funde; diagonais não.
- Cadeias pontuam e atualizam nível máximo.
- Recorde persiste após recarregar no mesmo navegador.
- Reiniciar limpa sessão sem apagar recorde.
- Tabuleiro termina quando cheio e sem fusão possível.
- Interface utilizável em viewport móvel.


## Modo de emergência 0.2.0
- O modo só é habilitado quando todas as 25 células estiverem ocupadas.
- O jogador seleciona duas peças adjacentes na horizontal ou vertical para trocar.
- A troca só é aceita se criar uma fusão em uma das posições envolvidas.
- Trocas inválidas são revertidas e não consomem movimentos.
- Cada troca válida consome um dos 20 movimentos totais da partida.
- Se uma fusão abrir espaços, o jogo volta ao posicionamento normal. Os movimentos restantes ficam guardados para quando o tabuleiro lotar novamente.
- A partida termina quando o tabuleiro está cheio e não há troca válida possível, ou quando os 20 movimentos acabam.

### Critérios de aceite do modo de emergência
- Sem movimentação enquanto existir espaço vazio.
- Sem troca diagonal ou entre células não adjacentes.
- Troca inválida não altera o tabuleiro nem consome movimento.
- Troca válida cria fusão e consome exatamente um movimento.
- Movimentos restantes persistem ao retornar ao modo normal e ao lotar novamente.
- Reiniciar restaura os 20 movimentos.
