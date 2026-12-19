window.MergeLabGame = (() => {
 const CFG=window.MERGE_LAB_CONFIG,SIZE=CFG.boardSize;let board=[],current=1,next=1,score=0,merges=0,combo=0,maxLevel=1,over=false,listeners=[],runStarted=false;
 function randomPiece(){const p=CFG.initialSpawnLevels;return p[Math.floor(Math.random()*p.length)]}
 function makeBoard(){return Array.from({length:SIZE*SIZE},()=>0)}
 function neighbors(i){const r=Math.floor(i/SIZE),c=i%SIZE,a=[];if(r>0)a.push(i-SIZE);if(r<SIZE-1)a.push(i+SIZE);if(c>0)a.push(i-1);if(c<SIZE-1)a.push(i+1);return a}
 function connected(start,level){const found=new Set([start]),queue=[start];while(queue.length){const cell=queue.shift();neighbors(cell).forEach(n=>{if(!found.has(n)&&board[n]===level){found.add(n);queue.push(n)}})}return [...found]}
 function canMergeAnywhere(){for(let i=0;i<board.length;i++){if(board[i]&&board[i]<CFG.maxLevel&&neighbors(i).some(n=>board[n]===board[i]))return true}return false}
 function isOver(){return board.every(Boolean)&&!canMergeAnywhere()}
 function emit(){listeners.forEach(fn=>fn(getState()))}
 function getState(){return{board:board.slice(),current,next,score,merges,combo,maxLevel,over,runStarted,bestScore:window.MergeLabStorage.get().bestScore}}
 function init(){board=makeBoard();current=randomPiece();next=randomPiece();score=0;merges=0;combo=0;maxLevel=1;over=false;runStarted=false;emit()}
 function startNew(){init();window.MergeLabStorage.newGame();emit()}
 function place(cell){
  if(over||!Number.isInteger(cell)||cell<0||cell>=board.length||board[cell]!==0)return false;
  runStarted=true;board[cell]=current;window.MergeLabAudio.place();let chain=0,active=cell;
  while(board[active]&&board[active]<CFG.maxLevel){const level=board[active],group=connected(active,level);if(group.length<2)break;group.forEach(i=>board[i]=0);board[active]=level+1;chain++;merges++;score+=Math.round(level*100*(1+Math.max(0,chain-1)*.5));maxLevel=Math.max(maxLevel,level+1);window.MergeLabAudio.merge(level+1);if(level+1===CFG.maxLevel)window.MergeLabAudio.boss();if(chain>1)window.MergeLabAudio.combo()}
  combo=chain;current=next;next=randomPiece();window.MergeLabStorage.updateRun(score,maxLevel,chain);over=isOver();emit();return true;
 }
 function subscribe(fn){listeners.push(fn);fn(getState());return()=>{listeners=listeners.filter(x=>x!==fn)}}
 init();return{subscribe,place,startNew,getState};
})();