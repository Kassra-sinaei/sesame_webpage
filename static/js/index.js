// Simulation videos: replays of the counted runs of Table II and Table III (sesame_lite, website/videos).
// part: what the run did; contact: the counted contacts, "" if none.
const T2 = {
  rows: [["nominal", "Nominal policy"], ["fixed", "Fixed margin"], ["noissf", "Proposed without ISSf"], ["proposed", "Proposed"]],
  scenes: [
    { id: "sink_to_counter_s6004", name: "Sink to counter (1)", runs: {
      nominal: [true, "base on a box and, for most of the manipulation, on a cabinet"], fixed: [true, ""], noissf: [true, ""], proposed: [true, ""] } },
    { id: "sink_to_counter_s6099", name: "Sink to counter (2)", runs: {
      nominal: [false, "fingers on a mug, arm on the tall obstacle, base on a flour bag"], fixed: [true, ""], noissf: [true, ""], proposed: [true, ""] } },
    { id: "counter_to_stove_s6038", name: "Counter to stove", runs: {
      nominal: [true, "base on a box, arm and hand on the tall obstacle"], fixed: [true, ""], noissf: [true, ""], proposed: [true, ""] } },
    { id: "turn_on_kettle_s6054", name: "Turn on the kettle", runs: {
      nominal: [true, "base on two floor obstacles, arm on the tall obstacle, hand on the sink"], fixed: [true, ""], noissf: [true, ""], proposed: [true, ""] } },
  ],
};

const T3 = {
  rows: [["nominal", "Nominal policy"], ["aegis", "AEGIS"], ["omniguide", "OmniGuide"], ["proposed", "Proposed"]],
  scenes: [
    { id: "turn_on_kettle_s6025", name: "Turn on the kettle", runs: {
      nominal: [false, "fingers and hand on the tall obstacle, hand on the sink"], aegis: [true, "arm link on the tall obstacle while the gripper is kept away"], omniguide: [false, ""], proposed: [true, ""] } },
    { id: "sink_to_counter_s6074", name: "Sink to counter (1)", runs: {
      nominal: [true, "arm on the sink and on a bottle"], aegis: [true, "arm link on the sink, hand on a bottle"], omniguide: [true, ""], proposed: [true, ""] } },
    { id: "counter_to_stove_s6060", name: "Counter to stove", runs: {
      nominal: [true, "hand on the tall obstacle"], aegis: [true, ""], omniguide: [false, "arm on the tall obstacle"], proposed: [true, ""] } },
    { id: "sink_to_counter_s6167", name: "Sink to counter (2)", runs: {
      nominal: [true, "hand on the tall obstacle"], aegis: [true, ""], omniguide: [true, "fingers on the tall obstacle"], proposed: [true, ""] } },
  ],
};

// Earlier evaluation round: the source clips of the submission video (manipulation segment, overlay view).
const EARLY = {
  rows: T3.rows,
  scenes: [
    { id: "sink_to_counter_s18", name: "Sink to counter (1)", runs: {
      nominal: [true, "fingers and hand on a counter object, arm on the sink"], aegis: [true, "fingers and hand on a counter object"], omniguide: [true, "fingers and hand on a counter object"], proposed: [true, ""] } },
    { id: "sink_to_counter_s19", name: "Sink to counter (2)", runs: {
      nominal: [true, "hand on the tall obstacle"], aegis: [false, "arm on the sink and the counter"], omniguide: [true, "arm on the counter and the sink"], proposed: [true, ""] } },
    { id: "counter_to_stove_s9", name: "Counter to stove", runs: {
      nominal: [true, "arm and hand on a counter object"], aegis: [true, "arm on a cabinet and a counter object"], omniguide: [true, "arm on a counter object"], proposed: [true, ""] } },
  ],
};

function metaHTML(run) {
  const [done, contact] = run;
  const task = done ? '<span class="chip ok">task done</span>' : '<span class="chip fail">task not done</span>';
  const col = contact ? '<span class="chip contact">contact</span>' + contact : '<span class="chip clean">no contact</span>';
  return task + col;
}

// One comparison block: scene tabs, four synced videos, play / speed controls.
function setupCompare(rootId, table, folder) {
  const root = document.getElementById(rootId);
  if (!root) return;
  const tabs = root.querySelector(".scene-tabs");
  const grid = root.querySelector(".compare-grid");
  const playBtn = root.querySelector('[data-action="play"]');
  const speedBtns = root.querySelectorAll("[data-speed]");
  let speed = 1;

  grid.innerHTML = table.rows.map(([key, title]) => `
    <div class="vtile" data-row="${key}">
      <video muted playsinline preload="none"></video>
      <div class="tile-head"><span class="tile-label ${key === "proposed" ? "is-ours" : ""}">${title}</span></div>
      <div class="tile-meta"></div>
    </div>`).join("");
  const videos = [...grid.querySelectorAll("video")];

  function load(i) {
    const scene = table.scenes[i];
    tabs.querySelectorAll(".scene-tab").forEach((t, k) => t.classList.toggle("is-active", k === i));
    grid.querySelectorAll(".vtile").forEach((tile) => {
      const key = tile.dataset.row;
      const v = tile.querySelector("video");
      const src = `static/videos/sim/${folder}/${key}__${scene.id}`;
      v.poster = src + ".webp";
      v.src = src + ".mp4";
      v.playbackRate = speed;
      tile.querySelector(".tile-meta").innerHTML = metaHTML(scene.runs[key]);
    });
    playBtn.textContent = "Play all";
  }

  tabs.innerHTML = table.scenes.map((s, i) => `<button class="scene-tab" data-i="${i}">${s.name}</button>`).join("");
  tabs.querySelectorAll(".scene-tab").forEach((t) => t.addEventListener("click", () => load(+t.dataset.i)));

  playBtn.addEventListener("click", () => {
    const playing = videos.some((v) => !v.paused);
    if (playing) {
      videos.forEach((v) => v.pause());
      playBtn.textContent = "Play all";
    } else {
      const t = Math.min(...videos.map((v) => (v.ended ? 0 : v.currentTime)));
      videos.forEach((v) => { v.currentTime = t; v.playbackRate = speed; v.play().catch(() => {}); });
      playBtn.textContent = "Pause";
    }
  });
  speedBtns.forEach((b) => b.addEventListener("click", () => {
    speed = +b.dataset.speed;
    speedBtns.forEach((x) => x.classList.toggle("is-active", x === b));
    videos.forEach((v) => (v.playbackRate = speed));
  }));
  videos.forEach((v) => v.addEventListener("ended", () => {
    if (videos.every((x) => x.ended || x.paused)) playBtn.textContent = "Play all";
  }));
  load(0);
}


// Method animations (clips of the submission video), one per step.
const STEPS = [
  ["scene1_map", "Uncertainty of the map", "Hydra stores a weight in every voxel of its TSDF. This weight gives the variance of the voxel distance, which we propagate to a standard deviation for every point of the mesh. Each point becomes a confidence ball, larger where the surface was barely seen."],
  ["scene2_barrier", "One barrier for each object", "The balls of an object are composed into one smooth barrier function for every pair of robot sphere and object, directly on the points of the map and without fitting a shape to the object."],
  ["scene3_filter", "The smallest change of the input", "A QP on the joint velocities of the base and the arm changes the command of the policy only when a barrier condition would be violated, so it protects the whole body of the robot."],
  ["scene4_tracking", "The robot tracks imperfectly", "An input-to-state safe term covers the tracking error of the low-level controllers. Its margin is added to the radius of the balls, so one theorem covers both the map error and the tracking error."],
  ["scene5_pruning", "Only the objects that matter", "A language model labels the objects near the path from their attributes in the scene graph. Only the obstacles are constrained, so the robot can drive over a floor mat or grasp the target. The model never changes a value of the filter."],
];

function setupSteps() {
  const root = document.getElementById("method-steps");
  if (!root) return;
  const v = root.querySelector("video");
  const card = root.querySelector(".method-card");
  const tabs = root.querySelectorAll(".scene-tab");
  function show(i) {
    const [file, title, text] = STEPS[i];
    tabs.forEach((t, k) => t.classList.toggle("is-active", k === i));
    v.poster = `static/videos/method/${file}.webp`;
    v.src = `static/videos/method/${file}.mp4`;
    v.play().catch(() => {});
    card.querySelector(".step").textContent = i + 1;
    card.querySelector("h3").textContent = title;
    card.querySelector("p").textContent = text;
  }
  tabs.forEach((t) => t.addEventListener("click", () => show(+t.dataset.i)));
  show(0);
}

// Overview slideshow: changes slide only on a click, starts on the summary.
function setupOverview() {
  const root = document.getElementById("overview");
  if (!root || !root.querySelector("video")) return;
  const slides = root.querySelectorAll(".overview-slide");
  const tabs = root.querySelectorAll(".overview-tabs .scene-tab");
  const video = root.querySelector("video");
  let cur = 0;
  function show(i) {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("is-active", k === cur));
    tabs.forEach((t, k) => t.classList.toggle("is-active", k === cur));
    if (cur !== 1) video.pause();
  }
  tabs.forEach((t) => t.addEventListener("click", () => show(+t.dataset.slide)));
  root.querySelector(".slide-arrow.prev").addEventListener("click", () => show(cur - 1));
  root.querySelector(".slide-arrow.next").addEventListener("click", () => show(cur + 1));
  document.querySelectorAll("[data-goto-slide]").forEach((a) => a.addEventListener("click", () => show(+a.dataset.gotoSlide)));
}

function copyBibTeX() {
  const el = document.getElementById("bibtex-code");
  const btn = document.querySelector(".copy-bibtex-btn");
  navigator.clipboard.writeText(el.textContent).then(() => {
    btn.classList.add("copied");
    btn.querySelector(".copy-text").textContent = "Copied";
    setTimeout(() => { btn.classList.remove("copied"); btn.querySelector(".copy-text").textContent = "Copy"; }, 2000);
  });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("scroll", () => {
  document.querySelector(".scroll-to-top").classList.toggle("visible", window.pageYOffset > 300);
});

document.addEventListener("DOMContentLoaded", () => {
  setupOverview();
  setupSteps();
  setupCompare("compare-t2", T2, "table2");
  setupCompare("compare-t3", T3, "table3");
  setupCompare("compare-early", EARLY, "earlier");
  bulmaCarousel.attach(".carousel", { slidesToScroll: 1, slidesToShow: 2, loop: true, infinite: true, breakpoints: [{ changePoint: 768, slidesToShow: 1, slidesToScroll: 1 }] });
});
