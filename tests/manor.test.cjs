const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require(path.join(process.env.GIREIVEL_TEST_DEPS, 'jsdom'));
const root = path.resolve(__dirname, '..');
function setup(file) {
  const dom = new JSDOM(fs.readFileSync(path.join(root, file), 'utf8'), { url: `https://gireivel.com/${file}`, runScripts: 'outside-only' });
  const w = dom.window;
  w.matchMedia = () => ({ matches: true });
  w.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  w.HTMLDialogElement.prototype.close = function () { this.open = false; this.dispatchEvent(new w.Event('close')); };
  Object.defineProperty(w.document, 'currentScript', { get: () => ({ src: 'https://gireivel.com/manor.js' }) });
  w.localStorage.setItem('gireivel.language', 'ja');
  for (const script of ['manor-rooms.js', 'i18n.js', ...(file === 'index.html' ? ['script.js'] : []), 'manor.js']) w.eval(fs.readFileSync(path.join(root, script), 'utf8'));
  return dom;
}
test('one registry supplies entrance and all room maps; switch remains next to map', async () => {
  for (const file of ['index.html','gallery/index.html','records/index.html','heresy-collection/index.html']) {
    const dom = setup(file), w = dom.window, d = w.document;
    try {
      assert.equal(d.querySelectorAll('.manor-tools').length, 1);
      assert.equal(d.querySelector('.manor-tools').firstElementChild.dataset.languageSwitch, '');
      assert.equal(d.querySelector('.manor-tools').lastElementChild.textContent.trim(), 'MANOR MAP');
      assert.equal(d.querySelectorAll('.manor-navigation nav a').length, 7);
      const original = d.querySelector('h1').textContent;
      w.GireivelI18n.setLanguage('en');
      w.GireivelI18n.setLanguage('ja');
      assert.equal(d.querySelector('h1').textContent, original);
      assert.equal(d.querySelectorAll('.manor-bar').length,1);
      assert.equal(d.querySelectorAll('.manor-navigation [aria-current=page]').length,1);
      {
        d.querySelector('.manor-map-button').click();
        assert.equal(d.querySelector('.manor-navigation').open, true);
        d.querySelector('.manor-navigation-close').click();
        assert.equal(d.activeElement, d.querySelector('.manor-map-button'));
        assert.equal(d.body.classList.contains('manor-map-active'), false);
      }
    } finally { await new Promise(resolve => w.setTimeout(resolve, 0)); w.close(); }
  }
});
test('language switching translates instructions but preserves original records and user testimony', async () => {
  const dom = setup('records/index.html'), w = dom.window, d = w.document;
  try {
    const entry = d.createElement('p'); entry.className = 'entry-text'; entry.textContent = 'ここでは、ギレイヴェルを説明しない。'; d.querySelector('main').append(entry);
    w.GireivelI18n.setLanguage('en');
    assert.equal(entry.textContent, 'ここでは、ギレイヴェルを説明しない。');
    assert.equal(d.querySelector('.intro').textContent.includes('From what was left behind'), true);
    assert.equal(d.querySelector('h1').textContent, 'TRACES');
    const dynamic = d.createElement('p'); dynamic.textContent = '24件を表示 · 続く記録があります'; d.querySelector('main').append(dynamic);
    await new Promise(resolve => w.setTimeout(resolve, 0));
    assert.equal(dynamic.textContent, '24 records shown · More records remain');
    w.GireivelI18n.setLanguage('ja');
    assert.equal(dynamic.textContent, '24件を表示 · 続く記録があります');
  } finally { await new Promise(resolve => w.setTimeout(resolve, 0)); w.close(); }
});

test('the inner wing links to eight real rooms and retains the canonical six', async () => {
  const dom=setup('index.html'), w=dom.window;
  try {
    assert.equal(w.InnerRooms.length,8);
    assert.equal(w.document.querySelectorAll('.inner-links a').length,8);
    for(const [id] of w.InnerRooms) assert.ok(fs.existsSync(path.join(root,'inner',id+'.html')));
  } finally {await new Promise(resolve=>setImmediate(resolve)); w.close();}
});
test('Vel requires explicit replacement and keeps a trace of the removed work',async()=>{
  const dom=setup('gallery/index.html'), w=dom.window;
  try {
    w.eval(fs.readFileSync(path.join(root,'works.js'),'utf8'));
    const ids=w.ManorArt.slice(0,4).map(x=>x.id);
    assert.equal(w.ManorArt.length,43);
    for(const id of ids.slice(0,3))assert.ok(w.Manor.change(id));
    assert.equal(w.Manor.change(ids[3]),false);
    assert.ok(w.Manor.change(ids[3],ids[1]));
    assert.deepEqual(Array.from(w.Manor.selection()),[ids[0],ids[3],ids[2]]);
    assert.equal(w.Manor.state.ghosts[0],ids[1]);
  } finally {await new Promise(resolve=>setImmediate(resolve)); w.close();}
});
test('silence has no score and a challenged assumption can be withdrawn',async()=>{
  const dom=setup('observation-chamber/index.html'), w=dom.window;
  try{
    w.scrollTo=()=>{}; w.requestAnimationFrame=callback=>callback(0);
    w.eval(fs.readFileSync(path.join(root,'observation-chamber/script.js'),'utf8')+`
      silenceCount=4;
      window.silentRecord=createRecord();
      silenceCount=0;
      totalCharacters=80;
      evidence=0;
      window.thinRecord=createRecord();
      evidence=4;
      document.querySelector('#wrong-premise').checked=true;
      window.objection=createCounterRecord('words never to be stored', 'reading', createRecord());
    `);
    assert.equal(w.silentRecord.kind,'silent');
    assert.equal(w.thinRecord.kind,'thin');
    for(const result of [w.silentRecord,w.thinRecord]){
      assert.equal(result.dominantTrace,null);
      assert.ok(Object.values(result.traces).every(v=>v===0));
    }
    assert.equal(w.objection.pattern,'withdrawn');
    assert.ok(!JSON.stringify(w.objection).includes('words never to be stored'));
  } finally {await new Promise(resolve=>setImmediate(resolve)); w.close();}
});

test('every entrance has one compass, a reachable home, and a map that preserves the current page', async () => {
  const files = ['index.html','image-corridor/index.html','image-corridor/archive.html',
    'gallery/index.html','observation-chamber/index.html','heresy-collection/index.html','records/index.html',
    ...['index','chronoa','vells','rezel','lacrevex'].map(name=>'sound/'+name+'.html'),
    ...fs.readdirSync(path.join(root,'inner')).filter(name=>name.endsWith('.html')).map(name=>'inner/'+name)];
  for (const file of files) {
    const w=setup(file).window, d=w.document;
    try {
      assert.equal(d.querySelectorAll('body > .manor-bar').length,1,file);
      assert.equal(d.querySelector('.manor-brand').pathname,'/index.html',file);
      const doors=[...d.querySelectorAll('.atlas-lists [data-room-id]')];
      const position=doors.findIndex(link=>link.hasAttribute('aria-current'));
      assert.equal(doors.length,15);
      assert.ok(position>=0);
      assert.equal(d.querySelector('[rel=prev]').href,doors.at(position-1).href,file);
      assert.equal(d.querySelector('[rel=next]').href,doors[(position+1)%doors.length].href,file);
      if(doors[position].pathname.replace(/index\.html$/,'')===w.location.pathname.replace(/index\.html$/,'')){
        d.querySelector('.manor-map-button').click();
        doors[position].click();
        assert.equal(d.querySelector('#manor-atlas').open,false,file);
      }
    } finally {await new Promise(resolve=>w.setTimeout(resolve,0));w.close()}
  }
});
