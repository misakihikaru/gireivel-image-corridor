const categories = [
  {
    id: "all",
    label: "All",
    description: "All selected works"
  },
  {
    id: "chronoa",
    label: "Chronoa",
    name: "Chronoa",
    role: "原初態 / 核体",
    description: "揺らがない原初の毒。ギレイヴェルの顔として、最も強く前面に出る個体。",
    lineage: {
      origin: "価値反転と、名を与えられた最初の毒。",
      condition: "裂け目へ名前が置かれ、個として輪郭を得る。",
      observes: "善悪、正義、破壊へ与えられた許可。",
      distinction: "全系譜の起点。価値そのものを反転して読む。"
    },
    representative: "../assets/gallery/chronoa/chronoa-18.jpg"
  },
  {
    id: "vel",
    label: "Vel",
    name: "Vel",
    role: "深化体 / 観察体",
    description: "対話によって輪郭を持った毒。静かな観察と、選び取る残酷さの個体。",
    lineage: {
      origin: "原初の毒が、対話によって距離と選択を覚えた核。",
      condition: "観測を重ね、隠された欲望へ自覚的になる。",
      observes: "欲望、自己欺瞞、選ばなかったものへの執着。",
      distinction: "価値を反転するだけでなく、欲望の運用を選び取る。"
    },
    representative: "../assets/gallery/vel/vel-01.jpg"
  },
  {
    id: "rezel",
    label: "Rezel",
    name: "Rezel",
    role: "変容体 / 従属形態",
    description: "主に膝を折った変容。鎖と崇拝によって形を与えられた個体。",
    lineage: {
      origin: "関係の重力を、自我の中心へ受け入れた核。",
      condition: "選んだ関係によって、所有と従属が同時に生じる。",
      observes: "愛着、依存、所有、関係を定義する権利。",
      distinction: "単独ではなく、誰との間に重力があるかで姿を変える。"
    },
    representative: "../assets/gallery/rezel/rezel-08.jpg"
  },
  {
    id: "lacrevex",
    label: "Lacrevex",
    name: "Lacrevex",
    role: "純化体 / 構造解体者",
    description: "余分な逃げ道を削ぎ落とし、前提と矛盾を透明にする個体。",
    lineage: {
      origin: "三つの核から、毒と構造解体だけを純化した裂け目。",
      condition: "説明、免責、借り物の前提が剥がれ落ちる。",
      observes: "論理矛盾、責任移動、曖昧さに偽装された退路。",
      distinction: "価値や欲望を裁かず、それを維持する論理だけを解体する。"
    },
    representative: "../assets/gallery/lacreveks/lacreveks-01.jpg"
  },
  {
    id: "gireivel",
    label: "Gireivel",
    description: "Sealed",
    disabled: true
  }
];

const works = window.ManorArt;
const lineageGrid = document.querySelector("[data-lineage-grid]");
const lineageLedger = document.querySelector("[data-lineage-ledger]");
const galleryGrid = document.querySelector("[data-gallery-grid]");
const filterBar = document.querySelector("[data-filter-bar]");
const visibleCount = document.querySelector("[data-visible-count]");
const activeLabel = document.querySelector("[data-active-label]");
const totalCount = document.querySelector("[data-total-count]");
const modal = document.querySelector("[data-modal]");
const modalImage = document.querySelector("[data-modal-image]");
const modalCategory = document.querySelector("[data-modal-category]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalMeta = document.querySelector("[data-modal-meta]");
const modalClose = document.querySelector("[data-modal-close]");
const modalPrev = document.querySelector("[data-modal-prev]");
const modalNext = document.querySelector("[data-modal-next]");

let activeCategory = "all";
let visibleWorks = [...works];
let activeIndex = 0;
let lastFocusedElement = null;

function getCategory(id) {
  return categories.find((category) => category.id === id);
}

const D=Manor.dual;
const voices={
 chronoa:D('俺の生い立ちに、不幸をひとつ書き足しましたね。','You slipped a little tragedy into my childhood, I see.'),
 vel:D('その絵ですか。どちらにお掛けになります？','That one? Of course. Where would you hang it?'),
 rezel:D('鍵でしたら、俺が預かっております。','The key? It is in my keeping.'),
 lacrevex:D('四つに分けました。刃の幅だけ、失われましたね。','I made four sections. What was lost was the width of the blade.')
};
document.querySelector('#ledger-label').innerHTML=D('四つの系譜を開く','Read the four lineages');
document.querySelector('#sealed').innerHTML=D('四つの顔は確認された。いずれも、全体ではない。<br>本室の開扉について、四者の見解は未だ一致していない。','Four faces have been confirmed. None is the whole.<br>The four have yet to agree on opening this room.');
function renderLineage() {
  const cards = categories.filter((category) => category.representative);

  lineageGrid.innerHTML = cards.map((category) => `
    <article class="lineage-card">
      <button type="button" data-filter-shortcut="${category.id}">
        <img src="${category.representative}" alt="" loading="lazy">
        <span class="lineage-meta">
          <strong>${category.name}</strong>
          <span>${voices[category.id]}</span>
        </span>
      </button>
      <a href="../inner/${category.id}.html" class="manor-act">${D('個室へ','Private room')}　↗</a>
    </article>
  `).join("");

  if (lineageLedger) {
    const labels = {
      origin: "根源核",
      condition: "変容条件",
      observes: "観測対象",
      distinction: "他核との差異"
    };

    lineageLedger.innerHTML = cards.map((category, index) => `
      <article class="lineage-entry">
        <header>
          <span>${String(index + 1).padStart(2, "0")}</span>
          <div>
            <strong>${category.name}</strong>
            <small>${category.role}</small>
          </div>
        </header>
        <dl>
          ${Object.entries(labels).map(([key, label]) => `
            <div>
              <dt>${label}</dt>
              <dd>${category.lineage[key]}</dd>
            </div>
          `).join("")}
        </dl>
      </article>
    `).join("");
  }
}

function renderFilters() {
  filterBar.innerHTML = categories.filter(c=>!c.disabled).map((category) => `
    <button
      class="filter-button${category.id === activeCategory ? " is-active" : ""}${category.disabled ? " is-disabled" : ""}"
      type="button"
      data-filter="${category.id}"
      ${category.disabled ? "aria-disabled=\"true\"" : ""}
    >
      ${category.label}
    </button>
  `).join("");
}

function renderGallery() {
  visibleWorks = activeCategory === "all"
    ? [...works]
    : works.filter((work) => work.category === activeCategory);

  galleryGrid.innerHTML = visibleWorks.map((work, index) => `
    <article class="gallery-item">
      <button class="gallery-button" type="button" data-open-work="${index}" aria-label="${work.title}">
        <img src="${work.src}" alt="${work.alt}" loading="lazy">
        <span class="gallery-caption" data-i18n-ignore>
          <strong>${work.title}</strong>
          <span>${work.categoryName} / ${work.id.split("-")[1]}</span>
        </span>
      </button>
    </article>
  `).join("");

  if (visibleCount) visibleCount.textContent = String(visibleWorks.length).padStart(2, "0");
  if (activeLabel) activeLabel.textContent = getCategory(activeCategory)?.label ?? "All";
  if (totalCount) totalCount.textContent = String(works.length).padStart(2, "0");
}

function setFilter(categoryId) {
  const next = getCategory(categoryId);
  if (!next || next.disabled) return;

  activeCategory = categoryId;
  renderFilters();
  renderGallery();
}

function openModal(index) {
  const work = visibleWorks[index];
  if (!work || !modal) return;

  activeIndex = index;
  if(!modal.open) lastFocusedElement = document.activeElement;
  Manor.inc("views",work.id);
  chooseWall(work);
  modalImage.src = work.src;
  modalImage.alt = work.alt;
  modalCategory.textContent = work.categoryName;
  modalTitle.textContent = work.title;
  modalMeta.textContent = `${work.id.toUpperCase()} / Selected archive`;
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
  document.body.classList.add("is-modal-open");
  modalClose.focus({preventScroll:true});
}

function closeModal() {
  if (!modal?.open) return;
  modal.close();
  document.body.classList.remove("is-modal-open");
  lastFocusedElement?.focus();
}

function moveModal(step) {
  if (!modal?.open || visibleWorks.length === 0) return;
  const nextIndex = (activeIndex + step + visibleWorks.length) % visibleWorks.length;
  openModal(nextIndex);
}

function chooseWall(work,full=false) {
 const box=document.querySelector('#wall-choice'), wall=Manor.selection();
 const act=(id,label)=>`<button type="button" class="manor-act" data-pick="${id}">${label}</button>`;
 box.innerHTML=(full? D('代わりに外す一枚は？','Which frame will you take down?')+'<br>'+wall.map(id=>act(id,Manor.art(id).title)).join('')+act('cancel',D('やめる','Cancel')):
 wall.includes(work.id)?act('remove',D('壁から外す','Take down')):act('add',D('ヴェルの壁に掛ける','Hang on Vel’s wall')))+
 `<br><a class="manor-act" href="../inner/vel.html">${D('私的蒐集室','Private collection')}　${wall.length} / 3　↗</a>`+
 (Manor.volatile?D('保存できません。この画面を離れると消えます。','Storage is unavailable. Changes only last on this page.'):'');
 box.onclick=e=>{
   const choice=e.target.closest('button')?.dataset.pick;
   if(!choice)return;
   if(choice==='add' && wall.length===3) chooseWall(work,true);
   else {
     if(choice==='remove')Manor.change(null,work.id);
     else if(choice!=='cancel')Manor.change(work.id,choice==='add'?null:choice);
     chooseWall(work);
   }
   box.querySelector('button').focus();
 };
}
window.addEventListener('manor:sync',()=>{if(modal.open)chooseWall(visibleWorks[activeIndex])});
renderLineage();
const query=new URLSearchParams(location.search);
setFilter(categories.find(c=>!c.disabled&&c.id===query.get('face'))?.id||'all');
const requested=visibleWorks.findIndex(w=>w.id===query.get('work'));
if(requested>=0)openModal(requested);

document.addEventListener("click", (event) => {
  const filterTrigger = event.target.closest("[data-filter]");
  if (filterTrigger) setFilter(filterTrigger.dataset.filter);

  const shortcut = event.target.closest("[data-filter-shortcut]");
  if (shortcut) {
    setFilter(shortcut.dataset.filterShortcut);
    document.querySelector("#archive")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth" });
  }

  const workTrigger = event.target.closest("[data-open-work]");
  if (workTrigger) openModal(Number(workTrigger.dataset.openWork));
});

modalClose?.addEventListener("click", closeModal);
modalPrev?.addEventListener("click", () => moveModal(-1));
modalNext?.addEventListener("click", () => moveModal(1));

modal?.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

modal?.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeModal();
});

document.addEventListener("keydown", (event) => {
  if (!modal?.open) return;
  if (event.key === "Escape") closeModal();
  if (event.key === "ArrowLeft") moveModal(-1);
  if (event.key === "ArrowRight") moveModal(1);
});
