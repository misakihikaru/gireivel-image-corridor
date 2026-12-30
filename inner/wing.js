(()=>{
'use strict';
const M=window.Manor,D=M.dual,L=M.tr;
const id=document.body.dataset.inner;
const main=document.querySelector('main');
const [_,title,jp,portrait]=InnerRooms.find(r=>r[0]===id);
const $=s=>document.querySelector(s);
const keyIcon='<svg viewBox="0 0 50 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M19 12H48M44 12V21H39V16H35V20H31V12M25 9V15M21 9V15"/><circle cx="11" cy="12" r="8"/><path d="M7 12L11 8L15 12L11 16Z"/></svg>';
const btn=(action,ja,en)=>`<button type="button" data-action="${action}">${D(ja,en)}</button>`;
const jump=(file,ja,en)=>`<a class="route" href="${file}">${D(ja,en)}　↗</a>`;
const quote=(ja,en,by=id)=>`<blockquote>${D(ja,en)}<cite>${by} Gireivel</cite></blockquote>`;
const details=(n,ja,en,a,b)=>`<details><summary><i>${n}</i>${D(ja,en)}</summary><p>${D(a,b)}</p></details>`;
const content=(number,lead,body,foot='')=>{
 main.innerHTML=`<header class="front"><div><p class="folio">GIREIVEL　 /　 ${number}</p><h1>${title}</h1><p class="subtitle">${D(jp,portrait?id.toUpperCase()+' GIREIVEL':'GIREIVEL MANOR')}</p>${lead}</div></header><section class="pages">${body}</section>
 <footer>${foot}${portrait?jump('../gallery/?face='+id+'#archive','肖像と作品','View the collection')+jump('../sound/'+(id==='vel'?'vells':id)+'.html','この声の音室','Sound chamber'):''}${jump('../','館へ戻る','Leave the wing')}</footer>`;
};
const actions={};
document.addEventListener('click',e=>{const control=e.target.closest('[data-action]');if(control)actions[control.dataset.action]?.(control)});
function city(){
 const arch=Array.from({length:14},(_,i)=>`<use href="#colonnade" x="${i*85-5}" y="175"/>`).join('');
 content('I　／　CHRONOA',quote('ここで俺が幸福に育ったとお話しすると、皆さん、実に困った顔をなさる。','When I tell people how happy my childhood was, the looks on their faces are exquisite.'),
 `<div class="civic"><svg viewBox="0 0 1180 370" aria-hidden="true"><defs><g id="colonnade"><path d="M0 152V18H85V152H78V67A35 35 0 0 0 7 67V152Z M0 12H85V16H0Z M1 146H12V153H1Z M73 146H85V153H73Z"/><path fill="none" d="M2 70A40 40 0 0 1 82 70M0 6H85M0 0H85"/></g></defs>
 <g stroke="currentColor" stroke-width="1" fill="none"><circle cx="590" cy="152" r="112"/><circle cx="590" cy="152" r="124"/><path d="M590 0V150M0 328H1180M0 333H1180M0 344H1180M0 364H1180"/>
 <g fill="#e6d8bb">${arch}<path d="M450 180V163L590 100L730 163V180Z M454 156Q590 -40 726 156Z M420 176H760V184H420Z"/><path d="M477 184H505V326H477ZM523 184H551V326H523ZM629 184H657V326H629ZM675 184H703V326H675Z"/></g><path d="M420 170L590 96L760 170ZM445 165L590 105L735 165ZM564 326V232A26 26 0 0 1 616 232V326"/><circle cx="590" cy="143" r="11"/></g></svg>
 <p class="folio">CIVITAS　 /　 000　 ·　 ANTE PORTAM</p><h2>${D('幸福保障局　公開閲覧簿','Office of Guaranteed Happiness')}</h2>
 <p>${D('東門に最初の退出願いが届く、前日の記録。','The day before the first request to leave arrived at the East Gate.')}</p>
 ${details('01','幸福維持憲章','Charter of happiness','第一条　すべての市民の幸福を保障する。<br>附則　市民がその幸福を自力で維持できないとき、街が代わってこれを維持する。','I. Every citizen is guaranteed happiness.<br>Addendum. Where citizens cannot maintain their own happiness, the city shall maintain it on their behalf.')}
 ${details('02','満足度調査','Survey returns','配布一千通。満足九百九十九通。白紙一通。<br>有効回答における満足度、百パーセント。<br>白紙には、小さな家の絵が描いてあった。','1,000 issued. 999 satisfied. One blank.<br>Satisfaction among valid replies, 100%.<br>There was a small drawing of a house on the blank form.')}
 ${details('03','用語審議会議事録','Minutes on language','「不幸」を旧語に指定。古い書物の改訂は見送る。読めない語に出会った児童には、祖父母に尋ねるよう勧める。','“Unhappiness” was retired. Older books will remain in print. Children who encounter unfamiliar words should ask their grandparents.')}
 ${details('04','善意による介入許可','Benevolent intervention','本人の申請を原則とする。本人の意思が明らかでないときは隣人二名が代行できる。意思が明らかかどうかは当該隣人が記す。','The citizen should apply in person. Two neighbours may substitute if intent is unclear. The neighbours certify whether intent is clear.')}
 ${details('05','例外調査報告','Inquiry into exceptions','幸福を望まない者、該当なし。<br>付記　望まないと申し出た者については、望むことができない事情の調査を開始した。','Citizens who do not wish for happiness: none.<br>For those who declined, inquiries are underway into what prevents them from wishing for it.')}
 <section class="sealed"><p class="folio">FILE　 /　 C–00</p>${btn('open','封蝋を割る','Break the seal')}<div id="report" hidden><h3>Chronoa Gireivel</h3>${D('加害歴なし。被害の形跡なし。養育、住居、食事ともに良好。<br>価値判断に関する所見の原因を特定できず。','No harm done or sustained. Upbringing, housing and nutrition satisfactory.<br>No cause could be established for the recorded difference in values.')}${quote('お気に召さないのでしたら、俺の母親から調べ直してはいかがです？','Still dissatisfied? By all means, investigate my mother again.')}</div></section></div>`,
 jump('../heresy-collection/','翌朝、東門へ','The next morning at the gate'));
 actions.open=b=>{b.hidden=true;$('#report').hidden=false;$('#report h3').tabIndex=-1;$('#report h3').focus()};
}
function vel(){
 content('II　／　VEL',quote('三枚で充分でしょう。四枚目を欲しがる貴方まで、俺はここに飾れる。','Three will suffice. When you want a fourth, I can hang you here as well.'),
 `<p class="folio">THE WALL　 /　 III</p><h2>${D('私の壁','My wall')}</h2><div id="wall"></div><div id="ghosts"></div><p class="note">${D('選んだ作品と外した跡は、このブラウザにだけ残ります。','Your choices and removed frames stay in this browser.')}</p>${jump('../gallery/#archive','四十三点から選ぶ','Choose from 43 works')}`);
 const render=()=>{
 const selected=M.selection();
 $('#wall').innerHTML=[0,1,2].map(i=>{const w=M.art(selected[i]);return `<figure>${w?`<a href="../gallery/?work=${w.id}#archive"><img src="${w.src}" alt="${w.title}"></a><figcaption>${w.title}</figcaption>${btn('remove'+i,'壁から外す','Take down')}`:`<a class="vacant" href="../gallery/#archive"><span class="frame-label">${D('作品を選ぶ','Choose a work')}</span>${['I','II','III'][i]}</a>`}</figure>`}).join('');
 const ghosts=M.state.ghosts;
 $('#ghosts').innerHTML=Array.isArray(ghosts)&&ghosts.length?`<p class="folio">PENTIMENTI</p>${ghosts.map(x=>M.art(x)?`<del>${M.art(x).title}</del>`:'').join(' ')}${quote('あれほど長くご覧になったのに。釘は抜かずにおきますよ。','After all that looking. I shall leave the nail in place.')}`:'';
 for(let i=0;i<3;i++) actions['remove'+i]=()=>{M.change(null,selected[i]);render();$('#wall a').focus()};
 };
 render();window.addEventListener('manor:sync',render);
}
function chapel(){
 content('III　／　REZEL',quote('俺が鍵を貴方にお預けしたのはね。貴方が、返しにいらっしゃるからですよ。','I entrusted the key to you for a reason. You would have to come back to return it.'),
 `<p class="folio">VOTUM　 /　 I</p><h2>${D('檻の内の鍵、外の影','The key within, the shadow without')}</h2>
 <div class="cage"><img src="../assets/manor/chapel.webp" alt="Rezel / The key within"><div class="bars"></div></div>
 <div class="lock"><button type="button" data-action="key" aria-pressed="false">${keyIcon}${D('鍵を回す','Turn the key')}</button><p aria-live="polite" id="response">${M.state.key?D('昨夜の鍵は合う。内側から、もう一本の閂が掛かっている。','The key still fits. A second bolt has been drawn from within.'):D('鍵は、こちら側に置かれている。','The key has been left on this side.')}</p></div>
 ${details('I','命令書','The order','「ここで俺を待て」<br>宛名の下に、受領した者の筆跡で時刻が二つ。命じられた時刻と、既に跪いていた時刻。','“Wait for me here.”<br>The recipient wrote down two times. The hour of the order, and the earlier hour at which he had knelt.')}
 ${details('II','返納証','Receipt','鍵　一点。鎖　一条。<br>返納者が署名した欄の名は、所有者。','One key. One chain.<br>The one who returned them signed under “Owner.”')}`,jump('dispute.html','四人の見解を読む','Read the dispute'));
 actions.key=b=>{const open=$('.cage').classList.toggle('unlocked');b.setAttribute('aria-pressed',String(open));M.save({key:true});b.innerHTML=keyIcon+(open?D('扉を閉める','Close the gate'):D('鍵を回す','Turn the key'));
 $('#response').innerHTML=open?D('扉は開いた。彼は膝をついたまま、貴方が立ち去るのを待っている。<br>「俺が何に従うかまで、貴方がお決めになるのですか？」','The gate swings open. Still kneeling, he waits for you to leave.<br>“Are you to decide even what I choose to obey?”'):D('内側で、閂の落ちる音がした。','A bolt drops on the other side.')};
}


const names=['Chronoa','Vel','Rezel','Lacrevex'];
const hearings=[
 [['自ら望んだ支配は、支配と呼べるのか。','Is chosen domination still domination?'],
 ['同意は、命令を出す側と受ける側を入れ替えましたか？','Did consent exchange the positions of the one giving orders and the one obeying?'],
 ['望ませることに成功すれば、命令する手間さえ省けますよ。','If you can make someone want it, you can dispense with the order.'],
 ['俺は毎晩、あの方を選ぶ。昨夜の俺には、今夜の俺を縛る権利などありません。','I choose the same master nightly. Who gave last night’s self authority over tonight’s?'],
 ['決定権、誘導、継続の同意。三つの話に同じ名札を付けて、議論が深まったつもりですか。','Authority, influence, ongoing consent. Have you mistaken three identical labels for a profound debate?']],
 [['保存するには、どこまで変えてよいか。','How much may be changed in the name of preservation?'],
 ['修復された聖人の顔から、俺の好きだった傷だけが消えていました。いい仕事ですね。','Only my favourite scar disappeared from the restored saint. Fine work.'],
 ['額縁を替えたら三倍で売れました。中身は同じだと、買い手が一番熱心に主張していましたよ。','It fetched triple in a new frame. The buyer insisted most loudly that it was the same painting.'],
 ['あの方が消した一行を、消したまま残したい。そこだけ紙が薄くなっているでしょう。','I would keep the line as it was erased. Feel how thin the paper is there.'],
 ['元どおり、ですって？　いつの時点を元と呼ぶか選んだ奴を、先に連れて来い。','“As it was”? Bring me the bastard who picked the date.']],
 [['悪に理由を与えるのは誰か。','Who gives evil a motive?'],
 ['俺が幸福だったという証言を、どうして皆さん、真っ先に疑うんでしょうね。','Why is my happy childhood always the first testimony you doubt?'],
 ['貴方が俺を好きになったあとで、俺の身の上話を必要となさいました。順序がいい。','First you liked me. Then you needed my tragic past. Such exquisite timing.'],
 ['俺の望みが傷の名で呼ばれたら、治った朝にも、同じことを願いましょう。','Call my desire a wound. On the morning it heals I shall ask for the very same thing.'],
 ['理由はある。俺が愉しい。で、その答えのどこが不便なんです？','I have a reason. I enjoy it. Which part of that answer inconveniences you?']]
];
function dispute(){
 content('V　／　DISSENT',quote('議事録から「全員一致」の欄を削る件で、意見が割れました。','We disagreed over the motion to strike “unanimous” from the minutes.','Vel'),
 hearings.map(([q,...voices],i)=>`<details ${i?'':'open'}><summary><i>0${i+1}</i>${D(...q)}</summary><div class="debate">${voices.map((line,j)=>`<section><a href="${names[j].toLowerCase()}.html"><img loading="lazy" src="${M.art(InnerRooms[j][3]).src}" alt="${names[j]}"></a>${quote(...line,names[j])}</section>`).join('')}</div><p class="folio">NO VERDICT　 /　 ${D('採決なし','Motion left open')}</p></details>`).join(''),jump('lacrevex.html','発言を解剖する','Dissect a statement'));
}
const cases=[
 [['一人も門を出なかった。全員が残ることを選んだ。','Nobody left the gates. Everyone chose to stay.'],['全員が街の内側にいた。','Everyone was within the walls.'],['全員に、出られる門があった。','Each had an open gate.'],['扉の設計者は誰です？　俺なら外側にだけ取っ手を付けますよ。','Who drew the plans? I would put the handle on the outside.'],['結果の一致は、意志の一致まで証明しない。','An identical outcome does not establish identical intent.']],
 [['誰も買わなかった。だから、あの絵には価値がない。','Nobody bought it. The painting is worthless.'],['売買は成立しなかった。','No sale took place.'],['価値を、その場で成立した取引の額だけで測る。','Only the amount paid here measures worth.'],['値札を外してから、あの額の前で何人が立ち止まったでしょう。','How many stopped in front of it after I took the price tag off?'],['価格という物差しを選んだのも、絵の所有者です。','The owner chose the measure of worth.']],
 [['俺が従うと誓った。明日も俺は従う。','I vowed obedience. Tomorrow I shall obey.'],['一度、誓いを立てた。','A vow was made.'],['過去の誓いに、未来を決定する力がある。','A past vow determines future conduct.'],['明日の俺に、もう一度、誓わせてください。','Let me make the vow again tomorrow.'],['約束を守る義務と、履行の予測を混同していませんか。','Is an obligation the same as a prediction?']],
 [['俺は逃げ道をすべて塞いだ。残った答えは正しい。','I closed every escape. The remaining answer is true.'],['他の選択肢を俺が外した。','I removed the other options.'],['候補に漏れがなく、除外した根拠もすべて正しい。','The list was complete and every exclusion valid.'],['……俺の選択肢に「俺が間違っている」が入っていない。くくっ。','…I omitted “I am wrong” from my own list. Heh.'],['俺の手続き自体が、まだ検証されていません。','My own procedure is still untested.']]
];
function desk(){
 content('IV　／　LACREVEX',quote('俺の発言も置いてあります。ええ、刃物はそちらです。','My statements are here too. Yes, the blade is on your side.'),
 `<h2>${D('解剖台の上の四つの発言','Four statements on the table')}</h2><div class="names">${names.map((n,i)=>btn('case'+i,n,n)).join('')}</div><div id="case" aria-live="polite"></div>
 <figure class="vial"><img src="${M.art('lacrevex-09').src}" alt="Small Vial"></figure>`,jump('dispute.html','議場へ','The dispute'));
 function expose(i){
 const [line,fact,premise,reply,cut]=cases[i];
 document.querySelectorAll('.names button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 $('#case').innerHTML=`${quote(...line,names[i])}<p class="folio">01　 /　 ${D('明示された事実','Stated fact')}</p><p>${D(...fact)}</p>
 <label><input type="checkbox" checked>${D('隠された前提','Hidden premise')}</label><p>${D(...premise)}</p><div id="cut"></div>
 ${details('03','価値判断と嗜好','Value and appetite',...[
 ['全員の一致が好ましいと決めたのは街です。俺は、一人だけ出ていく方が好みですが。','The city prizes unanimity. I prefer one departure.'],
 ['俺は、誰も買えなかったという札をつけて売りたい。','I would sell it with a plaque saying nobody could buy it.'],
 ['同じ人を二度選ぶ。その無駄を俺は気に入っています。','I enjoy the extravagance of choosing the same person twice.'],
 ['俺は逃げ道を潰すのが好きです。それ自体、結論の正しさに一切関係ありません。','I enjoy cutting off retreats. My pleasure proves nothing.']][i])}
 ${details('04','発言者に刃を返す','Turn the blade',...reply)}`;
 const check=$('#case input');const update=()=>{$('#cut').innerHTML=`<p class="folio">02　 /　 ${check.checked?D('論証の限界','Limit of the argument'):D('残る事実','What survives')}</p><p>${check.checked?D(...cut):D(...fact)+' '+D('それ以上は、この机からは出ません。','Nothing more follows here.')}</p>`};
 check.onchange=update;update();
 }
 names.forEach((n,i)=>actions['case'+i]=()=>expose(i));expose(3);
}
function cinema(){
 const films=[['rift','THE RIFT','03′30″','壁に飾られた絵を、誰がこちら側から見ている。','Who is looking out from the paintings?'],['unanimous','UNANIMOUS','00′42″','最後の一票まで、形が整う。','The pattern resolves with the last vote.'],['eye','THE EYE','00′10″','習作 Ⅰ　紋章','Study I · The seal'],['corridor','THE CORRIDOR','00′10″','習作 Ⅱ　額縁','Study II · The frames']];
 content('VI　／　PROJECTION',quote('客席だけは暗くしておきました。お互い、余計なものが見えますからね。','I left the audience in darkness. We might otherwise see too much of each other.','Vel'),
 `<div class="screen"><div class="projector"><video playsinline preload="none" poster="../assets/manor/rift.webp" aria-label="THE RIFT"></video>
 <button type="button" class="play-rift" data-action="playRift">${D('▶　上映する','▶　Play')}</button></div><div id="film-status" role="status"></div><h2 aria-live="polite">THE RIFT</h2></div>
 ${films.map(([key,name,time,ja,en],i)=>`<button class="program" aria-pressed="${!i}" data-action="film${i}"><img src="../assets/manor/${key}.webp" alt=""><span>${name}<small>${D(ja,en)}</small></span><i>${time}</i></button>`).join('')}`,jump('../sound/','残響聖遺物庫','Echo Reliquary'));
 const vid=$('video'),play=$('.play-rift'),status=$('#film-status');
 let riftUrl,loading;
 function selectFilm(i){
   const [key,name]=films[i];
   loading?.abort();loading=null;
   vid.pause();vid.poster='../assets/manor/'+key+'.webp';
   status.replaceChildren();
   const src=i===0?riftUrl:'../assets/manor/'+key+'.mp4';
   play.hidden=!!src;play.disabled=false;vid.controls=!!src;
   if(src)vid.src=src;
   else {vid.removeAttribute('src');vid.load()}
   vid.setAttribute('aria-label',name);$('.screen h2').textContent=name;
   document.querySelectorAll('.program').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
   (src?vid:play).focus({preventScroll:true});$('.projector').scrollIntoView({block:'center'});
 }
 films.forEach((_,i)=>actions['film'+i]=()=>selectFilm(i));
 // Load only on request. Keep a single, byte-identical MP4 timeline for seeking.
 actions.playRift=async()=>{
   if(loading)return;
   const request=loading=new AbortController();
   play.disabled=true;status.innerHTML=D('映写の準備中…','Preparing the film…');
   try{
     const parts=await Promise.all([0,1].map(async i=>{
       const res=await fetch('../assets/manor/rift-'+i+'.bin',{signal:request.signal});
       if(!res.ok)throw Error('Missing reel');
       return res.blob();
     }));
     if(request!==loading)return;
     const movie=new Blob(parts,{type:'video/mp4'});
     if(movie.size!==22449709)throw Error('Incomplete film');
     riftUrl=URL.createObjectURL(movie);
     vid.src=riftUrl;vid.controls=true;play.hidden=true;
     status.replaceChildren();vid.focus({preventScroll:true});
     await vid.play();
   }catch(err){
     if(request!==loading)return;
     if(!riftUrl){
       play.disabled=false;
       status.innerHTML=D('読み込みに失敗しました。もう一度お試しください。','Unable to load the film. Please try again.');
     }else if(err.name==='NotAllowedError'){
       status.textContent='';
     }else if(err.name!=='AbortError'){
       status.innerHTML=D('映像を再生できませんでした。','Video playback is unavailable.');
     }
   }finally{if(request===loading)loading=null}
 };
 window.addEventListener('pagehide',e=>{
   vid.pause();
   if(loading&&!riftUrl){loading.abort();loading=null;play.disabled=false;status.replaceChildren()}
   if(!e.persisted&&riftUrl)URL.revokeObjectURL(riftUrl);
 });
}


function echo(){
 const pieces=[['鎖の擦過','Chain on stone'],['空席の軋み','An empty chair'],['身廊の呼吸','Breath in the nave'],['祭壇の残響','After the rite'],['子音の群れ','Tongues without vowels']];
 content('VII　／　ACOUSTIC STUDIES',quote('鍵を掛けた音と、外した音。目を閉じれば、区別がおつきになりますか。','With your eyes closed, can you tell locking from unlocking?','Rezel'),
 `<h2>${D('五つの音の標本','Five sound studies')}</h2><p class="note">${D('小さな音量で。選ぶたび、この場で音を合成します。','Begin at low volume. Each sound is made here as you listen.')}</p>
 ${pieces.map(([ja,en],i)=>btn('play'+i,'0'+(i+1)+'　'+ja+'  ▷','0'+(i+1)+'　'+en+'  ▷')).join('')}
 <p role="status" id="playing"></p>${btn('stop','停止','Stop')} ${btn('hush','無音室に入る','Enter silence')}
 <dialog id="quiet" aria-label="Silence">${btn('leave','戻る','Return')}</dialog>`,jump('../sound/','四つの音室','Four chambers'));
 let audio, timer;
 actions.stop=()=>{document.querySelectorAll('.pages [data-action^="play"]').forEach(b=>b.setAttribute('aria-pressed','false'));clearTimeout(timer);audio?.close();audio=null;$('#playing').textContent=''};
 actions.hush=()=>{actions.stop();$('#quiet').showModal()};actions.leave=()=>$('#quiet').close();
 window.addEventListener('pagehide',actions.stop);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)actions.stop()});
 // Non-musical Foley: short filtered noise bursts and resonant friction.
 pieces.forEach(([ja,en],i)=>actions['play'+i]=async()=>{
   actions.stop();
   try{
    const ctx=new (window.AudioContext||window.webkitAudioContext)();audio=ctx;
    await ctx.resume();if(ctx!==audio)return;
    document.querySelector('[data-action=play'+i+']').setAttribute('aria-pressed','true');
    $('#playing').innerHTML=D(ja,en);
    const buffer=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate);
    const noise=buffer.getChannelData(0);
    for(let n=0;n<noise.length;n++)noise[n]=Math.random()*2-1;
    function scrape(at,len,start,end,q,vol){
     const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain(),t=ctx.currentTime+at;
     src.buffer=buffer;src.loop=true;f.type='bandpass';f.Q.value=q;
     f.frequency.setValueAtTime(start,t);f.frequency.exponentialRampToValueAtTime(end,t+len);
     g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(.3,len*.16));g.gain.exponentialRampToValueAtTime(.00001,t+len);
     src.connect(f).connect(g).connect(ctx.destination);src.start(t,Math.random());src.stop(t+len);
    }
    if(i===0)for(let n=0;n<19;n++)scrape(.08*n+.04*Math.random(),.31,1500+Math.random()*5300,1900,18,.18);
    if(i===1)for(let n=0;n<12;n++)scrape(n*.063,.29,240+n*18,160+n*9,23,.43);
    if(i===2){scrape(0,2.8,195,830,1,.45);scrape(1.8,3.6,730,125,1,.37)}
    if(i===3)for(let n=0;n<7;n++)scrape(n*.21,3.4,1350/(n+1),145,4,.25/(n+1));
    if(i===4)for(let n=0;n<20;n++)scrape(n*.21,.34+Math.random()*.52,700+Math.random()*3800,500+Math.random()*4300,2,.08);
    timer=setTimeout(actions.stop,5800);
   }catch{actions.stop();$('#playing').innerHTML=D('音を開始できません。','Audio unavailable.')}
 });
}
function memory(){
 const records=M.read('gireivel.heresy.v1'),obs=M.read('gireivel.observation.v1');
 const towns={open:D('不完全な街','The imperfect city'),conditional:D('猶予の街','The city of reprieve'),closed:D('完全な街','The perfect city')};
 const saved=Array.isArray(records.records)?records.records.slice(0,30):[];
 const charters=[...saved];
 if(records.draft?.choices?.length===5&&!saved.some(x=>x.id===records.draft.id))charters.push(records.draft);
 const history=charters.map(x=>[x?.choices?.[4],x?.revision].filter(k=>Object.hasOwn(towns,k)).map(k=>towns[k]).join(' → ')).filter(Boolean);
 const visits=[...GireivelRooms.map(x=>[x.id,x.title]),...InnerRooms].filter(([key])=>M.state.visits?.[key]);
 const works=Object.entries(M.state.views||{}).map(([key,n])=>[M.art(key)?.title||(/^observation-0[1-9]$/.test(key)?key:''),Number(n)]).filter(([key,n])=>key&&n);
 content('VIII　／　LOCAL',`<p>${D('このブラウザで開いた扉の記録。','Doors opened in this browser.')}</p>`,
 `<p class="folio">MANOR　 /　 ${Number(M.state.visits?.manor)||0}</p>${visits.map(([key,label])=>`<p class="row">${label}<i>${Number(M.state.visits[key])}</i></p>`).join('')}
 <h2>${D('立ち止まった絵','Works opened')}</h2>${works.map(([label,n])=>`<p class="row">${label}<i>${n}</i></p>`).join('')||'—'}
 <h2>${D('憲章の重なり','Successive charters')}</h2>${history.map((town,i)=>`<p class="row">${i+1}　${town}</p>`).join('')||'—'}
 ${jump('../heresy-collection/','裁定と書庫','Verdicts and archive')}${jump('../observation-chamber/',obs.last?.appeal?'第二記録の傷':'観測室',obs.last?.appeal?'Second record':'Observation chamber')}
 <hr><p>${D('館内の訪問回数、拡大した絵と回数、蒐集と取り外した跡、鍵、痕跡録の閲覧日時をこのブラウザに記録します。観測室の原文は保存せず、異端蒐集館の自由記述は同室の記録に残ります。','This browser stores visit counts, works opened, selections and removals, the key and last visit to Traces. Observation answers are discarded. Heresy keeps the words you entered in its own records.')}</p>
 <p class="note">${D('「足跡のみ」は観測室・異端蒐集館の記録を保ちます。「すべて」は両室の下書きや収蔵分も消します。言語設定は残ります。','Footprints keeps both rooms’ records. All also erases observations, drafts and the Heresy archive. Language preferences remain.')}</p>
 ${btn('partial','足跡のみ消す','Erase footprints')}${btn('all','すべて消す','Erase all')}
 <dialog id="confirm"><p></p>${btn('cancel','やめる','Cancel')}${btn('erase','消去を確定','Confirm erasure')}</dialog><p id="feedback" role="status"></p>`);
 let all=false;
 actions.partial=()=>ask(false);actions.all=()=>ask(true);
 function ask(value){all=value;$('#confirm p').innerHTML=all?D('下書き・収蔵分を含む全記録を消します。元には戻せません。','Erase all records including drafts and archives? This cannot be undone.'):D('訪問・蒐集・鍵の記録を消します。元には戻せません。','Erase visits, collection and key? This cannot be undone.');$('#confirm').showModal()}
 actions.cancel=()=>$('#confirm').close();
 actions.erase=()=>{
   try{const keys=['gireivel.manor.footprints.v1'];if(all)keys.push('gireivel.heresy.v1','gireivel.observation.v1');
    keys.forEach(k=>localStorage.removeItem(k));location.replace('../');
   }catch{actions.cancel();$('#feedback').innerHTML=D('保存領域を使用できません。','Browser storage unavailable.')}
 };
}
({chronoa:city,vel,rezel:chapel,lacrevex:desk,dispute,cinema,echo,memory})[id]();
if(M.volatile)main.insertAdjacentHTML('beforeend','<p>'+D('保存領域を使用できません。移動すると記録は消えます。','Storage unavailable. Changes last only on this page.')+'</p>');
})();
