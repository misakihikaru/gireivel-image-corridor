window.GireivelRooms = Object.freeze([
  { id: 'image-corridor', number: '01', title: 'IMAGE CORRIDOR', jp: 'Observation Corridor', href: './image-corridor/' },
  { id: 'resonance-hall', number: '02', title: 'ECHO RELIQUARY', jp: 'Residual Archive', href: './sound/' },
  { id: 'gireivel-gallery', number: '03', title: 'CONCEPT INCARNATE', jp: 'Embodied Archive', href: './gallery/' },
  { id: 'observation-chamber', number: '04', title: 'OBSERVATION CHAMBER', jp: 'Reciprocal Observation', href: './observation-chamber/' },
  { id: 'heresy-collection', number: '05', title: 'HERESY COLLECTION', jp: 'The First Verdict', href: './heresy-collection/' },
  { id: 'traces', number: '06', title: 'TRACES', jp: 'A Continuing Record', href: './records/' }
]);

// Inner rooms share a single registry, including titles for direct links.
window.InnerRooms = [
 ['chronoa','THE PERFECT WORLD','完全幸福世界','chronoa-18'],
 ['vel','PRIVATE COLLECTION','私的蒐集室','vel-03'],
 ['rezel','CHAPEL OF CHAINS','自ら鎖を選ぶ者の礼拝堂','rezel-08'],
 ['lacrevex','DISSECTION TABLE','論理解剖室','lacrevex-03'],
 ['dispute','THE DISPUTE','不一致の記録'],
 ['cinema','THE SCREENING ROOM','上映室'],
 ['echo','AFTER SOUND','音の標本と無音室'],
 ['memory','THE REGISTER','訪問の痕跡']
];
window.Manor = (()=>{
 const key='gireivel.manor.footprints.v1';
 const read=(k=key)=>{try{const v=JSON.parse(localStorage.getItem(k));return v && typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}};
 let state=read(), volatile=false;
 function save(patch){
   state={...(volatile?state:read()),...patch};
   try{localStorage.setItem(key,JSON.stringify(state));volatile=false}catch{volatile=true}
   return !volatile;
 }
 const inc=(field,id)=>{
   const group={...(volatile?state:read())[field]};
   group[id]=(Number(group[id])||0)+1;
   save({[field]:group});return group[id];
 };
 const tr=(ja,en)=>window.GireivelI18n?.language==='en'?en:ja;
 const dual=(ja,en)=>`<span data-i18n-ignore class="bilingual"><span lang="ja">${ja}</span><span lang="en">${en}</span></span>`;
 const link=(id,base='../')=>base+'inner/'+id+'.html';
 const art=id=>window.ManorArt?.find(w=>w.id===id);
 function selection(){return Array.isArray(state.wall)?[...new Set(state.wall.filter(id=>art(id)))].slice(0,3):[]}
 function change(id,remove){
   let wall=selection();
   if(remove && wall.includes(remove)) wall.splice(wall.indexOf(remove),1,...(id&&art(id)&&!wall.includes(id)?[id]:[]));
   else if(id&&art(id)&&!wall.includes(id)&&wall.length<3) wall.push(id);
   else return false;
   const ghosts=[...(Array.isArray(state.ghosts)?state.ghosts:[]),...(remove?[remove]:[])].slice(-9);
   save({wall,ghosts}); return true;
 }
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null){state=read();window.dispatchEvent(new Event('manor:sync'))}});
 window.addEventListener('pageshow',e=>{if(e.persisted&&!volatile){state=read();window.dispatchEvent(new Event('manor:sync'))}});
 return {read,save,inc,tr,dual,link,art,selection,change,get state(){return state},get volatile(){return volatile}};
})();
