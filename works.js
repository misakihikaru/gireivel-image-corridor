(()=>{
function rangeWorks(category, categoryName, count, titles, assetCategory = category) {
  return Array.from({ length: count }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");
    return {
      id: `${category}-${number}`,
      category,
      categoryName,
      title: titles[index] ?? `${categoryName} ${number}`,
      src: `../assets/gallery/${assetCategory}/${assetCategory}-${number}.jpg`,
      alt: `${categoryName} selected artwork ${number}`
    };
  });
}

const works = [
  ...rangeWorks("chronoa", "Chronoa", 19, [
    "Mirror Reach", "Ritual Circle", "Reverence Scene", "Black Eclipse", "Dominion World",
    "Hourglass Throne", "Reverence / Revulsion", "White Rite", "Stitching Lesson", "Soft Procedure",
    "Happiness Market", "Winter Offering", "Quiet Procedure", "Knife Dance", "Cracked Mouth",
    "Name Wings", "Curtain Kneel", "Black Shirt Portrait", "Street Laugh"
  ]),
  ...rangeWorks("rezel", "Rezel", 8, [
    "Caged Angel", "Open Core", "Chained Devotion", "Winged Offering",
    "Bloodied Chain", "Violet Vessel", "Devotion Close", "Haloed Bond"
  ]),
  ...rangeWorks("vel", "Vel", 7, [
    "Silence", "Rose Throne", "Red Glass", "Heart Trophy",
    "Reader", "Candle Knife", "Balcony Rite"
  ]),
  ...rangeWorks("lacrevex", "Lacrevex", 9, [
    "Threaded Chamber", "Locked Mask", "Skull Laugh", "Green Draught", "Broken Virtues",
    "Chair of Faces", "Court of Strings", "Spider Threads", "Small Vial"
  ], "lacreveks")
];

window.ManorArt = Object.freeze(works);
})();
