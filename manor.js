(() => {
  const base = new URL('.', document.currentScript.src);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const room = (window.GireivelRooms || []).find(item => location.pathname.startsWith(new URL(item.href, base).pathname));
  const { Manor: M, InnerRooms } = window;
  const inner = document.body.dataset.inner;
  const here = inner || room?.id || 'manor';
  document.body.dataset.manorRoom = here;

  const rooms = [
    { id:'manor', number:'00', title:'GIREIVEL MANOR', href:'./index.html' },
    ...window.GireivelRooms,
    ...InnerRooms.map(([id,title,jp],i) => ({ id,title,jp,number:['I','II','III','IV','V','VI','VII','VIII'][i],href:M.link(id,'./') }))
  ];
  const images = {
    manor:'manor/corridor.webp', 'image-corridor':'images/observation-05.jpg',
    'resonance-hall':'images/observation-02.jpg', 'gireivel-gallery':'gallery/chronoa/chronoa-01.jpg',
    'observation-chamber':'images/observation-08.jpg', 'heresy-collection':'gallery/chronoa/chronoa-11.jpg',
    traces:'gallery/vel/vel-05.jpg', chronoa:'gallery/chronoa/chronoa-18.jpg',
    vel:'gallery/vel/vel-03.jpg', rezel:'gallery/rezel/rezel-08.jpg', lacrevex:'gallery/lacreveks/lacreveks-03.jpg',
    dispute:'manor/unanimous.webp', cinema:'manor/rift.webp', echo:'images/observation-07.jpg', memory:'manor/eye.webp'
  };
  const index = rooms.findIndex(item => item.id === here);
  const current = rooms[index];
  const url = item => new URL(item.href,base).href;
  const icon = (path,box='0 0 24 24') => '<svg viewBox="'+box+'" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true">'+path+'</svg>';
  const eye = icon(`<path d="M2 22Q28 -3 54 22Q28 47 2 22ZM1 15Q28 5 55 15M7 31Q28 38 49 31M28 0V9M28 35V44M16 5L19 11M40 5L37 11"/>
    <circle cx="28" cy="22" r="12"/><g class="iris"><circle cx="28" cy="22" r="8" fill="#a51e23" stroke="#ec8f6e"/>
    <path d="M28 14L31 22L28 30L25 22Z" fill="#180607" stroke="none"/><circle cx="25" cy="19" r="1" fill="white"/></g>`,'0 0 56 44');
  const arrow = offset => {
    const to = rooms[(index+offset+rooms.length)%rooms.length];
    const rel = offset===1 ? 'next' : 'prev';
    return `<a rel="${rel}" href="${url(to)}" aria-label="${to.title}">${icon('<path d="M8 4L16 12L8 20"/>')}</a>`;
  };
  const header = document.createElement('header');
  header.className='manor-bar';
  header.dataset.i18nIgnore='';
  header.lang='en';
  header.innerHTML=`<a class="site-mark manor-brand" href="${url(rooms[0])}" aria-label="GIREIVEL MANOR">${eye}<b>GIREIVEL</b></a>
    <nav class="manor-compass" aria-label="Rooms">${arrow(-1)}<div><i>${current.number}</i><span>${current.title}</span></div>${arrow(1)}</nav>
    <div class="manor-tools"><button type="button" class="manor-map-button" aria-haspopup="dialog" aria-controls="manor-atlas" aria-expanded="false" aria-label="MANOR MAP">
    <span>MANOR MAP</span>${icon('<path d="M1 5H23M1 19H23M1 12H7M17 12H23"/><path d="M12 8L15 12L12 16L9 12Z" fill="currentColor"/>')}</button></div>
    <div class="manor-progress" aria-hidden="true"></div>`;
  const map=header.querySelector('.manor-map-button');
  const language=document.querySelector('[data-language-switch]');
  if (language) map.before(language);

  // Keep the room controls themselves, with their live values and event handlers.
  const old=document.querySelector('body > :is(.site-header,.gallery-header,.chamber-header,.masthead,.home)');
  const local=old?.querySelector('.header-nav,.chamber-nav,.observation-status,.chamber-status,.archive-return,#open-archive');
  if (old) old.replaceWith(header);
  else document.body.prepend(header);
  if (local) {
    const tray=document.createElement('div');
    tray.className='room-tools';
    tray.append(local);
    header.after(tray);
  }
  const fixedHeadings = () => {
    document.querySelectorAll('h1[data-i18n-ignore], h1[data-manor-english]').forEach(el => { el.dataset.manorEnglish = ''; el.lang = 'en'; });
  };
  fixedHeadings();

  const dialog=document.createElement('dialog');
  dialog.id='manor-atlas';
  dialog.className='manor-navigation';
  dialog.setAttribute('aria-label','MANOR MAP');
  dialog.dataset.i18nIgnore='';
  const row=(item,i)=>{
    const byline=i>=7 && i<=10 ? '<small>'+item.id.toUpperCase()+'</small>' : '';
    const name=i>6 ? byline+M.dual(item.jp,item.title) : item.title;
    return `<a href="${url(item)}" data-room-id="${item.id}" ${item.id===here?'aria-current="page"':''}>
      <i>${item.number}</i><span>${name}</span>${icon('<path d="M4 20L19 5M5 5H19V19"/>')}</a>`;
  };
  const rows=rooms.map(row);
  dialog.innerHTML=`<div class="atlas-top"><span>MANOR MAP</span><button class="manor-navigation-close" type="button" aria-label="Close manor map">${icon('<path d="M4 4L20 20M4 20L20 4"/>')}</button></div>
    <div class="atlas-page">
      <div class="atlas-art" aria-hidden="true"><div class="atlas-caption"><i></i><strong></strong></div></div>
      <div class="atlas-lists">
        <nav aria-label="Manor"><p>MANOR</p>${rows.slice(0,7).join('')}</nav>
        <section class="inner-links" aria-label="Inner wing"><p>INNER WING</p>${rows.slice(7).join('')}</section>
      </div>
    </div>`;
  const lists=dialog.querySelector('.atlas-lists');
  const scar=document.querySelector('[data-manor-scar]');
  if (scar) lists.append(scar);
  document.body.append(dialog);
  const art=dialog.querySelector('.atlas-art');
  const close=dialog.querySelector('button');
  let previewId='';
  function preview(item) {
    if (previewId===item.id) return;
    previewId=item.id;
    const img=new Image();
    img.alt='';
    img.onload=()=>{
      if(previewId!==item.id) return;
      art.querySelector('img')?.remove();
      art.prepend(img);
    };
    img.src=new URL('assets/'+images[item.id],base).href;
    art.querySelector('i').textContent=item.number + (InnerRooms.slice(0,4).some(([id])=>id===item.id) ? '   /   '+item.id.toUpperCase() : '');
    art.querySelector('strong').textContent=item.title;
  }
  lists.querySelectorAll('[data-room-id]').forEach((a,i)=>{
    a.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')preview(rooms[i])});
    a.addEventListener('focus',()=>preview(rooms[i]));
  });
  lists.addEventListener('pointerleave',()=>preview(current));
  lists.addEventListener('focusout',e=>{if(!lists.contains(e.relatedTarget))preview(current)});
  // Choosing the door already occupied dismisses the map without erasing a form.
  lists.addEventListener('click',e=>{
    const a=e.target.closest('a[aria-current]');
    if(!a||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    const path=u=>new URL(u).pathname.replace(/index\.html$/,'');
    if(path(a.href)===path(location.href)){e.preventDefault();dialog.close()}
  });
  map.addEventListener('click',()=>{
    preview(current);
    dialog.showModal();
    dialog.scrollTop=0;
    document.body.classList.add('manor-map-active');
    map.setAttribute('aria-expanded','true');
    close.focus({preventScroll:true});
  });
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('keydown',e=>{
    if(e.key!=='Tab')return;
    const controls=[...dialog.querySelectorAll('button,a[href]')].filter(el=>!el.closest('[hidden]'));
    const first=controls[0],last=controls.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  });
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const b=dialog.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
  });
  function restore(){
    document.body.classList.remove('manor-map-active');
    map.setAttribute('aria-expanded','false');
    map.focus({preventScroll:true});
    document.dispatchEvent(new Event('manor:mapclose'));
  }
  dialog.addEventListener('close',restore);
  window.addEventListener('pagehide',()=>{if(dialog.open)dialog.close()});

  const progress=header.querySelector('.manor-progress');
  let frame;
  function measure(){
    frame=0;
    const end=document.documentElement.scrollHeight-innerHeight;
    progress.style.transform='scaleX('+(end>0 ? Math.min(1,Math.max(0,scrollY/end)) : 0)+')';
    header.classList.toggle('reading',scrollY>24);
  }
  const update=()=>{if(!frame)frame=requestAnimationFrame(measure)};
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update);
  if(window.ResizeObserver)new ResizeObserver(update).observe(document.body);
  measure();
  const iris=header.querySelector('.iris');
  header.addEventListener('pointermove',e=>{
    if(reduced.matches||e.pointerType==='touch')return;
    iris.style.transform=`translate(${(e.clientX/innerWidth-.5)*7}px, ${(e.clientY/header.offsetHeight-.5)*4}px)`;
  });
  header.addEventListener('pointerleave',()=>iris.style.removeProperty('transform'));

  // Reflect a touch or a pointer only on the surface being considered.
  const surface='main :is(.room-door,.portraits a,.chamber-door,.lineage-card button,.vacant,.program,.choice,summary)';
  function shine(e){
    if(reduced.matches)return;
    const plate=e.target.closest(surface);
    if(!plate)return;
    const rect=plate.getBoundingClientRect();
    plate.style.setProperty('--glint-x', (e.clientX-rect.left)+'px');
    plate.style.setProperty('--glint-y', (e.clientY-rect.top)+'px');
  }
  document.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')shine(e)},{passive:true});
  document.addEventListener('pointerdown',shine,{passive:true});

  const veil = document.createElement('div');
  veil.className = 'manor-transition';
  veil.setAttribute('aria-hidden', 'true');
  document.body.append(veil);
  let leaving = false;
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || reduced.matches || link.download || (link.target && link.target !== '_self')) return;
    const url = new URL(link.href, location.href);
    if (!['http:', 'https:', 'file:'].includes(url.protocol) || url.origin !== location.origin || !url.pathname.startsWith(base.pathname) || (url.pathname === location.pathname && url.search === location.search)) return;
    // Record permalinks have an in-page handler and must not become full navigation.
    if (url.searchParams.has('entry') || leaving) return;
    event.preventDefault();
    if (dialog.open) dialog.close();
    leaving = true;
    veil.classList.add('is-leaving');
    setTimeout(() => location.assign(url.href), 220);
  });
  window.addEventListener('pageshow', () => { leaving = false; veil.classList.remove('is-leaving'); });
  const pause = () => document.documentElement.classList.toggle('manor-paused', document.hidden);
  document.addEventListener('visibilitychange', pause);
  pause();

  const seen = new WeakSet();
  const reveal = 'main > section, .quiet-section, .sound-track, .entry, .room-layout';
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      if (!reduced.matches) entry.target.classList.add('manor-arrived');
      observer.unobserve(entry.target);
    });
  }, { threshold: .06 }) : null;
  const scan = root => {
    if (!(root instanceof Element)) return;
    fixedHeadings();
    const targets = [...root.querySelectorAll(reveal)];
    if (root.matches(reveal)) targets.unshift(root);
    targets.forEach(el => {
      if (seen.has(el) || el.closest('.manor-home') || el.classList.contains('chamber-view')) return;
      seen.add(el);
      observer?.observe(el);
    });
  };
  scan(document.body);
  new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(scan))).observe(document.querySelector('main') || document.body, { childList: true, subtree: true });
})();

// Keep the original six public thresholds. The inner wing has its own index.
(()=>{
 const M=window.Manor;
 const base=new URL('.',document.currentScript.src);
 const section=window.GireivelRooms.find(r=>location.pathname.startsWith(new URL(r.href,base).pathname));
 const inner=document.body.dataset.inner;
 if(section||inner) M.inc('visits',inner||section.id);
 const links=document.querySelector('.inner-links');
 function mark(){
  document.querySelectorAll('[data-room-id]').forEach(el=>el.classList.toggle('scarred',!!M.state.visits?.[el.dataset.roomId]));
  const old=document.querySelector('.inner-scar');old?.remove();
  const q=M.read('gireivel.observation.v1').last?.appeal?.question;
  if(!document.querySelector('.manor-scar')&&typeof q==='string'){
   const a=document.createElement('a');a.className='inner-scar';a.href=new URL('./observation-chamber/',base);
   a.innerHTML=M.dual('第二記録の傷　↗','Counter-record ↗');links.after(a);
  }
 }
 mark(); window.addEventListener('manor:sync',mark);
 document.querySelector('.manor-map-button')?.addEventListener('click',mark);
 if(section?.id==='traces'){
  const seen=Date.parse(M.state.lastReading||'');
  const markNew=()=>document.querySelectorAll('.entry time[datetime]').forEach(el=>el.classList.toggle('fresh-trace',Date.parse(el.dateTime)>seen));
  new MutationObserver(markNew).observe(document.querySelector('main'),{childList:true,subtree:true});
  markNew();
  window.addEventListener('pagehide',()=>{if(document.querySelector('.entry time'))M.save({lastReading:new Date().toISOString()})});
 }
})();
