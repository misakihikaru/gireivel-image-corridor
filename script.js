const rooms = window.GireivelRooms;

const OBSERVATION_STORAGE_KEY = "gireivel.observation.v1";

const roomDoors = document.querySelector("[data-room-doors]");
const manorScar = document.querySelector("[data-manor-scar]");
const scarToggle = document.querySelector("[data-scar-toggle]");
const scarQuestionWrap = document.querySelector("[data-scar-question-wrap]");
const scarQuestion = document.querySelector("[data-scar-question]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");


let pointerFrame = null;

function renderRooms() {
  if (roomDoors) {
    roomDoors.innerHTML = rooms.map((room) => `
      <a class="room-door" href="${room.href}" data-room-id="${room.id}">
        <span class="room-number">${room.number}</span>
        <span class="room-title">${room.title}</span>
        <span class="room-jp">${room.jp}</span>
      </a>
    `).join("");
  }

}

function readObservationScar() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(OBSERVATION_STORAGE_KEY));
    const appeal = stored?.last?.appeal;
    if (!appeal?.question || typeof appeal.question !== "string") return null;

    return {
      question: appeal.question,
      recordId: stored.last.id || "Observation Record"
    };
  } catch {
    return null;
  }
}

function closeScarQuestion() {
  scarToggle?.setAttribute("aria-expanded", "false");
  if (scarQuestionWrap) scarQuestionWrap.hidden = true;
}

function renderObservationScar() {
  const scar = readObservationScar();
  if (!manorScar) return;

  manorScar.hidden = !scar;


  if (!scar) {
    closeScarQuestion();
    if (scarQuestion) scarQuestion.textContent = "";
    return;
  }

  if (scarQuestion) scarQuestion.textContent = scar.question;
}

function toggleScarQuestion() {
  if (!scarQuestionWrap || manorScar?.hidden) return;
  const willOpen = scarQuestionWrap.hidden;
  scarQuestionWrap.hidden = !willOpen;
  scarToggle?.setAttribute("aria-expanded", String(willOpen));
}

function setMotionVars(x = 0, y = 0) {
  document.documentElement.style.setProperty("--bg-shift-x", `${x * -7}px`);
  document.documentElement.style.setProperty("--bg-shift-y", `${y * -5}px`);
  document.documentElement.style.setProperty("--hero-shift-x", `${x * 2}px`);
  document.documentElement.style.setProperty("--hero-shift-y", `${y * 2}px`);
}

function handlePointerMove(event) {
  if (reducedMotion.matches || document.body.classList.contains("manor-map-active")) return;

  window.cancelAnimationFrame(pointerFrame);
  pointerFrame = window.requestAnimationFrame(() => {
    const x = (event.clientX / window.innerWidth - 0.5) * 2;
    const y = (event.clientY / window.innerHeight - 0.5) * 2;
    setMotionVars(x, y);
  });
}


renderRooms();
reducedMotion.addEventListener?.("change", () => setMotionVars());
document.addEventListener("manor:mapclose", closeScarQuestion);
renderObservationScar();

window.addEventListener("load", () => {
  document.body.classList.add("is-ready");
});

scarToggle?.addEventListener("click", toggleScarQuestion);
window.addEventListener("pointermove", handlePointerMove, { passive: true });
window.addEventListener("pointerleave", () => setMotionVars());
window.addEventListener("storage", (event) => {
  if (event.key === OBSERVATION_STORAGE_KEY) renderObservationScar();
});

(()=>{
 const M=window.Manor;
 const lines=[
 ['美しいと思えるうちに。','While you still find it beautiful.','images/observation-05.jpg'],
 ['音が止まってから、お入りください。','Enter when the sound has ceased.','images/observation-02.jpg'],
 ['毒が、顔を持ちました。','The poison has a face.','gallery/chronoa/chronoa-01.jpg'],
 ['今度は、貴方の番です。','Your turn.','images/observation-08.jpg'],
 ['正しい判断を、どうぞ。','Do make the right decision.','gallery/chronoa/chronoa-11.jpg'],
 ['残したもの。残さなかったもの。','What we kept. What we withheld.','gallery/vel/vel-05.jpg']
 ];
 const h=document.querySelector('.hero'), eye=h.querySelector('img');
 const aura=document.createElement('div'); aura.className='door-aura';h.before(aura);
 const frame=document.createElement('div');frame.className='eyeframe';eye.before(frame);frame.append(eye);
 const intro=document.createElement('p');intro.className='visiting';
 const count=M.inc('visits','manor');
 intro.innerHTML=count>1?M.dual('前と同じ扉を、お選びになりますか。','The same door again?'):M.dual('どこからご覧になりますか。','Where would you like to begin?');
 roomDoors.before(intro);
 roomDoors.querySelectorAll('a').forEach((a,i)=>{
   const [ja,en,img]=lines[i];
   a.querySelector('.room-jp').innerHTML=M.dual(ja,en);
   a.style.setProperty('--surface',`url("./assets/${img}")`);
   const reveal=()=>{aura.style.backgroundImage=`url("./assets/${img}")`;aura.classList.add('show')};
   for(const event of ['pointerenter','focus']) a.addEventListener(event,reveal);
   for(const event of ['pointerleave','blur']) a.addEventListener(event,()=>aura.classList.remove('show'));
 });
 h.insertAdjacentHTML('beforeend',`<section class="wing" data-i18n-ignore><h2>INNER WING</h2>
 <nav class="portraits">${InnerRooms.slice(0,4).map(([id,title,jp],i)=>`<a href="${M.link(id,'./')}"><img loading="lazy" src="./sound/assets/door-${id==='vel'?'vells':id}.jpg" alt=""><strong>${id}</strong><small>${M.dual(jp,title)}</small></a>`).join('')}</nav>
 <nav class="other-doors">${InnerRooms.slice(4).map(([id,title,jp])=>`<a href="${M.link(id,'./')}">${M.dual(jp,title)}　↗</a>`).join('')}</nav></section>`);
 document.body.classList.add('is-ready');
 window.addEventListener('pageshow',renderObservationScar);
})();
