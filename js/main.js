import { createEngine } from './engine.js';
import station01 from './stations/station01-crater.js';
import station02 from './stations/station02-sunspot.js';
import station03 from './stations/station03-seasons.js';
import station04 from './stations/station04-moon.js';
import station05 from './stations/station05-waves.js';

// ============================================================================
// รายชื่อทั้ง 5 ฐาน (เมื่อสร้างไฟล์ฐานใหม่เสร็จ แค่นำ import มาแทนที่ Placeholder)
// ============================================================================
function makePlaceholder(num, code, shortName, title, subtitle, color, colorDark, softBg) {
  return {
    id: `station0${num}`,
    num,
    code,
    shortName,
    title,
    subtitle,
    color,
    colorDark,
    softBg,
    ready: false,
    scenes: [
      {
        time: '00–05 น.',
        title: '1. เปิดคดี & ครูสาธิต',
        sub: 'กำลังเตรียมสร้างฉาก 32-Bit',
        do: {
          tag: '🛠️ กำลังพัฒนาฐานนี้',
          title: `${title} — กำลังสร้างฉากแอนิเมชัน`,
          body: 'ฐานนี้เชื่อมต่อเข้าสู่ระบบเมนูเรียบร้อยแล้วครับ เมื่อสร้างไฟล์โมดูลของฐานนี้เสร็จ ฉากทั้ง 3 ช่วงเวลา (00–05 / 05–25 / 25–30 น.) จะแสดงผลที่นี่ทันที',
          tip: '💡 ตอนนี้สามารถกดทดสอบดูตัวอย่างฉบับสมบูรณ์ได้ที่ปุ่ม “ฐาน 3 ฤดูกาล” ด้านบนครับ'
        },
        dont: {
          tag: '🛠️ กำลังพัฒนาฐานนี้',
          title: `${title} — โหมดพลาดบ่อยกำลังมา`,
          body: 'โหมดเปรียบเทียบจุดพลาดบ่อย (DON’T) ของฐานนี้จะถูกเพิ่มเข้ามาพร้อมไฟล์โมดูลของฐานครับ',
          tip: '💡 ลองสลับไปดูโหมดทำถูก/พลาดบ่อยที่ “ฐาน 3 ฤดูกาล” ก่อนได้เลย'
        }
      }
    ],
    render(eng, _sceneIdx, progress) {
      eng.drawComingSoon(this, progress);
    }
  };
}

const STATIONS = [
  station01, // ✓ ฐานที่ 1 พร้อมใช้งานแล้ว!
  station02, // ✓ ฐานที่ 2 พร้อมใช้งานแล้ว!
  station03, // ✓ ฐานที่ 3 พร้อมใช้งานแล้ว!
  station04, // ✓ ฐานที่ 4 พร้อมใช้งานแล้ว!
  station05, // ✓ ฐานที่ 5 พร้อมใช้งานแล้ว!
];

// ============================================================================
// App State & DOM References
// ============================================================================
const eng = createEngine(document.getElementById('stage'));

let activeStationIdx = 2; // เปิดเริ่มที่ฐานที่ 3 ที่สร้างเสร็จแล้ว
let sceneIdx = 0;
let isWrongMode = false;
let isPlaying = true;
let speed = 1;
let t = 0;
const SCENE_DURATION = 10.5;
let lastTime = performance.now();

const stationBar = document.getElementById('stationBar');
const bannerCode = document.getElementById('bannerCode');
const bannerTitle = document.getElementById('bannerTitle');
const bannerSub = document.getElementById('bannerSub');
const sceneTabsEl = document.getElementById('sceneTabs');
const stageWrap = document.getElementById('stageWrap');

const btnDo = document.getElementById('btnDo');
const btnDont = document.getElementById('btnDont');
const btnPlay = document.getElementById('btnPlay');
const btnPrev = document.getElementById('btnPrev');
const btnNext = document.getElementById('btnNext');
const scrubber = document.getElementById('scrubber');
const speedBtns = document.querySelectorAll('.speed-btn');

const guideCard = document.getElementById('guideCard');
const guideTitle = document.getElementById('guideTitle');
const guideTag = document.getElementById('guideTag');
const guideBody = document.getElementById('guideBody');
const guideTip = document.getElementById('guideTip');

// ============================================================================
// Render UI Components
// ============================================================================
function renderStationBar() {
  stationBar.innerHTML = '';
  STATIONS.forEach((st, idx) => {
    const btn = document.createElement('button');
    btn.className = 'station-pill' + (idx === activeStationIdx ? ' active' : '');
    btn.style.setProperty('--pill-color', st.color);
    btn.style.setProperty('--pill-dark', st.colorDark);
    btn.style.setProperty('--pill-soft', st.softBg);
    btn.innerHTML = `
      <div class="st-top">
        <span class="st-num">ฐาน ${st.num}</span>
        <span class="st-status ${st.ready ? 'ready' : ''}">${st.ready ? '✓ พร้อม' : 'รอสร้าง'}</span>
      </div>
      <span class="st-name">${st.shortName}</span>
    `;
    btn.addEventListener('click', () => {
      activeStationIdx = idx;
      sceneIdx = 0;
      t = 0;
      syncAll();
    });
    stationBar.appendChild(btn);
  });
}

function renderSceneTabs(station) {
  sceneTabsEl.innerHTML = '';
  station.scenes.forEach((sc, idx) => {
    const btn = document.createElement('button');
    btn.className = 'scene-tab' + (idx === sceneIdx ? ' active' : '');
    btn.innerHTML = `
      <span class="time">${sc.time}</span>
      <span class="title">${sc.title}</span>
      <span class="sub">${sc.sub}</span>
    `;
    btn.addEventListener('click', () => {
      sceneIdx = idx;
      t = 0;
      syncAll();
    });
    sceneTabsEl.appendChild(btn);
  });
}

function syncAll() {
  const st = STATIONS[activeStationIdx];
  if (sceneIdx >= st.scenes.length) sceneIdx = 0;

  // Apply active station theme color to CSS variables
  document.documentElement.style.setProperty('--theme', st.color);
  document.documentElement.style.setProperty('--theme-dark', st.colorDark);
  document.documentElement.style.setProperty('--theme-soft', st.softBg);

  bannerCode.textContent = st.code;
  bannerTitle.textContent = st.title;
  bannerSub.textContent = st.subtitle;

  renderStationBar();
  renderSceneTabs(st);

  // Sync Mode Toggle
  btnDo.className = 'mode-btn' + (!isWrongMode ? ' active-do' : '');
  btnDont.className = 'mode-btn' + (isWrongMode ? ' active-dont' : '');
  stageWrap.className = 'stage-wrap' + (isWrongMode ? ' mode-dont' : '');

  // Sync Teacher Guide Box
  const sc = st.scenes[sceneIdx];
  const info = isWrongMode ? sc.dont : sc.do;
  guideCard.className = 'guide-card' + (isWrongMode ? ' dont' : '');
  guideTag.textContent = info.tag;
  guideTitle.textContent = info.title;
  guideBody.textContent = info.body;
  guideTip.textContent = info.tip;

  btnPlay.textContent = isPlaying ? '⏸ หยุดชั่วคราว' : '▶ เล่นต่อ';
}

// ============================================================================
// Controls & Keyboard Shortcuts
// ============================================================================
btnDo.addEventListener('click', () => { isWrongMode = false; syncAll(); });
btnDont.addEventListener('click', () => { isWrongMode = true; syncAll(); });

btnPlay.addEventListener('click', () => {
  isPlaying = !isPlaying;
  syncAll();
});

btnPrev.addEventListener('click', () => {
  const len = STATIONS[activeStationIdx].scenes.length;
  sceneIdx = (sceneIdx + len - 1) % len;
  t = 0;
  syncAll();
});

btnNext.addEventListener('click', () => {
  const len = STATIONS[activeStationIdx].scenes.length;
  sceneIdx = (sceneIdx + 1) % len;
  t = 0;
  syncAll();
});

scrubber.addEventListener('input', () => {
  t = Number(scrubber.value) / 1000;
});

speedBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    speed = Number(btn.dataset.speed);
    speedBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;
  if (e.code === 'Space') {
    e.preventDefault();
    isPlaying = !isPlaying;
    syncAll();
  } else if (e.code === 'ArrowRight') {
    btnNext.click();
  } else if (e.code === 'ArrowLeft') {
    btnPrev.click();
  } else if (e.key.toLowerCase() === 'm') {
    isWrongMode = !isWrongMode;
    syncAll();
  }
});

// ============================================================================
// Main Animation Loop
// ============================================================================
function tick(now) {
  const dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;

  if (isPlaying) {
    t = (t + (dt * speed) / SCENE_DURATION) % 1;
    scrubber.value = Math.round(t * 1000);
  }

  const st = STATIONS[activeStationIdx];
  st.render(eng, sceneIdx, t, isWrongMode);

  requestAnimationFrame(tick);
}

syncAll();
requestAnimationFrame(tick);