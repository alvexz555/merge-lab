(() => {
 const $=id=>document.getElementById(id),CFG=window.MERGE_LAB_CONFIG,boardEl=$('gameBoard'),toastEl=$('toast');let toastTimer,selected=null;
 function pieceMarkup(level){return '<span class="piece-shape shape-'+CFG.pieces[level-1].shape+'" aria-hidden="true"></span>'}
 function toast(message){toastEl.textContent=message;toastEl.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toastEl.classList.remove('visible'),1800)}
 function renderEvolution(){$('evolutionList').innerHTML=CFG.pieces.map(p=>'<div class="evolution-item"><div class="evo-icon">'+pieceMarkup(p.level)+'</div><div class="evo-copy"><strong>'+p.name+'</strong><small>'+p.hint+'</small></div><span class="evo-count">LV.'+String(p.level).padStart(2,'0')+'</span></div>').join('')}
 function onCell(i,s){
  if(!s.emergencyMode){const before=window.MergeLabGame.getState();if(!window.MergeLabGame.place(i))return;const after=window.MergeLabGame.getState();if(after.combo>1)toast('COMBO ×'+after.combo+'  +'+(after.score-before.score)+' PONTOS');else if(after.maxLevel>before.maxLevel)toast('NOVA FORMA DESCOBERTA');return}
  if(selected===null){selected=i;render(window.MergeLabGame.getState());return}
  if(selected===i){selected=null;render(window.MergeLabGame.getState());return}
  const first=selected;selected=null;
  const before=window.MergeLabGame.getState();
  if(!window.MergeLabGame.swap(first,i)){toast('TROCA INVÁLIDA · PRECISA GERAR UMA FUSÃO');render(window.MergeLabGame.getState());return}
  const after=window.MergeLabGame.getState();
  toast('TROCA REALIZADA · '+after.movesLeft+' MOVIMENTOS RESTANTES');
 }
 function renderBoard(s){
  if(!s.emergencyMode)selected=null;
  boardEl.innerHTML=s.board.map((level,i)=>{
   const cls='cell '+(level?'filled':'empty')+(selected===i?' selected':'');
   const content=level?pieceMarkup(level)+'<span class="piece-level">'+level+'</span>':'';
   const label=level?CFG.pieces[level-1].name:'Peça '+(i+1);
   return '<button class="'+cls+'" type="button" role="gridcell" data-cell="'+i+'" aria-label="'+label+(s.emergencyMode?', selecionar para troca':'')+'" '+(s.over?'disabled':'')+'>'+content+'</button>';
  }).join('');
  boardEl.querySelectorAll('[data-cell]').forEach(b=>b.addEventListener('click',()=>onCell(Number(b.dataset.cell),s)));
 }
 function render(s){
  renderBoard(s);$('score').textContent=s.score.toLocaleString('pt-BR');$('bestScore').textContent=Math.max(s.bestScore,s.score).toLocaleString('pt-BR');$('mergeCount').textContent=s.merges;$('maxLevel').textContent=String(s.maxLevel).padStart(2,'0');
  $('movesLeft').textContent=s.movesLeft;$('emergencyStat').hidden=!s.emergencyMode;$('emergencyStat').classList.toggle('active',s.emergencyMode);$('statsRow').classList.toggle('emergency-mode',s.emergencyMode);
  $('comboLabel').textContent=s.combo>1?'COMBO ×'+s.combo:s.merges?'SEQUÊNCIA EM CONSTRUÇÃO':'COMECE UMA FUSÃO';
  $('currentPiece').innerHTML=pieceMarkup(s.current);$('currentPieceName').textContent=CFG.pieces[s.current-1].name;$('nextPiece').innerHTML=pieceMarkup(s.next);$('nextPieceName').textContent=CFG.pieces[s.next-1].name;
  $('runState').textContent=s.over?'FINALIZADA':s.emergencyMode?'MODO EMERGÊNCIA':s.runStarted?'EM ANDAMENTO':'PRONTA';$('runState').style.color=s.over?'#ef555b':s.emergencyMode?'#ffb45f':'#8ee3b0';
  $('objectiveProgress').style.width=Math.min(100,s.merges/4*100)+'%';$('objectiveText').textContent=Math.min(s.merges,4)+' / 4 fusões';$('boardOverlay').hidden=!s.over;$('saveStatus').textContent='PROGRESSO LOCAL · SALVO';
  $('labMessage').textContent=s.over?'O laboratório encerrou este experimento.':s.emergencyMode?'Campo lotado. Selecione duas peças vizinhas para tentar uma fusão.':s.maxLevel>=4?'O Orbe está ativo. O laboratório reconhece sua evolução.':s.combo>=2?'Uma cadeia bem planejada pode mudar todo o tabuleiro.':'Toda grande evolução começa com uma pequena peça.';
  const tip=document.querySelector('.dock-tip span:last-child');if(tip)tip.textContent=s.over?'Experimento encerrado. Reinicie para jogar novamente.':s.emergencyMode?'Selecione duas peças adjacentes. Trocas válidas consomem 1 dos 20 movimentos.':'Toque em uma célula vazia para posicionar a peça.';
 }
 function restart(){selected=null;window.MergeLabGame.startNew();toast('NOVO EXPERIMENTO INICIADO')}
 window.MergeLabGame.subscribe(render);renderEvolution();$('bestScore').textContent=window.MergeLabStorage.get().bestScore.toLocaleString('pt-BR');
 ['restartButton','newGameButton','restartOverlay'].forEach(id=>$(id).addEventListener('click',restart));
 const dialog=$('helpDialog');$('helpButton').addEventListener('click',()=>dialog.showModal());$('closeHelp').addEventListener('click',()=>dialog.close());$('startFromHelp').addEventListener('click',()=>dialog.close());
 function syncSound(){const on=window.MergeLabAudio.isEnabled();$('soundToggle').setAttribute('aria-pressed',String(on));$('soundToggle').textContent=on?'♫':'♪'}
 syncSound();$('soundToggle').addEventListener('click',()=>{window.MergeLabAudio.setEnabled(!window.MergeLabAudio.isEnabled());syncSound();toast(window.MergeLabAudio.isEnabled()?'SOM ATIVADO':'SOM DESATIVADO')});
})();