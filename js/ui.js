(() => {
 const $=id=>document.getElementById(id),CFG=window.MERGE_LAB_CONFIG,boardEl=$('gameBoard'),toastEl=$('toast');let toastTimer,previousBoard=null,previousMax=1;
 function pieceMarkup(level){return '<span class="piece-shape shape-'+CFG.pieces[level-1].shape+'" aria-hidden="true"></span>'}
 function toast(message){toastEl.textContent=message;toastEl.classList.remove('visible');void toastEl.offsetWidth;toastEl.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toastEl.classList.remove('visible'),1900)}
 function renderEvolution(s){
  $('evolutionList').innerHTML=CFG.pieces.map(p=>{
   const discovered=s.maxLevel>=p.level,active=s.maxLevel===p.level;
   return '<div class="evolution-item '+(discovered?'is-discovered':'is-locked')+(active?' is-current':'')+'" data-level="'+p.level+'" aria-label="'+p.name+(discovered?', descoberta':', ainda não descoberta')+'"><div class="evo-icon">'+(discovered?pieceMarkup(p.level):'<span class="evo-lock">?</span>')+'</div><div class="evo-copy"><strong>'+(discovered?p.name:'FORMA DESCONHECIDA')+'</strong><small>'+(discovered?p.hint:'Continue fundindo para revelar')+'</small></div><span class="evo-count">'+(discovered?'LV.'+String(p.level).padStart(2,'0'):'LOCK')+'</span></div>'
  }).join('');
  const current=$('evolutionList').querySelector('.is-current');if(current)current.setAttribute('aria-current','step');
 }
 function renderBoard(s){
  const old=previousBoard||s.board.map(()=>0);
  boardEl.innerHTML=s.board.map((level,i)=>{
   const changed=old[i]!==level;
   const animation=changed?(old[i]===0&&level>0?' piece-enter':old[i]>0&&level===0?' cell-clear':level>old[i]?' piece-evolve':''):'';
   return level?'<div class="cell filled'+animation+'" role="gridcell" aria-label="'+CFG.pieces[level-1].name+'"><span class="piece-aura"></span>'+pieceMarkup(level)+'<span class="piece-level">'+String(level).padStart(2,'0')+'</span></div>':'<button class="cell empty'+animation+'" type="button" role="gridcell" data-cell="'+i+'" aria-label="Célula vazia '+(i+1)+'"></button>'
  }).join('');
  boardEl.querySelectorAll('[data-cell]').forEach(b=>b.addEventListener('click',()=>{
   const before=window.MergeLabGame.getState();if(!window.MergeLabGame.place(Number(b.dataset.cell)))return;
   const after=window.MergeLabGame.getState();
   if(after.maxLevel>before.maxLevel)toast('NOVA EVOLUÇÃO · '+CFG.pieces[after.maxLevel-1].name);
   else if(after.combo>1)toast('REAÇÃO EM CADEIA ×'+after.combo+'  ·  +'+(after.score-before.score)+' PONTOS');
   else toast('PEÇA POSICIONADA');
  }));
 }
 function render(s){
  renderBoard(s);renderEvolution(s);
  $('score').textContent=s.score.toLocaleString('pt-BR');$('bestScore').textContent=Math.max(s.bestScore,s.score).toLocaleString('pt-BR');$('mergeCount').textContent=s.merges;$('maxLevel').textContent=String(s.maxLevel).padStart(2,'0');
  $('comboLabel').textContent=s.combo>1?'COMBO ×'+s.combo:s.merges?'EVOLUÇÃO EM PROGRESSO':'COMECE UMA FUSÃO';
  $('currentPiece').innerHTML=pieceMarkup(s.current);$('currentPieceName').textContent=CFG.pieces[s.current-1].name;$('nextPiece').innerHTML=pieceMarkup(s.next);$('nextPieceName').textContent=CFG.pieces[s.next-1].name;
  $('runState').textContent=s.over?'FINALIZADA':s.runStarted?'EM ANDAMENTO':'PRONTA';$('runState').style.color=s.over?'#ef555b':'#8ee3b0';
  $('objectiveProgress').style.width=Math.min(100,s.merges/4*100)+'%';$('objectiveText').textContent=Math.min(s.merges,4)+' / 4 fusões';$('boardOverlay').hidden=!s.over;
  $('saveStatus').textContent='RECORDE LOCAL · SALVO';
  $('labMessage').textContent=s.maxLevel>=5?'O Boss foi descoberto. O experimento atingiu seu ápice.':s.maxLevel>=4?'O Orbe foi revelado. A próxima forma ainda é desconhecida.':s.combo>=2?'Reação em cadeia detectada. A evolução acelera.':'Toda grande evolução começa com uma pequena peça.';
  if(s.maxLevel>previousMax&&previousBoard!==null)toast('FORMA DESBLOQUEADA · '+CFG.pieces[s.maxLevel-1].name);
  previousMax=s.maxLevel;previousBoard=s.board.slice();
 }
 function restart(){window.MergeLabGame.startNew();toast('NOVO EXPERIMENTO INICIADO')}
 window.MergeLabGame.subscribe(render);$('bestScore').textContent=window.MergeLabStorage.get().bestScore.toLocaleString('pt-BR');
 ['restartButton','newGameButton','restartOverlay'].forEach(id=>$(id).addEventListener('click',restart));
 const dialog=$('helpDialog');$('helpButton').addEventListener('click',()=>dialog.showModal());$('closeHelp').addEventListener('click',()=>dialog.close());$('startFromHelp').addEventListener('click',()=>dialog.close());
 function syncSound(){const on=window.MergeLabAudio.isEnabled();$('soundToggle').setAttribute('aria-pressed',String(on));$('soundToggle').textContent=on?'♫':'♪';$('soundToggle').setAttribute('aria-label',on?'Desativar som':'Ativar som')}
 syncSound();$('soundToggle').addEventListener('click',()=>{window.MergeLabAudio.setEnabled(!window.MergeLabAudio.isEnabled());syncSound();toast(window.MergeLabAudio.isEnabled()?'SOM ATIVADO':'SOM DESATIVADO')});
})();