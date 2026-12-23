const SCENES = [
  {
    name: "朝の机",
    story: "起きたばかりの机。丸めた紙だけを床へ。マグは残す。",
    hint: "紙を右端まで押して落とす",
    cat: { x: 180, y: 300 },
    items: [
      { kind: "paper", x: 340, y: 250, target: true },
      { kind: "mug", x: 560, y: 280, target: false },
    ],
  },
  {
    name: "昼の棚",
    story: "日なたの棚。毛糸は落としていい。植物はだめ。",
    hint: "マグの横を回して、毛糸を右端へ運ぶ",
    cat: { x: 160, y: 320 },
    items: [
      { kind: "yarn", x: 390, y: 230, target: true },
      { kind: "mug", x: 470, y: 300, target: false },
      { kind: "plant", x: 620, y: 210, target: false },
    ],
  },
  {
    name: "午後のひなた",
    story: "赤いあめは、1秒ほど運ぶと緑に変わる。緑のものは触らず、あめは変わる前に落とす。紙も床へ。",
    hint: "あめは右端へすぐ落とす。長く動かすと緑になる",
    cat: { x: 160, y: 340 },
    items: [
      { kind: "bell", x: 360, y: 300, target: false },
      { kind: "candy", x: 690, y: 400, target: true, shift: "toKeep", shiftAt: 1 },
      { kind: "paper", x: 250, y: 220, target: true },
      { kind: "mug", x: 640, y: 220, target: false },
    ],
  },
  {
    name: "夕方のテーブル",
    story: "宿題の時間。ペンと紙は床が好き。メガネとパソコンは違う。",
    hint: "重いパソコンは動かない。隙間を使う",
    cat: { x: 150, y: 340 },
    items: [
      { kind: "pen", x: 310, y: 220, target: true },
      { kind: "paper", x: 430, y: 330, target: true },
      { kind: "glasses", x: 540, y: 210, target: false },
      { kind: "laptop", x: 640, y: 320, target: false },
    ],
  },
  {
    name: "夜の窓辺",
    story: "一日の終わり。おもちゃを落として、金魚鉢は守る。",
    hint: "落とすものが三つ。順番を考える",
    cat: { x: 170, y: 360 },
    items: [
      { kind: "mouse", x: 300, y: 200, target: true },
      { kind: "yarn", x: 420, y: 340, target: true },
      { kind: "paper", x: 560, y: 230, target: true },
      { kind: "bowl", x: 680, y: 300, target: false },
      { kind: "mug", x: 250, y: 330, target: false },
    ],
  },
  {
    name: "おやつの時間",
    story: "カップとソーサーは、いつも一緒。片方だけ落とすと、猫も困る。",
    hint: "二つをくっつけてから、右端へ運ぶ",
    cat: { x: 160, y: 340 },
    items: [
      { kind: "cup", x: 280, y: 220, target: true, pair: "tea" },
      { kind: "saucer", x: 470, y: 360, target: true, pair: "tea" },
      { kind: "mug", x: 620, y: 250, target: false },
    ],
  },
  {
    name: "ころがるビー玉",
    story: "ビー玉は、押したあとも転がる。植物とマグのあいだを通す。",
    hint: "軽く押して、転がりすぎないようにする",
    cat: { x: 150, y: 330 },
    items: [
      { kind: "marble", x: 300, y: 280, target: true, roll: true },
      { kind: "plant", x: 560, y: 200, target: false },
      { kind: "mug", x: 640, y: 360, target: false },
    ],
  },
  {
    name: "べたべたの机",
    story: "テープは猫にくっつく。大事なものに触れないように運ぶ。",
    hint: "テープをつけたら、右端で振り落とす",
    cat: { x: 170, y: 320 },
    items: [
      { kind: "tape", x: 340, y: 280, target: true, sticky: true },
      { kind: "mug", x: 520, y: 220, target: false },
      { kind: "plant", x: 600, y: 360, target: false },
    ],
  },
  {
    name: "風の窓辺",
    story: "ときどき風が吹いて、紙だけが右へ滑る。マグは動かない。",
    hint: "風を待ってもいい。マグには当てない",
    wind: true,
    cat: { x: 160, y: 340 },
    items: [
      { kind: "paper", x: 280, y: 250, target: true, windy: true },
      { kind: "mug", x: 700, y: 300, target: false },
      { kind: "plant", x: 500, y: 180, target: false },
    ],
  },
];

const DESK = { x: 70, y: 70, w: 720, h: 420 };
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const hintEl = document.getElementById("hint");
const storyEl = document.getElementById("story");
const sceneIndexEl = document.getElementById("scene-index");
const sceneTotalEl = document.getElementById("scene-total");
const sceneNameEl = document.getElementById("scene-name");
const overlayEl = document.getElementById("overlay");
const overlayKickerEl = document.getElementById("overlay-kicker");
const overlayTitleEl = document.getElementById("overlay-title");
const overlayBodyEl = document.getElementById("overlay-body");
const overlayNextEl = document.getElementById("overlay-next");
const overlaySelectEl = document.getElementById("overlay-select");
const sceneListEl = document.getElementById("scene-list");
const openSelectEl = document.getElementById("open-select");

const keys = new Set();
const ITEM_SPEC = {
  paper: { r: 18, label: "紙", color: "#f3efe4" },
  mug: { r: 20, label: "マグ", color: "#d9e4ea" },
  yarn: { r: 20, label: "毛糸", color: "#d96b6b" },
  plant: { r: 22, label: "植物", color: "#6f9a62" },
  pen: { r: 16, label: "ペン", color: "#3d4d6b" },
  glasses: { r: 18, label: "メガネ", color: "#c9d4c4" },
  laptop: { r: 34, label: "PC", color: "#8b9098", heavy: true },
  mouse: { r: 16, label: "ねずみ", color: "#c4b49a" },
  bowl: { r: 24, label: "金魚", color: "#8ec4d4" },
  bell: { r: 18, label: "鈴", color: "#7fb3a6" },
  candy: { r: 17, label: "あめ", color: "#e08a62" },
  cup: { r: 16, label: "カップ", color: "#e7c2b0" },
  saucer: { r: 20, label: "皿", color: "#f0ddd0" },
  marble: { r: 14, label: "ビー玉", color: "#7aa0c4" },
  tape: { r: 15, label: "テープ", color: "#e6d38a" },
};

const KEEP_MARK = "#2f5d54";
const DROP_MARK = "#c45c3e";

let sceneIndex = 0;
let cat = null;
let items = [];
let particles = [];
let state = "title";
let stateBeforeSelect = "title";
let lastTime = 0;
let blink = 0;
let failReason = "keep";
let windClock = 0;
let windPower = 0;

function loadScene(index) {
  sceneIndex = index;
  const scene = SCENES[index];
  cat = {
    x: scene.cat.x,
    y: scene.cat.y,
    r: 18,
    facing: 1,
    vx: 0,
    vy: 0,
  };
  items = scene.items.map((item, id) => ({
    id,
    ...item,
    ...ITEM_SPEC[item.kind],
    fallen: false,
    fall: 0,
    vx: 0,
    vy: 0,
    travel: 0,
    carryTime: 0,
    startTarget: item.target,
    baseColor: ITEM_SPEC[item.kind].color,
    stuck: false,
    partnerId: null,
    attached: false,
    ox: 0,
    oy: 0,
  }));
  particles = [];
  failReason = "keep";
  windClock = 0;
  windPower = 0;
  state = "play";
  overlayEl.classList.add("hidden");
  renderHud();
}

function renderHud() {
  const scene = SCENES[sceneIndex];
  sceneIndexEl.textContent = String(sceneIndex + 1);
  sceneTotalEl.textContent = String(SCENES.length);
  sceneNameEl.textContent = scene.name;
  storyEl.textContent = scene.story;
  hintEl.textContent = scene.hint;
}

function renderSceneList() {
  sceneListEl.innerHTML = "";
  SCENES.forEach((scene, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = `<span>${index + 1}. ${scene.name}</span><small>この場面へ</small>`;
    if (state !== "title" && index === sceneIndex) button.classList.add("current");
    button.addEventListener("click", () => loadScene(index));
    sceneListEl.appendChild(button);
  });
}

function showOverlay(mode) {
  state = mode;
  overlayEl.classList.remove("hidden");
  sceneListEl.classList.add("hidden");
  overlaySelectEl.classList.add("hidden");
  overlayNextEl.classList.remove("hidden");
  if (mode === "title") {
    overlayKickerEl.textContent = "猫の一日";
    overlayTitleEl.textContent = "机の上が、気になる。";
    overlayBodyEl.textContent = "落とすものだけを、机の右端から床へ。大事なものは、残しておく。";
    overlayNextEl.textContent = "はじめる";
    overlaySelectEl.classList.remove("hidden");
    overlaySelectEl.textContent = "場面を選ぶ";
  } else if (mode === "select") {
    overlayKickerEl.textContent = "場面";
    overlayTitleEl.textContent = "どの机にする？";
    overlayBodyEl.textContent = "好きな時間の場面から始められる。";
    overlayNextEl.classList.add("hidden");
    overlaySelectEl.classList.remove("hidden");
    overlaySelectEl.textContent = stateBeforeSelect === "play" || stateBeforeSelect === "fail" || stateBeforeSelect === "clear"
      ? "戻る"
      : "タイトルへ";
    sceneListEl.classList.remove("hidden");
    renderSceneList();
  } else if (mode === "clear") {
    const last = sceneIndex === SCENES.length - 1;
    overlayKickerEl.textContent = last ? "おやすみ" : "よくできた";
    overlayTitleEl.textContent = last ? "今日のしごとは終わり" : "床が、少し楽しくなった";
    overlayBodyEl.textContent = last
      ? "落とすものは落ちて、残すものは残った。猫は満足している。"
      : "次の時間の机が、まだ片付いていない。";
    overlayNextEl.textContent = last ? "もう一日" : "次へ";
    overlaySelectEl.classList.remove("hidden");
    overlaySelectEl.textContent = "場面を選ぶ";
  } else if (mode === "fail") {
    overlayKickerEl.textContent = "あっ";
    overlaySelectEl.classList.remove("hidden");
    overlaySelectEl.textContent = "場面を選ぶ";
    overlayNextEl.textContent = "やり直す";
    if (failReason === "pair") {
      overlayTitleEl.textContent = "片方だけではだめ";
      overlayBodyEl.textContent = "二つそろえて、右端から落とそう。";
    } else {
      overlayTitleEl.textContent = "それは落としちゃだめ";
      overlayBodyEl.textContent = "大事なものが床にいった。この場面からやり直そう。";
    }
  }
}

function openSceneSelect() {
  stateBeforeSelect = state;
  showOverlay("select");
}

function partnerOf(item) {
  if (item.partnerId == null) return null;
  return items.find((other) => other.id === item.partnerId) || null;
}

function clampItemToDesk(item) {
  if (item.fallen || item.heavy) return;
  item.x = Math.max(DESK.x + item.r, item.x);
  item.y = Math.max(DESK.y + item.r, Math.min(DESK.y + DESK.h - item.r, item.y));
}

function fellOffRight(item) {
  return item.x > DESK.x + DESK.w - 2;
}

function pushItem(item, dx, dy) {
  if (item.fallen || item.heavy) return;
  item.x += dx;
  item.y += dy;
}

function resolveCatItem(item, moveX, moveY) {
  if (item.fallen || item.attached) return;
  const dx = item.x - cat.x;
  const dy = item.y - cat.y;
  const dist = Math.hypot(dx, dy) || 0.001;
  const min = cat.r + item.r - 2;
  if (dist >= min) return;
  const nx = dx / dist;
  const ny = dy / dist;
  const overlap = min - dist;
  if (item.heavy) {
    cat.x -= nx * overlap;
    cat.y -= ny * overlap;
    return;
  }
  const beforeX = item.x;
  const beforeY = item.y;
  if (moveX || moveY) {
    item.x += moveX;
    item.y += moveY;
  } else {
    item.x += nx * overlap;
    item.y += ny * overlap;
  }
  const ndx = item.x - cat.x;
  const ndy = item.y - cat.y;
  const ndist = Math.hypot(ndx, ndy) || 0.001;
  if (ndist < min) {
    const push = min - ndist;
    item.x += (ndx / ndist) * push;
    item.y += (ndy / ndist) * push;
  }
  if (item.stuck) {
    const partner = partnerOf(item);
    if (partner && !partner.fallen) {
      partner.x += item.x - beforeX;
      partner.y += item.y - beforeY;
    }
  }
}

function stickPair(a, b) {
  if (!a.pair || a.pair !== b.pair || a.stuck || b.stuck) return;
  a.stuck = true;
  b.stuck = true;
  a.partnerId = b.id;
  b.partnerId = a.id;
}

function resolveItems() {
  for (let i = 0; i < items.length; i += 1) {
    for (let j = i + 1; j < items.length; j += 1) {
      const a = items[i];
      const b = items[j];
      if (a.fallen || b.fallen) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 0.001;
      const min = a.r + b.r;
      if (dist >= min) continue;
      stickPair(a, b);
      if (a.stuck && a.partnerId === b.id) continue;
      const nx = dx / dist;
      const ny = dy / dist;
      const overlap = (min - dist) / 2;
      if (!a.heavy) {
        a.x -= nx * overlap;
        a.y -= ny * overlap;
      }
      if (!b.heavy) {
        b.x += nx * overlap;
        b.y += ny * overlap;
      }
    }
  }
}

function bindPairs() {
  const seen = new Set();
  items.forEach((item) => {
    if (!item.stuck || item.fallen || seen.has(item.id)) return;
    const partner = partnerOf(item);
    if (!partner || partner.fallen) {
      item.stuck = false;
      return;
    }
    seen.add(item.id);
    seen.add(partner.id);
    const dx = partner.x - item.x;
    const dy = partner.y - item.y;
    const dist = Math.hypot(dx, dy) || 0.001;
    const target = item.r + partner.r - 2;
    const diff = dist - target;
    const nx = dx / dist;
    const ny = dy / dist;
    item.x += nx * diff * 0.5;
    item.y += ny * diff * 0.5;
    partner.x -= nx * diff * 0.5;
    partner.y -= ny * diff * 0.5;
  });
}

function attachSticky() {
  items.forEach((item) => {
    if (!item.sticky || item.attached || item.fallen) return;
    const dist = Math.hypot(item.x - cat.x, item.y - cat.y);
    if (dist <= cat.r + item.r + 1) {
      item.attached = true;
      item.ox = item.x - cat.x;
      item.oy = item.y - cat.y;
    }
  });
}

function followSticky() {
  items.forEach((item) => {
    if (!item.attached || item.fallen) return;
    item.x = cat.x + item.ox;
    item.y = cat.y + item.oy;
  });
}

function updateWind(dt) {
  const scene = SCENES[sceneIndex];
  if (!scene.wind) {
    windPower = 0;
    return;
  }
  windClock += dt;
  const cycle = windClock % 4.2;
  windPower = cycle > 2.8 ? Math.sin(((cycle - 2.8) / 1.4) * Math.PI) : 0;
  if (windPower <= 0) return;
  items.forEach((item) => {
    if (item.fallen || item.heavy || !item.windy) return;
    item.x += 120 * windPower * dt;
  });
}

function coastRolls(dt, before) {
  items.forEach((item, index) => {
    if (!item.roll || item.fallen) return;
    const dx = item.x - before[index].x;
    const dy = item.y - before[index].y;
    if (Math.hypot(dx, dy) > 0.25) {
      item.vx = dx / dt;
      item.vy = dy / dt;
      return;
    }
    item.x += item.vx * dt;
    item.y += item.vy * dt;
    const damp = Math.exp(-2.8 * dt);
    item.vx *= damp;
    item.vy *= damp;
    if (Math.hypot(item.vx, item.vy) < 8) {
      item.vx = 0;
      item.vy = 0;
    }
  });
}

function hexToRgb(hex) {
  const value = hex.replace("#", "");
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16),
  };
}

function mixHex(from, to, t) {
  const a = hexToRgb(from);
  const b = hexToRgb(to);
  const n = Math.max(0, Math.min(1, t));
  const ch = (x, y) => Math.round(x + (y - x) * n).toString(16).padStart(2, "0");
  return `#${ch(a.r, b.r)}${ch(a.g, b.g)}${ch(a.b, b.b)}`;
}

function shiftProgress(item) {
  if (!item.shift) return 0;
  return Math.max(0, Math.min(1, item.carryTime / item.shiftAt));
}

function refreshShift(item) {
  if (!item.shift) return;
  const done = item.carryTime >= item.shiftAt;
  item.target = item.shift === "toDrop" ? done : !done && item.startTarget;
  const t = shiftProgress(item);
  if (item.shift === "toDrop") {
    item.color = mixHex("#7fb3a6", "#e08a62", t);
  } else {
    item.color = mixHex("#e08a62", "#7fb3a6", t);
  }
}

function mustLeaveDesk(item) {
  if (item.shift === "toDrop") return true;
  return item.target;
}

function spawnPuff(x, y, color) {
  for (let i = 0; i < 10; i += 1) {
    particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 80,
      vy: (Math.random() - 0.8) * 80,
      life: 0.45,
      color,
    });
  }
}

function dropItem(item) {
  if (item.fallen) return;
  item.fallen = true;
  item.attached = false;
  item.vx = 80;
  spawnPuff(item.x, item.y, item.color);
}

function update(dt) {
  blink += dt;
  particles = particles.filter((p) => {
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    return p.life > 0;
  });

  items.forEach((item) => {
    if (!item.fallen) return;
    item.fall += dt;
    item.y += 220 * dt;
    item.x += item.vx * dt;
  });

  if (state !== "play") return;

  let mx = 0;
  let my = 0;
  if (keys.has("ArrowLeft") || keys.has("a") || keys.has("A")) mx -= 1;
  if (keys.has("ArrowRight") || keys.has("d") || keys.has("D")) mx += 1;
  if (keys.has("ArrowUp") || keys.has("w") || keys.has("W")) my -= 1;
  if (keys.has("ArrowDown") || keys.has("s") || keys.has("S")) my += 1;
  let moveX = 0;
  let moveY = 0;
  if (mx || my) {
    const len = Math.hypot(mx, my);
    mx /= len;
    my /= len;
    cat.facing = mx === 0 ? cat.facing : Math.sign(mx);
    moveX = mx * 170 * dt;
    moveY = my * 170 * dt;
    cat.x += moveX;
    cat.y += moveY;
  }

  cat.x = Math.max(DESK.x + 6, Math.min(DESK.x + DESK.w - 6, cat.x));
  cat.y = Math.max(DESK.y + 6, Math.min(DESK.y + DESK.h - 6, cat.y));

  const before = items.map((item) => ({ x: item.x, y: item.y }));
  attachSticky();
  followSticky();
  items.forEach((item) => resolveCatItem(item, moveX, moveY));
  resolveItems();
  items.forEach((item) => resolveCatItem(item, moveX, moveY));
  bindPairs();
  coastRolls(dt, before);
  updateWind(dt);
  items.forEach(clampItemToDesk);
  bindPairs();
  followSticky();

  items.forEach((item, index) => {
    if (item.fallen || !item.shift) return;
    const moved = Math.hypot(item.x - before[index].x, item.y - before[index].y);
    if (moved > 0.15) {
      item.carryTime += dt;
      refreshShift(item);
    }
  });

  items.forEach((item) => {
    if (item.fallen || item.heavy) return;
    const stickyDrop = item.attached && cat.x >= DESK.x + DESK.w - 8;
    if (!fellOffRight(item) && !stickyDrop) return;
    if (item.pair && !item.stuck) {
      dropItem(item);
      failReason = "pair";
      showOverlay("fail");
      return;
    }
    dropItem(item);
    if (item.stuck) {
      const partner = partnerOf(item);
      if (partner && !partner.fallen) dropItem(partner);
    }
    if (!item.target) {
      failReason = "keep";
      showOverlay("fail");
    }
  });

  const needed = items.filter(mustLeaveDesk);
  if (state === "play" && needed.length > 0 && needed.every((item) => item.fallen)) {
    showOverlay("clear");
  }
}

function drawDesk() {
  ctx.fillStyle = "#5a3b28";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#7a5236";
  ctx.fillRect(DESK.x - 18, DESK.y - 18, DESK.w + 36, DESK.h + 36);
  const wood = ctx.createLinearGradient(DESK.x, DESK.y, DESK.x, DESK.y + DESK.h);
  wood.addColorStop(0, "#c99562");
  wood.addColorStop(1, "#b07d4c");
  ctx.fillStyle = wood;
  ctx.fillRect(DESK.x, DESK.y, DESK.w, DESK.h);
  ctx.strokeStyle = "rgba(90, 52, 28, 0.18)";
  for (let y = DESK.y + 18; y < DESK.y + DESK.h; y += 28) {
    ctx.beginPath();
    ctx.moveTo(DESK.x, y);
    ctx.lineTo(DESK.x + DESK.w, y + 6);
    ctx.stroke();
  }
  ctx.fillStyle = "rgba(255, 236, 200, 0.12)";
  ctx.beginPath();
  ctx.ellipse(DESK.x + 180, DESK.y + 90, 120, 50, -0.3, 0, Math.PI * 2);
  ctx.fill();
  if (windPower > 0.05) {
    ctx.strokeStyle = `rgba(255, 248, 230, ${0.18 + windPower * 0.28})`;
    ctx.lineWidth = 2;
    for (let i = 0; i < 7; i += 1) {
      const y = DESK.y + 40 + i * 52;
      const x = DESK.x + 40 + ((windClock * 180 + i * 70) % (DESK.w - 80));
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 36 + windPower * 18, y - 4);
      ctx.stroke();
    }
  }
  ctx.fillStyle = "rgba(196, 92, 62, 0.16)";
  ctx.fillRect(DESK.x + DESK.w - 28, DESK.y, 28, DESK.h);
  ctx.fillStyle = "rgba(90, 42, 28, 0.55)";
  ctx.font = "13px 'Hiragino Sans', sans-serif";
  ctx.fillText("ここから落とす", DESK.x + DESK.w - 92, DESK.y + 22);
}

function drawPairs() {
  const seen = new Set();
  items.forEach((item) => {
    if (!item.pair || item.fallen || seen.has(item.id)) return;
    const partner = items.find((other) => other.pair === item.pair && other.id !== item.id);
    if (!partner || partner.fallen) return;
    seen.add(item.id);
    seen.add(partner.id);
    ctx.save();
    ctx.strokeStyle = item.stuck ? "rgba(196, 92, 62, 0.85)" : "rgba(140, 62, 42, 0.55)";
    ctx.lineWidth = item.stuck ? 3 : 2;
    ctx.setLineDash(item.stuck ? [] : [6, 6]);
    ctx.beginPath();
    ctx.moveTo(item.x, item.y);
    ctx.lineTo(partner.x, partner.y);
    ctx.stroke();
    ctx.restore();
  });
}

function drawItem(item) {
  ctx.save();
  ctx.translate(item.x, item.y);
  if (item.fallen) ctx.globalAlpha = Math.max(0, 1 - item.fall * 1.4);
  ctx.fillStyle = "rgba(60, 32, 16, 0.18)";
  ctx.beginPath();
  ctx.ellipse(3, item.r * 0.7, item.r * 0.8, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  if (item.kind === "saucer") {
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, item.r, item.r * 0.62, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#d7bba8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, item.r - 5, item.r * 0.38, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else if (item.kind === "tape") {
    ctx.fillStyle = item.color;
    ctx.fillRect(-item.r, -item.r * 0.7, item.r * 2, item.r * 1.4);
    ctx.strokeStyle = "rgba(120, 90, 40, 0.45)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-8, -4);
    ctx.lineTo(8, -4);
    ctx.moveTo(-8, 3);
    ctx.lineTo(8, 3);
    ctx.stroke();
  } else {
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.arc(0, 0, item.r, 0, Math.PI * 2);
    ctx.fill();
  }

  if (item.kind === "mug" || item.kind === "cup") {
    ctx.strokeStyle = item.kind === "cup" ? "#c9a090" : "#9bb0ba";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(item.r - 2, 0, 8, -0.8, 0.8);
    ctx.stroke();
  }
  if (item.kind === "plant") {
    ctx.fillStyle = "#3f6d3a";
    ctx.beginPath();
    ctx.ellipse(-6, -10, 8, 12, -0.5, 0, Math.PI * 2);
    ctx.ellipse(7, -12, 8, 13, 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  if (item.kind === "yarn") {
    ctx.strokeStyle = "#f0c2c2";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0.2, 2.4);
    ctx.stroke();
  }
  if (item.kind === "laptop") {
    ctx.fillStyle = "#5c6168";
    ctx.fillRect(-22, -16, 44, 28);
    ctx.fillStyle = "#9fd0e6";
    ctx.fillRect(-18, -12, 36, 18);
  }
  if (item.kind === "bowl") {
    ctx.fillStyle = "#f2a65a";
    ctx.beginPath();
    ctx.ellipse(0, 2, 8, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  if (item.kind === "glasses") {
    ctx.strokeStyle = "#4d5a52";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-6, 0, 6, 0, Math.PI * 2);
    ctx.arc(6, 0, 6, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (item.kind === "bell") {
    ctx.fillStyle = "#f0d27a";
    ctx.beginPath();
    ctx.arc(0, 4, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  if (item.kind === "candy") {
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.fillRect(-10, -3, 20, 6);
  }
  if (item.kind === "marble") {
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.beginPath();
    ctx.arc(-4, -4, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  if (item.shift) {
    ctx.strokeStyle = "rgba(43, 33, 24, 0.28)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, item.r + 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = item.target ? DROP_MARK : KEEP_MARK;
    ctx.beginPath();
    ctx.arc(0, 0, item.r + 5, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * shiftProgress(item));
    ctx.stroke();
  }
  if (item.pair) {
    ctx.strokeStyle = item.stuck ? DROP_MARK : "rgba(196, 92, 62, 0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, item.r + 4, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (item.attached) {
    ctx.strokeStyle = "rgba(90, 70, 30, 0.55)";
    ctx.lineWidth = 2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(0, 0, item.r + 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.fillStyle = item.shift
    ? mixHex(item.startTarget ? DROP_MARK : KEEP_MARK, item.startTarget ? KEEP_MARK : DROP_MARK, shiftProgress(item))
    : item.target
      ? DROP_MARK
      : KEEP_MARK;
  ctx.beginPath();
  ctx.arc(item.r - 4, -item.r + 4, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCat() {
  ctx.save();
  ctx.translate(cat.x, cat.y);
  ctx.scale(cat.facing, 1);
  ctx.fillStyle = "rgba(60, 32, 16, 0.2)";
  ctx.beginPath();
  ctx.ellipse(2, 16, 16, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#d9844a";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-14, 4);
  ctx.quadraticCurveTo(-28, -10, -18, -18);
  ctx.stroke();

  ctx.fillStyle = "#e8a05a";
  ctx.beginPath();
  ctx.ellipse(0, 4, 16, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(8, -8, 12, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#e8a05a";
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(4, -26);
  ctx.lineTo(10, -14);
  ctx.moveTo(12, -14);
  ctx.lineTo(18, -25);
  ctx.lineTo(20, -12);
  ctx.fill();

  const eyeOpen = blink % 3.2 > 0.12;
  ctx.fillStyle = "#2b2118";
  if (eyeOpen) {
    ctx.beginPath();
    ctx.ellipse(6, -9, 1.8, 2.4, 0, 0, Math.PI * 2);
    ctx.ellipse(13, -9, 1.8, 2.4, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillRect(4, -9, 5, 1.5);
    ctx.fillRect(11, -9, 5, 1.5);
  }
  ctx.fillStyle = "#c45c3e";
  ctx.beginPath();
  ctx.arc(16, -5, 1.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function draw() {
  drawDesk();
  drawPairs();
  items
    .slice()
    .sort((a, b) => a.y - b.y)
    .forEach(drawItem);
  if (cat) drawCat();
  else {
    ctx.fillStyle = "rgba(43, 33, 24, 0.28)";
    ctx.font = "20px 'Hiragino Mincho ProN', serif";
    ctx.fillText("はじめると、猫が机にのぼる", DESK.x + 210, DESK.y + 220);
  }
  particles.forEach((p) => {
    ctx.globalAlpha = Math.max(0, p.life * 2);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  });
}

function loop(time) {
  const dt = Math.min(0.033, (time - lastTime) / 1000 || 0.016);
  lastTime = time;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

window.addEventListener("keydown", (event) => {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) {
    event.preventDefault();
  }
  keys.add(event.key);
  if ((event.key === "r" || event.key === "R") && state === "play") loadScene(sceneIndex);
});

window.addEventListener("keyup", (event) => {
  keys.delete(event.key);
});

document.getElementById("reset").addEventListener("click", () => {
  if (state !== "play" && state !== "fail") return;
  loadScene(sceneIndex);
});

openSelectEl.addEventListener("click", () => {
  if (state === "title") openSceneSelect();
  else if (state === "play" || state === "fail" || state === "clear") openSceneSelect();
});

overlaySelectEl.addEventListener("click", () => {
  if (state === "title") {
    openSceneSelect();
    return;
  }
  if (state !== "select") {
    openSceneSelect();
    return;
  }
  if (stateBeforeSelect === "play") {
    state = "play";
    overlayEl.classList.add("hidden");
    return;
  }
  if (stateBeforeSelect === "fail" || stateBeforeSelect === "clear") {
    showOverlay(stateBeforeSelect);
    return;
  }
  showOverlay("title");
});

overlayNextEl.addEventListener("click", () => {
  if (state === "title") loadScene(0);
  else if (state === "fail") loadScene(sceneIndex);
  else if (sceneIndex === SCENES.length - 1) showOverlay("title");
  else loadScene(sceneIndex + 1);
});

sceneTotalEl.textContent = String(SCENES.length);
showOverlay("title");
requestAnimationFrame(loop);
