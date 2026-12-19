window.MergeLabStorage = (() => {
 const KEY=window.MERGE_LAB_CONFIG.storageKey, empty=()=>({bestScore:0,bestLevel:1,totalMerges:0,gamesPlayed:0,sound:true});
 function read(){try{const v=JSON.parse(localStorage.getItem(KEY)||'null');return v&&typeof v==='object'?{...empty(),...v}:empty()}catch(_){return empty()}}
 let data=read();
 function save(){try{localStorage.setItem(KEY,JSON.stringify(data));return true}catch(_){return false}}
 return {
  get:()=>({...data}),
  updateRun(score,level,merges){data.bestScore=Math.max(data.bestScore,score);data.bestLevel=Math.max(data.bestLevel,level);data.totalMerges+=merges;save()},
  newGame(){data.gamesPlayed+=1;save()},
  setSound(v){data.sound=Boolean(v);save()},
  save
 };
})();