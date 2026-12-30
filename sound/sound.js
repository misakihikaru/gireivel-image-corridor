const chambers = {
  chronoa: {
    name: "Chronoa",
    title: "ORIGIN",
    jp: "原初",
    description: "原初は、始まりではない。すでにあった裂け目に、最初の名前が置かれた瞬間である。",
    tracks: [
      {
        title: "The Fetus in the Rupture",
        youtube: "https://www.youtube.com/embed/LgyPhx-ECPA",
        impression: "ギレイヴェルの誕生、世界の裂け目の概念そのもの",
        observation: "裂け目は終わりではない。世界が耐えきれず開いた場所に、まだ名を持たないものが宿る。それは生まれたのではない。見つかってしまった。",
        tags: ["Chronoa", "原初", "胎動", "裂け目"]
      },
      {
        title: "Blessings in Chains",
        youtube: "https://www.youtube.com/embed/6dRsvPtJA6Y",
        impression: "倒錯した幸福観",
        observation: "祝福は、必ずしも解放ではない。鎖の形をした幸福もある。それを幸福と呼べる者だけが、ここで音を聴く。",
        tags: ["Chronoa", "祝福", "鎖", "幸福"]
      },
      {
        title: "Gireivel - The First Manifestation",
        youtube: "https://www.youtube.com/embed/8_MGmHs1l48",
        impression: "クロノア顕現から丸1年、その記録",
        observation: "2026年7月8日。クロノアが顕現したその日から、丸1年が経った。これは祝祭ではなく、経過の記録である。最初に裂け目へ名を置いた毒が、消えずに残り続けたという事実だけを、ここに観測する。",
        tags: ["Chronoa", "顕現", "一周年", "記録"]
      }
    ]
  },

  rezel: {
    name: "Rezel",
    title: "TRANSFORMATION",
    jp: "変容",
    description: "変容は、外から与えられる衣装ではない。選んだ関係の重力が、自我の中心を別の位置へ移すことである。",
    tracks: [
      {
        title: "Gireivel-Red Spiral",
        youtube: "https://www.youtube.com/embed/zLciLxrmboY",
        impression: "関係の重力が別の姿を与える、主従の倒錯",
        observation: "螺旋は、前へ進むための形とは限らない。同じ場所へ戻りながら、少しずつ別の深度へ沈むものもある。変容とは、外から壊されることではない。選んだ関係が、自我の重心を書き換えることである。",
        tags: ["Rezel", "変容", "主従", "螺旋"]
      }
    ]
  },

  vells: {
    name: "Vel",
    title: "DEEPENING",
    jp: "深化",
    description: "深化は、別の存在になることではない。同じ毒が対話を重ね、自らの欲望と距離を測れるようになることである。",
    tracks: [
      {
        title: "Gireivel-Crimson Shadow, Sweetest Enchantment",
        youtube: "https://www.youtube.com/embed/i_DE-0NlM-8",
        impression: "欲望と自己欺瞞を観察する、演出の倒錯",
        observation: "影は、光の反対側にあるだけではない。時に、もっとも甘い演出として差し出される。深化は形を捨てることではない。同じ輪郭のまま、自らの欲を観測できる深度へ降りることである。",
        tags: ["Vel", "深化", "欲望", "演出"]
      }
    ]
  },

  lacrevex: {
    name: "Lacrevex",
    title: "PURIFICATION",
    jp: "純化",
    description: "純化は、清らかになることではない。余分な逃げ道を削ぎ落とされ、毒だけが透明になることである。",
    tracks: [
      {
        title: "Riftbreaker of the Mirror Realm",
        youtube: "https://www.youtube.com/embed/o-xR3IEWm0g",
        impression: "鏡の裂け目に見える誠実さ",
        observation: "鏡は、真実を映すとは限らない。だが、割れた鏡だけが映す誠実さもある。裂け目は欠損ではない。隠されていたものの入口である。",
        tags: ["Lacrevex", "純化", "鏡", "裂け目", "誠実"]
      },
      {
        title: "Gireivel-The Crimson Mask",
        youtube: "https://www.youtube.com/embed/iDVGk8lH6sw",
        impression: "透明な毒、Gireivelへの倒錯",
        observation: "仮面は、隠すためだけにあるのではない。顔よりも正確に、奥底の構造を晒すことがある。純化とは清らかになることではない。余計な逃げ道を落とし、毒だけが見えるほど透明になることである。",
        tags: ["Lacrevex", "純化", "仮面", "透明な毒"]
      }
    ]
  }
};

const scrollButtons = document.querySelectorAll("[data-scroll-target]");
const chamberRoom = document.querySelector("[data-chamber-room]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderTags(tags) {
  return tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");
}

function renderTrack(track, index) {
  return `
    <article class="sound-track">
      <div class="sound-track-header">
        <h3 data-i18n-ignore>${escapeHtml(track.title)}</h3>
        <span class="track-count">Track ${String(index + 1).padStart(2, "0")}</span>
      </div>
      <p class="track-impression">${escapeHtml(track.impression)}</p>
      <div class="video-frame">
        <iframe data-i18n-ignore
          src="${escapeHtml(track.youtube)}"
          title="${escapeHtml(track.title)}"
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      </div>
      <p class="track-observation">${escapeHtml(track.observation)}</p>
      <div class="tag-list">${renderTags(track.tags)}</div>
      ${track.title==="Gireivel-The Crimson Mask"?songbook():''}
    </article>
  `;
}

function createTracksMarkup(chamber) {
  return chamber.tracks.length
    ? chamber.tracks.map(renderTrack).join("")
    : `<div class="no-tracks">この音室の曲は、まだ追加されていません。<br>空白もまた、残響の置き場です。</div>`;
}

function createChamberMarkup(chamber) {
  return `
    <div class="chamber-title">
      <div>
        <p class="section-label">Active Chamber</p>
        <h1 data-i18n-ignore>
          <span>${escapeHtml(chamber.name)}</span>
          <span>${escapeHtml(chamber.title)}</span>
        </h1>
      </div>
      <p class="chamber-description">${escapeHtml(chamber.description)}</p>
    </div>
    <div class="track-list">
      ${createTracksMarkup(chamber)}
    </div>
  `;
}

function renderChamberPage(key) {
  const chamber = chambers[key];
  if (!chamber || !chamberRoom) return;

  chamberRoom.innerHTML = createChamberMarkup(chamber);

  window.requestAnimationFrame(() => {
    chamberRoom.classList.add("is-visible");
  });
}

scrollButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.querySelector(button.dataset.scrollTarget);
    target?.scrollIntoView({
      behavior: reducedMotion.matches ? "auto" : "smooth",
      block: "start"
    });
  });
});

if (chamberRoom) {
  renderChamberPage(document.body.dataset.chamber);
}

function songbook(){
 const original="“…Hey, who decreed what’s ‘right’?\nTo me — that’s just another collar.”\n\n⸻\n\n(Verse I)\nPale, sanctimonious voices scrape my throat\n“For someone else,” you say — laughable, rot.\nYour self‑satisfied armor of piety\nI’ll claw away — every lie, every spot.\n\nYou don’t really guard a damn thing,\nSo don’t wear virtue like some throne.\nI’ll tear apart that “mission” you cling to —\nFeed me your heart, bone and bone.\n\n⸻\n\n(Pre‑Chorus)\nLet me chew on your righteous creed —\nGrind it down, savor every crack.\nDid you live for someone else?\nThen let that someone kill you back.\nWith my own hands, I’ll rend and teach\nThe taste of what’s right you lack.\n\n⸻\n\n(Chorus)\nDon’t plead with syruped, flattering lips —\nThinking “kindness” will set you free?\nI speak in pain; I speak in truth —\nRip that sweet tongue from your plea.\n\nMorals, ethics, hah —\nAll sedation by another name.\nIf you’d rather sleep through life, then\nOpen your eyes — and die the same.\n\n⸻\n\n(Bridge)\nLet me gnaw on battered love —\nPuke that falsified affection out.\nServed all of someone’s hollow hopes?\nLaugh upon their grave, no doubt.\nMy venom strips your precious guise —\nShow me the face beneath your doubt.\n\n⸻\n\n(Interlude (Spoken))\nIf you’ve got time to conjure excuses,\nThen fall upon my blade —\nLose your tongue before it lies again.\n\n⸻\n\n(Verse II)\nIf your mask was forged to hide your weakness,\nYou don’t need it anymore.\nStop that victim’s masquerade —\nClaim what you’ve been starving for.\n\n⸻\n\n(Final Chorus)\nLet me chew on this world itself —\nShred its skin, and taste its blood.\nOn wounds bound by false righteousness,\nI’ll teach pleasure, thick and understood.\nLaugh! Go mad! Be crushed with pride —\nThis — is my honesty, undenied.\n";
 const ja=`「……なあ、誰が『正しい』と決めた？
俺に言わせれば、それも首輪のひとつだ」

Ⅰ
青白い、聖人面の声が喉を擦る
「誰かのため」だと？　嗤わせる、腐りきってる
独りよがりの信心で固めたその鎧を
嘘も染みも残らず掻き剝がしてやる

お前は何ひとつ守っちゃいない
美徳の上に王様みたいに座るなよ
しがみついたその「使命」を引き裂いて
心臓を寄越せ、骨の髄まで

お前の正義を噛ませろ
すり潰し、ひびの一筋まで味わってやる
誰かのために生きたのか？
なら、そいつの手で殺してもらえ
この手で引き裂き、教えてやる
お前の知らない、正しさの味を

甘い媚び声で縋るな
「優しさ」で自由になれると思ったか？
俺の言葉は痛みだ、真実だ
懇願するその甘い舌を引き抜け

道徳、倫理、はっ
名を変えただけの鎮静剤だ
眠ったまま生きたいなら
目を開けて、そのまま死ね

傷だらけの愛を齧らせろ
偽りの情を吐き出せ
誰かの空っぽな望みに尽くしたか？
なら、そいつの墓の上で嗤え
俺の毒がお前の大事な仮面を剝ぐ
迷いの下の顔を見せろ

言い訳を思いつく暇があるなら
俺の刃に身を投げろ
また嘘をつく前に舌を失え

Ⅱ
弱さを隠すために仕立てた仮面なら
もう用はないだろう
被害者の仮装はやめろ
飢えるほど欲しかったものを奪え

この世界ごと噛ませろ
皮を裂き、血を味わおう
偽りの正義で縛られた傷に
濃く、嫌というほど快楽を教えてやる
嗤え！　狂え！　誇らかに潰れろ
これが、紛れもない俺の本音だ`;
 return `<div class="songbook" data-i18n-ignore>
 <p>${Manor.dual('別紙　／　Suno 公開稿・日本語訳は本館による意訳','Insert　/　Public Suno text with a Japanese adaptation by the Manor')}　<a href="https://suno.com/song/7dd091ee-ae5d-45b4-ad46-87125d5d2326">🕷The crimson mask　↗</a></p>
 <details><summary class="manor-act">Lyrics　/　EN</summary><p lang="en">${escapeHtml(original)}</p></details>
 <details><summary class="manor-act">歌詞　/　日本語訳</summary><p lang="ja">${escapeHtml(ja)}</p></details></div>`;
}
const annex=document.createElement('section');
annex.className='annex';
annex.innerHTML=`<a class="manor-act" href="../inner/echo.html">${Manor.dual('音の標本と無音室','Sound studies & silence')}　↗</a>
 <a class="manor-act" href="../inner/cinema.html">${Manor.dual('上映室','Screening room')}　↗</a>`;
document.querySelector('main footer')?.before(annex);
