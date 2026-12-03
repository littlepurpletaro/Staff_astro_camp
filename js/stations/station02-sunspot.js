// ============================================================================
// ฐานที่ 2 : ส่องดวงอาทิตย์ เทียบขนาดจุดดับกับโลก & ถ่ายรูป (ฉบับผ่อนคลาย 30 นาที)
// ============================================================================
export default {
  id: 'station02',
  num: 2,
  code: 'SOLAR-02',
  shortName: 'จุดดวงอาทิตย์',
  title: 'ฐานที่ 2 : ส่องจุดบนดวงอาทิตย์ เทียบขนาดโลก & ถ่ายรูป (30 นาที)',
  subtitle: 'ฐานผ่อนคลาย — ส่องผ่านแผ่นกรองแสงปลอดภัย วัดเทียบขนาดจุดดับกับโลก แล้วถ่ายรูปดวงอาทิตย์จริง!',
  color: '#f59e0b',
  colorDark: '#b45309',
  softBg: '#fffbeb',
  ready: true,

  scenes: [
    {
      time: '00–06 น. • กลางแจ้ง/เต็นท์',
      title: '1. เช็กแผ่นกรอง & เล็งจากเงา',
      sub: 'ยึดแผ่นกรองแสงหน้ากล้อง + ปิดกล้องเล็ง + เล็งด้วยเงาบนพื้น',
      do: {
        tag: '✓ วิธีตั้งกล้องที่ปลอดภัย 100% (00–06 น.)',
        title: 'ยึดแผ่นกรองแสงหน้ากล้องให้แน่น ถอด/ปิดฝากล้องเล็ง แล้วเล็งจาก “เงาบนพื้น”',
        body: 'ก่อนเริ่มให้ครูตรวจแผ่นกรองแสงสุริยะ (Solar Filter) ว่าไม่มีรูรั่วและติดเทปยึดขอบหน้ากล้องแน่นหนา พร้อมถอดหรือปิดฝากล้องเล็ง (Finder Scope) ทุกตัว จากนั้นสาธิตวิธีหันกล้องหาดวงอาทิตย์โดยดูจาก “เงาของลำกล้องบนพื้น” ให้หดกลมเล็กที่สุด ไม่ต้องเอาตาไปจ้องเล็งตรงๆ',
        tip: '💡 คำพูดแนะนำของครู: “กฎเหล็กฐานนี้มีข้อเดียวครับ — ห้ามมองดวงอาทิตย์ตรงๆ เด็ดขาด แต่ถ้ามีแผ่นกรองแสงมาตรฐานติดแน่นแบบนี้ เราดูได้สบายตาและปลอดภัย 100%!”'
      },
      dont: {
        tag: '✗ จุดอันตรายห้ามพลาด — ระวัง!',
        title: 'ลืมปิดฝากล้องเล็ง (Finder Scope) หรือแผ่นกรองแสงหลวมไม่ติดเทป',
        body: 'อุบัติเหตุที่อันตรายที่สุดในการส่องดวงอาทิตย์คือการ “ลืมถอดหรือปิดฝากล้องเล็ง” เพราะเด็กมักชินกับการก้มมองกล้องเล็งตัวเล็ก ซึ่งไม่มีแผ่นกรองแสงติดอยู่ ทำให้แสงแดดรวมจุดเผาเรตินาหรือมือที่บังอยู่ได้ในเสี้ยววินาที',
        tip: '🛠️ วิธีแก้: ถอดกล้องเล็งออกเก็บไว้ในกล่องเลยก่อนเริ่มค่าย และแปะเทปกาวล็อกขอบแผ่นกรองแสงหน้ากล้องทุกตัวป้องกันลมพัดหลุด'
      }
    },
    {
      time: '06–18 น. • ส่อง & วัดขนาด',
      title: '2. ส่องดู & เทียบขนาดกับโลก',
      sub: 'ดวงอาทิตย์กว้าง 109 โลก — จุดดำเล็กๆ ที่เห็นใหญ่เท่าโลกกี่ใบ?',
      do: {
        tag: '✓ วิธีทำกิจกรรมแบบผ่อนคลาย (06–18 น.)',
        title: 'เวียนส่องทีละคน (หรือดูฉากรับภาพ) แล้วเทียบขนาดจุดดับกับโลกด้วยสเกลอย่างง่าย',
        body: 'ตัดการคำนวณเลขยากๆ ออกให้เด็กได้พักสมอง! แค่ให้สังเกตจุดดำบนจานดวงอาทิตย์จริง (หรือวาดวงลงแผ่นวงกลมฉากรับภาพ) แล้วเทียบสัดส่วนง่ายๆ ว่า “จานดวงอาทิตย์ทั้งดวงกว้างเท่าโลก 109 ใบ” เด็กจะวัดและเทียบได้ทันทีว่าจุดดำจิ๋วๆ ที่เห็น จริงๆ ใหญ่กว่าโลกทั้งใบ 1–3 ใบเลยทีเดียว',
        tip: '💡 คำพูดแนะนำของครู: “เห็นจุดดำเล็กเท่ารอยดินสอตรงนั้นไหมครับ? ลองเทียบสัดส่วนดูสิ — โลกทั้งใบของเราเล็กกว่าจุดดำนั้นอีกนะ!”'
      },
      dont: {
        tag: '✗ จุดพลาดบ่อยหน้างาน — ระวัง!',
        title: 'ปล่อยเด็กมุงเบียดจนเดินเตะขาตั้งกล้อง — ดวงอาทิตย์หลุดเฟรมตลอดรอบ',
        body: 'ถ้าไม่ตีเส้นหรือวางกรวยกันระยะรอบขาตั้งกล้อง เด็กที่ตื่นเต้นจะเข้ามามุงชิดจนเท้าไปชนขาตั้งหรือมือไปจับลำกล้อง ทำให้ดวงอาทิตย์หลุดออกจากจอ ครูต้องเสียเวลาไล่เล็งใหม่วนไปเรื่อยๆ จนเด็กกลุ่มหลังไม่ได้ดู',
        tip: '🛠️ วิธีแก้: ย้ำกติกา “ตาดู มือไขว้หลัง เท้าห้ามแตะขาตั้ง” และให้เข้าแถวเวียนดูทีละคนแบบสบายๆ ใต้ร่มเต็นท์'
      }
    },
    {
      time: '18–30 น. • ฟรีไทม์ถ่ายรูป',
      title: '3. ถ่ายรูปดวงอาทิตย์เป็นที่ระลึก',
      sub: 'ต่อแถวเอามือถือจ่อเลนส์ตา (หรือใช้ตัวยึดมือถือ) แชะรูปกลับบ้าน',
      do: {
        tag: '✓ ช่วงเวลาผ่อนคลายที่เด็กชอบที่สุด (18–30 น.)',
        title: 'ทำใบงานเสร็จแล้วให้ต่อแถวใช้มือถือถ่ายรูปดวงอาทิตย์จริงผ่านเลนส์ตาเก็บไว้เลย!',
        body: 'เมื่อวัดขนาดจุดดับเทียบกับโลกเสร็จ ครูเปิดช่วงโบนัสพักผ่อน 10–12 นาที ให้เด็กเข้าคิวเอามือถือแนบเลนส์ตา (แนะนำติดตัวยึดมือถือไว้กับเลนส์ตา 1 กล้องจะถ่ายไวมาก) กดโฟกัสแตะหน้าจอลดแสงลงนิดหน่อย จะได้รูปดวงอาทิตย์สีทองเห็นจุดดับชัดๆ กลับไปอวดเพื่อนได้เลย',
        tip: '💡 ทริคถ่ายรูปไวไม่คิวยาว: ใช้กล้อง 1 ตัวติดตัวยึดมือถือรอไว้ หรือให้ตัวแทนกลุ่มถ่ายแล้วแชร์ AirDrop/LINE เข้ากลุ่ม จะได้ครบทุกคนใน 10 นาทีสบายๆ'
      },
      dont: {
        tag: '✗ จุดพลาดบ่อยหน้างาน — ระวัง!',
        title: 'ปล่อยเด็กยื่นมือถือแย่งกันกดชนเลนส์ตา + ตากแดดจัดโดยไม่สลับเข้าร่ม',
        body: 'เวลาถ่ายรูปผ่านเลนส์ตาโดยไม่มีคิว เด็กมักเผลอดันมือถือชนเลนส์ตาแรงๆ จนปุ่มโฟกัสเคลื่อนหรือกล้องหันหนีดวงอาทิตย์ รูปที่ได้จะมืดดำไม่มีอะไรเลย แถมถ้าปล่อยเด็กยืนรอตากแดดจ้ากลางแจ้งนานเกินไปจะเหนื่อยล้าก่อนไปฐานถัดไป',
        tip: '🛠️ วิธีแก้: กางเต็นท์/จัดจุดพักในร่มใกล้กล้อง ให้เด็กที่รอคิวนั่งพักดื่มน้ำและเติมใบงานในร่ม เรียกออกมาถ่ายทีละ 2–3 คน'
      }
    }
  ],

  render(eng, sceneIdx, progress, wrong) {
    if (sceneIdx === 0) renderScene1(eng, progress, wrong);
    else if (sceneIdx === 1) renderScene2(eng, progress, wrong);
    else renderScene3(eng, progress, wrong);
  }
};

// ---------------------------------------------------------------------------
// ฉากหลังสนามโรงเรียนแดดสดใส + ร่มเงาเต็นท์ (สไตล์เกม GBA/Stardew)
// ---------------------------------------------------------------------------
function drawSunnyCourtyard(eng, progress) {
  const { PW, PH, pxRect, pxBox, pxCircle } = eng;

  // Bright cheerful blue sky gradient bands
  pxRect(0, 0, PW, 54, '#38bdf8');
  pxRect(0, 54, PW, 54, '#7dd3fc');
  pxRect(0, 108, PW, 46, '#bae6fd');

  // Radiant Pixel Sun in top-left sky
  const sunPulse = Math.sin(progress * Math.PI * 6) * 2;
  pxCircle(64, 48, 28 + sunPulse, 'rgba(254, 240, 138, 0.28)');
  pxCircle(64, 48, 18, '#fbbf24');
  pxCircle(64, 48, 13, '#fef08a');
  pxCircle(60, 44, 5, '#ffffff');

  // Drifting fluffy pixel clouds
  const cOff = (progress * 32) % 120;
  drawCloud(eng, 160 + cOff * 0.5, 34);
  drawCloud(eng, 320 + cOff * 0.35, 48);

  // Distant cute school building & green treeline
  pxRect(0, 134, PW, 22, '#4ade80');
  for (let tx = 14; tx < PW; tx += 36) {
    pxCircle(tx, 134, 14, '#22c55e');
    pxCircle(tx - 4, 130, 6, '#86efac');
  }

  // Sunny Courtyard & Grass Lawn
  pxRect(0, 154, PW, 36, '#86efac');
  pxRect(0, 182, PW, PH - 182, '#fef3c7'); // Bright warm stone courtyard
  pxRect(0, 182, PW, 3, '#fde68a');
  for (let gx = 0; gx < PW; gx += 40) {
    pxRect(gx, 185, 1, PH - 185, '#f5deb3');
  }
}

function drawCloud(eng, x, y) {
  const { pxCircle, pxRect } = eng;
  pxCircle(x, y, 8, '#ffffff');
  pxCircle(x + 10, y - 3, 10, '#ffffff');
  pxCircle(x + 22, y, 8, '#ffffff');
  pxRect(x - 6, y, 34, 8, '#ffffff');
  pxRect(x - 4, y + 6, 30, 2, '#e0f2fe');
}

// Reusable 32-bit Refracting Telescope on Tripod
function drawTelescope(eng, cx, cy, opts = {}) {
  const {
    angle = 0.56, // tilted up-left toward Sun
    hasFilter = true,
    finderUncapped = false,
    wobble = 0
  } = opts;
  const { pCtx, pxRect, pxBox, pxCircle, pxLine } = eng;

  const ang = angle + wobble;

  // Tripod legs
  pxLine(cx, cy, cx - 26, cy + 56, '#475569', 3);
  pxLine(cx, cy, cx + 26, cy + 56, '#475569', 3);
  pxLine(cx, cy, cx, cy + 58, '#334155', 3);
  // Accessory tray on tripod
  pxRect(cx - 12, cy + 32, 24, 3, '#64748b');
  // Equatorial / Alt-Az mount head
  pxCircle(cx, cy, 6, '#334155');
  pxCircle(cx, cy, 3, '#94a3b8');

  // Optical Tube Assembly (rotated)
  pCtx.save();
  pCtx.translate(Math.round(cx), Math.round(cy - 6));
  pCtx.rotate(ang);

  // Main white telescope tube (front is left, eyepiece is right)
  pxBox(-34, -8, 64, 16, '#f8fafc', '#1e293b', '#ffffff', '#cbd5e1');
  pxRect(-26, -7, 8, 14, '#f59e0b'); // Gold accent ring

  // Eyepiece diagonal & eyepiece on right (back end)
  pxBox(30, -4, 10, 8, '#334155', '#0f172a');
  pxBox(36, -12, 7, 10, '#1e293b', '#0f172a', '#64748b');

  // Front Solar Filter Cap (Shiny silver-gold safe filter!)
  if (hasFilter) {
    pxBox(-42, -10, 10, 20, '#e2e8f0', '#0f172a', '#ffffff', '#94a3b8');
    pxRect(-36, -9, 3, 18, '#fbbf24'); // Safety tape strap!
  } else {
    // Open bare glass lens (DANGEROUS!)
    pxBox(-38, -9, 5, 18, '#38bdf8', '#dc2626');
  }

  // Finder Scope on top
  if (finderUncapped) {
    // Uncapped finder scope (DANGER in DON'T mode!)
    pxRect(4, -15, 2, 7, '#475569');
    pxRect(18, -15, 2, 7, '#475569');
    pxBox(-2, -20, 28, 6, '#334155', '#dc2626');
    // Dangerous scorching beam exiting finder eyepiece!
    pxLine(26, -17, 46, -17, '#ef4444', 3);
    pxLine(26, -17, 46, -17, '#fef08a', 1);
  }
  pCtx.restore();
}

// ---------------------------------------------------------------------------
// ฉาก 1 : เช็กแผ่นกรองแสงหน้ากล้อง + เล็งดวงอาทิตย์จากเงาบนพื้น (00–06 น.)
// ---------------------------------------------------------------------------
function renderScene1(eng, progress, wrong) {
  const { pCtx, pxRect, pxBox, pxCircle, pxLine, drawSparkle, drawWarningIcon, drawCharacter, blit, drawBadge, drawTopHUD } = eng;

  drawSunnyCourtyard(eng, progress);

  // Cute canopy tent on far right (shade zone for students)
  pxRect(350, 124, 118, 12, '#f59e0b');
  pxRect(350, 134, 118, 4, '#b45309');
  pxRect(356, 136, 4, 82, '#94a3b8');
  pxRect(458, 136, 4, 82, '#94a3b8');
  pCtx.fillStyle = 'rgba(15, 23, 42, 0.14)';
  pCtx.fillRect(354, 190, 110, 48);

  // Sunlight diagonal beams coming from top-left Sun
  for (let i = 0; i < 4; i++) {
    pxLine(82 + i * 12, 66 + i * 4, 174 + i * 10, 142 + i * 5, 'rgba(254, 240, 138, 0.35)', 2);
  }

  // Telescope alignment animation in DO: slight sweep until shadow becomes a compact circle!
  const alignFrac = Math.min(1, progress / 0.55);
  const alignEase = alignFrac * alignFrac * (3 - 2 * alignFrac);
  const scopeAngle = wrong ? 0.56 : (0.28 + 0.28 * alignEase);

  const scopeX = 212, scopeY = 178;

  // Ground Shadow of Telescope Tube (Key alignment trick in DO mode!)
  if (!wrong) {
    const shW = Math.round(44 - 30 * alignEase); // shrinks from long bar -> neat round dot!
    const shX = 248 + Math.round(14 * (1 - alignEase));
    const shY = 236;
    pCtx.fillStyle = 'rgba(30, 41, 59, 0.36)';
    pCtx.beginPath();
    pCtx.ellipse(shX, shY, shW, 8, 0, 0, Math.PI * 2);
    pCtx.fill();

    if (alignEase > 0.88) {
      pCtx.strokeStyle = '#10b981';
      pCtx.lineWidth = 2;
      pCtx.beginPath();
      pCtx.arc(shX, shY, 16, 0, Math.PI * 2);
      pCtx.stroke();
      drawSparkle(shX + 14, shY - 12, progress * Math.PI * 10, '#10b981', 1.0);
    }
  }

  // Draw Telescope
  drawTelescope(eng, scopeX, scopeY, {
    angle: scopeAngle,
    hasFilter: true,
    finderUncapped: wrong
  });

  if (!wrong) {
    // Teacher standing safely beside scope looking down at the GROUND SHADOW!
    drawCharacter(278, 224, {
      shirt: '#f59e0b', shirtDark: '#b45309', shirtLight: '#fde68a',
      scale: 1.12, facing: -1, armRaise: 0.45, glasses: true, lanyard: true, happy: true
    });
    // Sparkle on shiny solar filter & taped rim
    drawSparkle(172, 148, progress * Math.PI * 10, '#fde047', 1.1);

    // Relaxed students waiting in shade under tent
    drawCharacter(390, 228, { shirt: '#ec4899', shirtDark: '#be185d', shirtLight: '#fbcfe8', scale: 0.96, facing: -1, happy: true });
    drawCharacter(432, 232, { shirt: '#38bdf8', shirtDark: '#0369a1', shirtLight: '#bae6fd', scale: 0.96, facing: -1, happy: true });
  } else {
    // DON'T: Student leaning right up to uncapped finder scope! Smoke & Warning!
    drawCharacter(268, 224, {
      shirt: '#ec4899', shirtDark: '#be185d', shirtLight: '#fbcfe8',
      scale: 1.05, facing: -1, armRaise: 0.3, confused: true, sweat: true
    });
    // Smoke puffs near uncapped finder
    const puff = (progress * 18) % 12;
    pxCircle(244, 152 - puff, 5, 'rgba(239, 68, 68, 0.55)');
    pxCircle(248, 144 - puff, 4, 'rgba(100, 116, 139, 0.6)');
    drawWarningIcon(232, 132, progress * Math.PI * 2);

    // Teacher rushing over in panic
    drawCharacter(356 - progress * 25, 226, {
      shirt: '#f59e0b', shirtDark: '#b45309', shirtLight: '#fde68a',
      scale: 1.12, facing: -1, walkPhase: progress * 50, armRaise: 1.0, glasses: true, lanyard: true, sweat: true
    });
  }

  blit();

  // Crisp High-Res Thai Callouts
  if (!wrong) {
    drawBadge(318, 252, '✓ ติดแผ่นกรองแสง + เทปล็อกแน่น', { bg: '#059669', border: '#a7f3d0', fontSize: 14.5 });
    drawBadge(450, 174, '✓ ถอดกล้องเล็งออกแล้ว!', { bg: '#0284c7', border: '#bae6fd', fontSize: 14 });
    drawBadge(526, 502, alignEase > 0.85 ? '✓ เงากล้องหดกลมเล็กสุด = เล็งตรงดวงอาทิตย์แล้ว!' : 'ดูเงากล้องบนพื้นค่อยๆ หดเล็กลง...', {
      bg: alignEase > 0.85 ? '#059669' : '#1e3a8a',
      border: '#fde047',
      fontSize: 15
    });
    drawBadge(822, 294, 'จุดพักร่มเงา', { bg: '#b45309', border: '#fde68a', fontSize: 13.5 });
  } else {
    drawBadge(464, 212, '✗ อันตราย! ลืมถอด/ปิดฝากล้องเล็ง (ไม่มีแผ่นกรองแสง!)', {
      bg: '#dc2626', border: '#fecaca', fontSize: 15.5
    });
    drawBadge(550, 502, '✗ แสงอาทิตย์รวมจุดผ่านกล้องเล็งทำอันตรายดวงตาได้ทันที!', {
      bg: '#991b1b', border: '#fca5a5', fontSize: 15
    });
  }

  drawTopHUD('ฐาน 2 • ฉาก 1/3 : เช็กแผ่นกรอง & เล็งจากเงากล้อง (00–06 น.)', wrong);
}

// ---------------------------------------------------------------------------
// ฉาก 2 : ส่องดูจุดดับ & เทียบขนาดกับโลก (ดวงอาทิตย์ = 109 โลก) (06–18 น.)
// ---------------------------------------------------------------------------
function renderScene2(eng, progress, wrong) {
  const { pCtx, pxRect, pxBox, pxCircle, pxLine, drawSparkle, drawWarningIcon, drawCharacter, blit, drawBadge, drawTopHUD } = eng;

  drawSunnyCourtyard(eng, progress);

  const scopeX = 114, scopeY = 178;
  const wobble = wrong ? Math.sin(progress * Math.PI * 18) * 0.14 : 0;

  // Safety ring painted/cones around tripod in DO
  if (!wrong) {
    pCtx.strokeStyle = '#10b981';
    pCtx.lineWidth = 2;
    pCtx.setLineDash([4, 3]);
    pCtx.beginPath();
    pCtx.ellipse(scopeX, scopeY + 56, 46, 12, 0, 0, Math.PI * 2);
    pCtx.stroke();
    pCtx.setLineDash([]);
  }

  drawTelescope(eng, scopeX, scopeY, { angle: 0.56, hasFilter: true, wobble });

  if (!wrong) {
    // 1 Student looking calmly (hands behind back!) + 1 taking notes on clipboard
    drawCharacter(174, 224, {
      shirt: '#8b5cf6', shirtDark: '#6d28d9', shirtLight: '#ddd6fe',
      scale: 1.06, facing: -1, armRaise: 0.0, happy: true
    });
    drawCharacter(228, 228, {
      shirt: '#14b8a6', shirtDark: '#0f766e', shirtLight: '#99f6e4',
      scale: 1.02, facing: -1, armRaise: 0.4, happy: true
    });
    // Tiny clipboard in hand
    pxBox(212, 206, 12, 15, '#ffffff', '#b45309');
  } else {
    // DON'T: 3 kids crowding & bumping tripod legs!
    drawCharacter(144, 228, { shirt: '#ec4899', shirtDark: '#be185d', scale: 1.02, facing: -1, armRaise: 0.8, confused: true });
    drawCharacter(174, 232, { shirt: '#38bdf8', shirtDark: '#0369a1', scale: 1.02, facing: -1, armRaise: 0.7, confused: true });
    drawCharacter(80, 230, { shirt: '#f59e0b', shirtDark: '#b45309', scale: 1.02, facing: 1, walkPhase: progress * 45, sweat: true });
    drawWarningIcon(scopeX + 18, scopeY + 34, progress * Math.PI * 2);
  }

  // =========================================================================
  // Right Zoom Inset Panel: Eyepiece View + Earth Size Comparison!
  // =========================================================================
  const ix = 266, iy = 38, iw = 198, ih = 196;
  pxBox(ix, iy, iw, ih, '#0f172a', wrong ? '#ef4444' : '#f59e0b');

  // Top sub-area: Eyepiece circular view of the golden Sun
  const scx = ix + iw / 2;
  const scy = iy + 64;

  if (!wrong) {
    // Radiant golden Solar Disk inside eyepiece!
    pxCircle(scx, scy, 50, '#d97706');
    pxCircle(scx, scy, 47, '#f59e0b');
    pxCircle(scx, scy, 43, '#fbbf24');
    pxCircle(scx - 8, scy - 8, 24, '#fde047');

    // Sunspot group (Penumbra + dark Umbra)
    const spX = scx + 10, spY = scy - 6;
    pxCircle(spX, spY, 7, '#92400e');
    pxCircle(spX, spY, 4, '#1e1b18');
    pxCircle(spX + 9, spY + 4, 4, '#92400e');
    pxCircle(spX + 9, spY + 4, 2, '#1e1b18');

    // Highlight zoom ring around sunspot group
    pCtx.strokeStyle = '#38bdf8';
    pCtx.lineWidth = 1.5;
    pCtx.beginPath();
    pCtx.arc(spX + 3, spY + 1, 16, 0, Math.PI * 2);
    pCtx.stroke();

    // Bottom sub-area: Visual Earth-Scale Comparison Box!
    pxBox(ix + 10, iy + 124, iw - 20, 62, '#1e293b', '#38bdf8');

    // Enlarged sunspot graphic on top half of comparison box
    const boxCx = ix + iw / 2;
    const spotY = iy + 144;
    pxCircle(boxCx - 16, spotY, 12, '#b45309');
    pxCircle(boxCx - 16, spotY, 7, '#18181b');
    pxCircle(boxCx + 6, spotY + 2, 9, '#b45309');
    pxCircle(boxCx + 6, spotY + 2, 5, '#18181b');
    pxCircle(boxCx + 22, spotY, 10, '#b45309');
    pxCircle(boxCx + 22, spotY, 6, '#18181b');

    // Animated Blue Earths sliding in 1 -> 2 -> 3 to measure width!
    const earthCount = progress < 0.25 ? 1 : progress < 0.50 ? 2 : 3;
    for (let e = 0; e < earthCount; e++) {
      const ex = boxCx - 22 + e * 22;
      const ey = iy + 170;
      pxCircle(ex, ey, 8, '#2563eb');
      pxCircle(ex - 2, ey - 2, 4, '#38bdf8');
      // Cute green continents
      pxRect(ex - 3, ey - 3, 4, 3, '#22c55e');
      pxRect(ex + 1, ey + 1, 3, 3, '#22c55e');
      pxCircle(ex, ey, 8, 'rgba(255,255,255,0)');
    }
    if (earthCount === 3) {
      drawSparkle(boxCx + 42, iy + 168, progress * Math.PI * 10, '#fde047', 0.9);
    }
  } else {
    // DON'T: Sun violently bouncing out of eyepiece frame!
    const offX = Math.sin(progress * Math.PI * 14) * 58;
    const offY = Math.cos(progress * Math.PI * 10) * 46;
    pCtx.save();
    pCtx.beginPath();
    pCtx.rect(ix + 2, iy + 2, iw - 4, ih - 4);
    pCtx.clip();
    pxCircle(scx + offX + 35, scy + offY + 30, 44, '#f59e0b');
    pCtx.restore();
    pxLine(ix + 46, iy + 48, ix + iw - 46, iy + ih - 48, '#ef4444', 4);
    pxLine(ix + iw - 46, iy + 48, ix + 46, iy + ih - 48, '#ef4444', 4);
  }

  blit();

  // Crisp Thai Labels
  drawBadge(730, 58, 'ภาพในกล้อง & เทียบขนาดกับโลก', { bg: '#1b2845', border: '#fde047', fontSize: 14 });
  if (!wrong) {
    drawBadge(246, 250, 'ตาดู มือไขว้หลัง ไม่ชนขาตั้ง!', { bg: '#059669', border: '#a7f3d0', fontSize: 14.5 });
    drawBadge(730, 294, 'จานดวงอาทิตย์ทั้งดวง ≈ โลก 109 ใบ', { bg: '#b45309', border: '#fde68a', fontSize: 13.5, padX: 10, padY: 4 });
    const cnt = progress < 0.25 ? 1 : progress < 0.50 ? 2 : 3;
    drawBadge(730, 492, `จุดดับกลุ่มนี้กว้าง ≈ โลกเรียงกัน ${cnt} ใบ! (ไม่ต้องคิดเลขยาก)`, {
      bg: '#0284c7', border: '#bae6fd', fontSize: 14.5
    });
  } else {
    drawBadge(240, 240, '✗ มุงเบียดชนขาตั้งกล้อง!', { bg: '#dc2626', border: '#fecaca', fontSize: 15 });
    drawBadge(730, 492, '✗ ดวงอาทิตย์หลุดเฟรม ครูต้องไล่เล็งใหม่ตลอด!', { bg: '#dc2626', border: '#fecaca', fontSize: 14.5 });
  }

  drawTopHUD('ฐาน 2 • ฉาก 2/3 : ส่องดู & เทียบขนาดจุดดับกับโลก (06–18 น.)', wrong);
}

// ---------------------------------------------------------------------------
// ฉาก 3 : ทำเสร็จแล้วผ่อนคลาย — เข้าคิวถ่ายรูปดวงอาทิตย์จริง (18–30 น.)
// ---------------------------------------------------------------------------
function renderScene3(eng, progress, wrong) {
  const { pCtx, pxRect, pxBox, pxCircle, pxLine, drawSparkle, drawWarningIcon, drawCharacter, blit, drawBadge, drawTopHUD } = eng;

  drawSunnyCourtyard(eng, progress);

  // Shady Rest Tent on left-back for relaxing kids
  pxRect(14, 118, 122, 12, '#0ea5e9');
  pxRect(14, 128, 122, 4, '#0369a1');
  pxRect(20, 130, 4, 88, '#94a3b8');
  pxRect(128, 130, 4, 88, '#94a3b8');
  pCtx.fillStyle = 'rgba(15, 23, 42, 0.14)';
  pCtx.fillRect(18, 190, 114, 46);

  // Telescope in middle
  const scopeX = 192, scopeY = 178;
  const wobble = wrong ? Math.sin(progress * Math.PI * 16) * 0.16 : 0;
  drawTelescope(eng, scopeX, scopeY, { angle: 0.56, hasFilter: true, wobble });

  // Camera shutter flash timing in DO
  const isSnap = !wrong && progress >= 0.44 && progress < 0.56;
  const hasPhoto = !wrong && progress >= 0.48;

  if (!wrong) {
    // Kids chilling neatly in shade waiting their turn
    drawCharacter(52, 224, { shirt: '#ec4899', shirtDark: '#be185d', shirtLight: '#fbcfe8', scale: 0.96, facing: 1, happy: true });
    drawCharacter(96, 226, { shirt: '#14b8a6', shirtDark: '#0f766e', shirtLight: '#99f6e4', scale: 0.96, facing: 1, happy: true });

    // 1 Student gently holding smartphone at the eyepiece (afocal shot!)
    drawCharacter(254, 224, {
      shirt: '#8b5cf6', shirtDark: '#6d28d9', shirtLight: '#ddd6fe',
      scale: 1.08, facing: -1, armRaise: 0.72, happy: true
    });
    // Cute smartphone positioned neatly at eyepiece
    pxBox(224, 174, 10, 18, '#1e293b', '#0f172a', '#64748b');
    pxRect(226, 177, 6, 12, '#fde047');

    // Shutter Sparkle Flash!
    if (isSnap) {
      pxCircle(228, 182, 16, 'rgba(255, 255, 255, 0.75)');
      drawSparkle(228, 166, progress * Math.PI * 16, '#ffffff', 1.3);
    }
  } else {
    // DON'T: Kids rushing in hot sun grabbing telescope tube to shove phones in!
    drawCharacter(144, 226, { shirt: '#ec4899', shirtDark: '#be185d', scale: 1.0, facing: 1, armRaise: 0.95, sweat: true });
    drawCharacter(244, 224, { shirt: '#8b5cf6', shirtDark: '#6d28d9', scale: 1.05, facing: -1, armRaise: 0.95, sweat: true });
    drawCharacter(278, 228, { shirt: '#14b8a6', shirtDark: '#0f766e', scale: 1.0, facing: -1, armRaise: 0.85, sweat: true });
    // Teacher wiping sweat
    drawCharacter(62, 226, {
      shirt: '#f59e0b', shirtDark: '#b45309', scale: 1.1, facing: 1, glasses: true, lanyard: true, sweat: true
    });
    drawWarningIcon(224, 148, progress * Math.PI * 2);
  }

  // =========================================================================
  // Right Inset: Student's Smartphone Screen Showing Captured Sun Photo!
  // =========================================================================
  const px = 318, py = 36, pw = 136, ph = 202;
  // Sleek 32-bit Smartphone Frame
  pxBox(px, py, pw, ph, '#1e293b', '#0f172a', '#64748b');
  pxBox(px + 8, py + 16, pw - 16, ph - 38, '#090d16', '#334155');
  // Camera top notch & bottom shutter button
  pxRect(px + pw / 2 - 14, py + 7, 28, 4, '#0f172a');
  pxCircle(px + pw / 2, py + ph - 11, 7, '#f8fafc');
  pxCircle(px + pw / 2, py + ph - 11, 5, isSnap ? '#fbbf24' : '#cbd5e1');

  const scx = px + pw / 2;
  const scy = py + 94;

  if (!wrong) {
    // Crisp Golden Sun captured right in the center of the phone screen!
    pxCircle(scx, scy, 44, '#d97706');
    pxCircle(scx, scy, 41, '#f59e0b');
    pxCircle(scx, scy, 37, '#fbbf24');
    pxCircle(scx - 6, scy - 6, 20, '#fef08a');
    // Visible dark sunspots in the souvenir photo!
    pxCircle(scx + 10, scy - 6, 5, '#92400e');
    pxCircle(scx + 10, scy - 6, 3, '#18181b');
    pxCircle(scx + 16, scy - 2, 3, '#92400e');
    pxCircle(scx + 16, scy - 2, 1.5, '#18181b');
    pxCircle(scx - 14, scy + 12, 3.5, '#92400e');
    pxCircle(scx - 14, scy + 12, 2, '#18181b');

    // Camera Focus Brackets [ ]
    const brCol = hasPhoto ? '#34d399' : '#fde047';
    pxRect(scx - 48, scy - 48, 10, 2, brCol); pxRect(scx - 48, scy - 48, 2, 10, brCol);
    pxRect(scx + 38, scy - 48, 10, 2, brCol); pxRect(scx + 46, scy - 48, 2, 10, brCol);
    pxRect(scx - 48, scy + 46, 10, 2, brCol); pxRect(scx - 48, scy + 38, 2, 10, brCol);
    pxRect(scx + 38, scy + 46, 10, 2, brCol); pxRect(scx + 46, scy + 38, 2, 10, brCol);

    if (isSnap) {
      pCtx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      pCtx.fillRect(px + 9, py + 17, pw - 18, ph - 40);
    }
    if (hasPhoto) {
      drawSparkle(px + pw - 16, py + 28, progress * Math.PI * 10, '#fde047', 1.1);
      drawSparkle(px + 20, py + 150, progress * Math.PI * 10 + 1.5, '#34d399', 0.9);
    }
  } else {
    // DON'T: Blurry tilted empty dark screen!
    const drift = Math.sin(progress * Math.PI * 12) * 32;
    pCtx.save();
    pCtx.beginPath();
    pCtx.rect(px + 9, py + 17, pw - 18, ph - 40);
    pCtx.clip();
    pxCircle(scx + 42 + drift, scy + 40, 32, 'rgba(251, 191, 36, 0.45)');
    pCtx.restore();
    pxLine(px + 34, py + 58, px + pw - 34, py + 132, '#ef4444', 4);
    pxLine(px + pw - 34, py + 58, px + 34, py + 132, '#ef4444', 4);
  }

  blit();

  // Crisp High-Res Thai Callouts
  if (!wrong) {
    drawBadge(146, 286, 'พักผ่อนในร่ม รอคิวชิลล์ๆ', { bg: '#0284c7', border: '#bae6fd', fontSize: 13.5 });
    drawBadge(454, 294, 'แนบมือถือเบาๆ ไม่ดันกล้อง!', { bg: '#059669', border: '#a7f3d0', fontSize: 14 });
    drawBadge(772, 56, 'ภาพจากจอมือถือนักเรียน', { bg: '#1b2845', border: '#fde047', fontSize: 14 });
    drawBadge(772, 496, hasPhoto ? '📸 แชะ! ได้รูปดวงอาทิตย์จริงกลับบ้าน!' : 'แตะโฟกัสลดแสงนิดหน่อย...', {
      bg: hasPhoto ? '#059669' : '#b45309',
      border: '#fde68a',
      fontSize: 14.5
    });
  } else {
    drawBadge(430, 260, '✗ แย่งกันดันมือถือชนเลนส์ตา + ตากแดดจัด!', { bg: '#dc2626', border: '#fecaca', fontSize: 15 });
    drawBadge(772, 56, 'ภาพจากจอมือถือนักเรียน', { bg: '#991b1b', border: '#fca5a5', fontSize: 14 });
    drawBadge(772, 496, '✗ กล้องเคลื่อน ภาพมืดเบลอไม่ได้รูป!', { bg: '#dc2626', border: '#fecaca', fontSize: 14.5 });
  }

  drawTopHUD('ฐาน 2 • ฉาก 3/3 : ถ่ายรูปดวงอาทิตย์เป็นที่ระลึก (18–30 น.)', wrong);
}