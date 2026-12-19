(() => {
 const $=id=>document.getElementById(id),CFG=window.MERGE_LAB_CONFIG,boardEl=$('gameBoard'),toastEl=$('toast');let toastTimer;
 function pieceMarkup(level){return '<span class="piece-shape shape-'+CFG.pieces[level-1].shape+'" aria-hidden="true"></span>'}
 function toast(message){toastEl.textContent=message;toastEl.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toastEl.classList.remove('visible'),1800)}
 function renderEvolution(){$('evolutionList').innerHTML=CFG.pieces.map(p=>'<div class="evolution-item"><div class="evo-icon">'+pieceMarkup(p.level)+'</div><div class="evo-copy"><strong>'+p.name+'</strong><small>'+p.hint+'</small></div><span class="evo-count">LV.'+String(p.level).padStart(2,'0')+'</span></div>').join('')}
 function renderBoard(s){
  boardEl.innerHTML=s.board.map((level,i)=>level?'<div class="cell filled" role="gridcell" aria-label="'+CFG.pieces[level-1].name+'">'+pieceMarkup(level)+'<span class="piece-level">'+level+'</span></div>':'<button class="cell empty" type="button" role="gridcell" data-cell="'+i+'" aria-label="Célula vazia '+(i+1)+'"></button>').join('');
  boardEl.querySelectorAll('[data-cell]').forEach(b=>b.addEventListener('click',()=>{const before=window.MergeLabGame.getState();if(!window.MergeLabGame.place(Number(b.dataset.cell)))return;const after=window.MergeLabGame.getState();if(after.combo>1)toast('COMBO ×'+after.combo+'  +'+(after.score-before.score)+' PONTOS');else if(after.maxLevel>before.maxLevel)toast('NOVA FORMA DESCOBERTA')}));
 }
 function render(s){
  renderBoard(s);$('score').textContent=s.score.toLocaleString('pt-BR');$('bestScore').textContent=Math.max(s.bestScore,s.score).toLocaleString('pt-BR');$('mergeCount').textContent=s.merges;$('maxLevel').textContent=String(s.maxLevel).padStart(2,'0');$('comboLabel').textContent=s.combo>1?'COMBO ×'+s.combo:s.merges?'SEQUÊNCIA EM CONSTRUÇÃO':'COMECE UMA FUSÃO';
  $('currentPiece').innerHTML=pieceMarkup(s.current);$('currentPieceName').textContent=CFG.pieces[s.current-1].name;$('nextPiece').innerHTML=pieceMarkup(s.next);$('nextPieceName').textContent=CFG.pieces[s.next-1].name;
  $('runState').textContent=s.over?'FINALIZADA':s.runStarted?'EM ANDAMENTO':'PRONTA';$('runState').style.color=s.over?'#ef555b':'#8ee3b0';$('objectiveProgress').style.width=Math.min(100,s.merges/4*100)+'%';$('objectiveText').textContent=Math.min(s.merges,4)+' / 4 fusões';$('boardOverlay').hidden=!s.over;$('saveStatus').textContent='PROGRESSO LOCAL · SALVO';
  $('labMessage').textContent=s.maxLevel>=4?'O Orbe está ativo. O laboratório reconhece sua evolução.':s.combo>=2?'Uma cadeia bem planejada pode mudar todo o tabuleiro.':'Toda grande evolução começa com uma pequena peça.'
 }
 function restart(){window.MergeLabGame.startNew();toast('NOVO EXPERIMENTO INICIADO')}
 window.MergeLabGame.subscribe(render);renderEvolution();$('bestScore').textContent=window.MergeLabStorage.get().bestScore.toLocaleString('pt-BR');
 ['restartButton','newGameButton','restartOverlay'].forEach(id=>$(id).addEventListener('click',restart));
 const dialog=$('helpDialog');$('helpButton').addEventListener('click',()=>dialog.showModal());$('closeHelp').addEventListener('click',()=>dialog.close());$('startFromHelp').addEventListener('click',()=>dialog.close());
 function syncSound(){const on=window.MergeLabAudio.isEnabled();$('soundToggle').setAttribute('aria-pressed',String(on));$('soundToggle').textContent=on?'♫':'♪'}
 syncSound();$('soundToggle').addEventListener('click',()=>{window.MergeLabAudio.setEnabled(!window.MergeLabAudio.isEnabled());syncSound();toast(window.MergeLabAudio.isEnabled()?'SOM ATIVADO':'SOM DESATIVADO')});
})();