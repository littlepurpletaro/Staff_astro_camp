// ============================================================================
// ฐานที่ 1 : หลุมอุกกาบาตบนดวงจันทร์ (CSI-01 ฉบับ 30 นาที — โทนสดใส 32-Bit)
// ============================================================================
export default {
  id: 'station01',
  num: 1,
  code: 'CSI-01',
  shortName: 'หลุมอุกกาบาต',
  title: 'ฐานที่ 1 : หลุมอุกกาบาตบนดวงจันทร์ (ฉบับ 30 นาที)',
  subtitle: 'กระบะแป้งโรยโกโก้ + ไฟฉายเฉียง 15° (ห้องสว่าง) + คีมคีบ & ทิชชูเปียก',
  color: '#f43f5e',
  colorDark: '#be123c',
  softBg: '#fff1f2',
  ready: true,

  scenes: [
    {
      time: '00–05 น. • ห้องสว่าง',
      title: '1. เตรียมกระบะ & สาธิตเงา',
      sub: 'ปาดแป้งเบาๆ โรยโกโก้บางๆ + เทียบไฟ 90° กับ 15°',
      do: {
        tag: '✓ วิธีสาธิตที่ถูกต้อง (00–05 น.)',
        title: 'ปาดแป้งโปร่งเบา โรยผงโกโก้บางๆ แล้ววางไฟฉายชิดขอบกระบะ (~15°)',
        body: 'เปิดคดีผู้ดูแลฐานอ้างว่า “อุกกาบาตตกตรง 90° ในคืนวันเพ็ญ” ครูหย่อนลูกเหล็ก 1 ครั้งแล้วส่องไฟฉายตั้งฉาก 90° (หลุมดูแบนไร้เงา) เทียบกับวางไฟฉายชิดขอบกระบะทำมุมต่ำ ~15° จะเห็นเงาขอบหลุม 3 มิติคมชัดแม้จัดในห้องเรียนสว่างปกติ',
        tip: '💡 คำพูดแนะนำของครู: “สังเกตนะ พอวางไฟฉายชิดขอบกระบะเหมือนแสงข้างขึ้น–ข้างแรม เงาหลุมจะพุ่งยาวออกมาเห็นความลึกชัดกว่าคืนวันเพ็ญตั้งเยอะ!”'
      },
      dont: {
        tag: '✗ จุดพลาดบ่อยหน้างาน — ระวัง!',
        title: 'กดอัดแป้งจนแน่น + โรยผงโกโก้หนาเตอะจนฟุ้งเข้าจมูกเด็ก',
        body: 'ถ้ากดอัดแป้งให้แน่น ลูกเหล็กจะจมลงไปแค่รอยตื้นๆ ไม่เกิดขอบหลุมและรอยกระจายสวยๆ และถ้าโรยผงโกโก้หนาเกินไป เวลาดรอปลูกเหล็กผงโกโก้จะฟุ้งกระจายเข้าตา–จมูกเด็กจนสำลัก แถมโต๊ะเลอะทำความสะอาดยาก',
        tip: '🛠️ วิธีแก้: ปาดผิวแป้งเบาๆ ให้ฟูหนา 3–4 ซม. แล้วเคาะกระชอนโรยผงโกโก้แค่บางเฉียบพอให้ตัดสีขาวของแป้งชั้นล่างก็พอครับ'
      }
    },
    {
      time: '05–17 น. • ห้องสว่าง',
      title: '2. ตกตรง 90° vs ปาเฉียง',
      sub: 'สังเกต “เขตว่าง (Forbidden Zone)” ด้านที่พุ่งเข้ามา',
      do: {
        tag: '✓ วิธีทดลองที่ถูกต้อง (05–17 น.)',
        title: 'เทียบปล่อยตรง 90° (กระจายรอบทิศ) กับปาเฉียงเบาๆ 20–30° (เกิดเขตว่าง)',
        body: 'ให้นักเรียนลองหย่อนลูกเหล็กตรงๆ 90° จะเห็นรอยแป้งสีขาวพุ่งกระจายสมมาตรรอบทิศ จากนั้นลองโยนเฉียงมุมต่ำ 20–30° เบาๆ (เช่น จากทิศ SW ไป NE) จะเห็นรอยกระจายพุ่งไปด้านหน้าเป็นรูปพัด ทิ้ง “เขตว่าง” ไว้ด้านหลังที่ลูกเหล็กพุ่งเข้ามา',
        tip: '💡 คำพูดแนะนำของครู: “เห็นด้านหลังที่ไม่มีรอยแป้งขาวๆ ไหม? นั่นแหละ ‘เขตว่าง’ ตัวจับโป๊ะว่าอุกกาบาตพุ่งเฉียงมาจากทิศไหน!”'
      },
      dont: {
        tag: '✗ จุดพลาดบ่อยหน้างาน — ระวัง!',
        title: 'ปาลูกเหล็กแรงเกินเหตุ + เอานิ้วลงไปคุ้ยลูกเหล็กขึ้นจากหลุม',
        body: 'เด็กบางกลุ่มจะตื่นเต้นแล้วเขวี้ยงลูกเหล็กแรงเหมือนปาบอล ทำให้แป้งและโกโก้สาดกระจายเต็มโต๊ะและพื้นห้อง และถ้าเอานิ้วลงไปหยิบลูกเหล็กแทนคีมคีบ ขอบหลุมและรอยกระจายจะพังเละก่อนที่จะได้สังเกตและส่องไฟฉาย',
        tip: '🛠️ วิธีแก้: ย้ำกติกา “โยนเฉียงเบาๆ แค่ระดับขอบกระบะ” และต้องใช้คีมคีบ (Forceps) คีบลูกเหล็กขึ้นตรงๆ ทุกครั้ง ห้ามใช้นิ้วคุ้ยเด็ดขาด'
      }
    },
    {
      time: '17–30 น. • ห้องสว่าง',
      title: '3. จัดฉาก #01-A & เช็ดมือ',
      sub: 'ตรวจโบนัสสด + ใช้คีมคีบเกลี่ยแป้ง + ทิชชูเปียกก่อนออก',
      do: {
        tag: '✓ วิธีปิดฐานที่ถูกต้อง (17–30 น.)',
        title: 'จัดฉากเลียนแบบภาพ #01-A ให้ครูตรวจสด แล้วรีเซ็ตกระบะ + เช็ดมือก่อนออก',
        body: 'หลังติ๊กจับโกหกทั้ง 2 ข้อในใบงาน A4 หน้าเดียว ให้นักเรียนจัดฉากโบนัส (+2 คะแนน) โดยปาเฉียง SW→NE และวางไฟฉายมุม ~15° จากทิศ W ให้เงาทอดยาวไป E เหมือนภาพ #01-A เผื่อ 2 นาทีสุดท้ายใช้คีมคีบลูกเหล็ก ปาดแป้งคืน และเช็ดมือด้วยทิชชูเปียกหน้าประตูทุกคน',
        tip: '💡 คำพูดปิดฐาน 1 ภาพจำ: “อยากส่องกล้องดูหลุมดวงจันทร์ให้สวยเป็น 3 มิติ อย่าดูคืนวันเพ็ญครับ ให้ดูคืนข้างขึ้น–ข้างแรมตรงเส้นแบ่งเขตมืด–สว่าง (Terminator)!”'
      },
      dont: {
        tag: '✗ จุดพลาดบ่อยหน้างาน — ระวัง!',
        title: 'ปล่อยเด็กเดินออกทั้งมือเปื้อนแป้ง + ไม่เกลี่ยกระบะคืนให้รอบถัดไป',
        body: 'ฐานที่ 1 เป็นฐานเดียวที่มีผงแป้งและโกโก้ หากครูไม่ตั้งจุดเช็ดมือด้วยทิชชูเปียกก่อนหมดเวลา 2 นาที แป้งจะติดมือเด็กไปเลอะจานหมุนฐาน 4 มือถือฐาน 3 และวิทยุฐาน 5 รวมถึงเสียเวลารอบถัดไปที่ต้องมานั่งเคลียร์กระบะเอง',
        tip: '🛠️ วิธีแก้: ปูผ้าพลาสติกรองใต้กระบะทั้ง 4 โต๊ะ และวางซองทิชชูเปียก + ถังขยะไว้จุดทางออก บังคับ “เช็ดมือแลกปั๊มตราพาสปอร์ต” ทุกกลุ่ม'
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
// ฉากหลังห้องเรียนสว่างสดใส (ใช้ร่วมกันทั้ง 3 ฉากของฐาน 1)
// ---------------------------------------------------------------------------
function drawBrightRoomBg(eng) {
  const { PW, PH, pxRect, pxBox, pxCircle } = eng;
  // Bright cream-pink cozy classroom wall
  pxRect(0, 0, PW, 172, '#fff5f7');
  for (let x = 0; x < PW; x += 30) {
    pxRect(x, 0, 1, 172, '#ffe4e6');
  }
  // Sunny window on left
  pxBox(16, 20, 76, 62, '#7dd3fc', '#475569', '#e0f2fe');
  pxCircle(36, 36, 7, '#fde047');
  pxRect(54, 44, 26, 9, '#ffffff');
  pxRect(52, 20, 2, 62, '#475569');
  pxRect(16, 50, 76, 2, '#475569');

  // Moon Crater Poster on wall
  pxBox(112, 24, 58, 46, '#1e293b', '#334155', '#475569');
  pxCircle(141, 47, 15, '#e2e8f0');
  pxCircle(136, 43, 4, '#94a3b8');
  pxCircle(146, 51, 3, '#94a3b8');

  // Warm wooden classroom floor / workbench base
  pxRect(0, 172, PW, PH - 172, '#f3e5c7');
  pxRect(0, 172, PW, 4, '#e5c896');
}

// ---------------------------------------------------------------------------
// ฉาก 1 : เตรียมกระบะแป้ง + สาธิตส่องไฟฉาย 90° vs 15° (00–05 น.)
// ---------------------------------------------------------------------------
function renderScene1(eng, progress, wrong) {
  const { pCtx, pxRect, pxBox, pxCircle, pxLine, drawSparkle, drawWarningIcon, drawCharacter, blit, drawBadge, drawTopHUD } = eng;

  drawBrightRoomBg(eng);

  // Lab Table
  pxBox(38, 184, 272, 20, '#d99b66', '#5c3d2e', '#f3c699', '#b07543');
  pxRect(52, 204, 12, 54, '#8c5830');
  pxRect(284, 204, 12, 54, '#8c5830');
  // Protective plastic sheet under tray (DO mode)
  if (!wrong) {
    pxBox(74, 181, 198, 6, '#bae6fd', '#0284c7');
  }

  // Teacher standing behind table
  drawCharacter(174, 184, {
    shirt: '#f43f5e',
    shirtDark: '#be123c',
    shirtLight: '#fda4af',
    scale: 1.12,
    armRaise: 0.45,
    glasses: true,
    lanyard: true,
    happy: !wrong,
    sweat: wrong
  });

  // Plastic High-Rim Tray (Cross-section side view)
  const tx = 102, ty = 148, tw = 144, th = 36;
  pxBox(tx, ty, tw, th, '#e0f2fe', '#0369a1', '#ffffff');

  // Flour Layer inside tray
  const flourTop = wrong ? 168 : 158; // packed flat/dense in DON'T vs fluffy thick in DO
  pxRect(tx + 3, flourTop, tw - 6, ty + th - flourTop - 2, '#fffdf7');

  // Cocoa Layer on top of flour
  const cocoaH = wrong ? 7 : 2;
  pxRect(tx + 3, flourTop, tw - 6, cocoaH, '#6b3e26');

  // Animation Phases:
  // 0.00-0.25: Steel ball dropping into tray
  // 0.25-0.60: Flashlight at 90 deg (top)
  // 0.60-1.00: Flashlight slides down to ~15 deg on rim (dramatic 3D shadow!)
  const cx = tx + tw / 2; // 174
  const impactT = 0.24;

  if (progress < impactT) {
    const f = progress / impactT;
    const by = 92 + (flourTop - 92) * (f * f);
    pxCircle(cx, by, 7, '#64748b');
    pxCircle(cx - 2, by - 2, 2, '#e2e8f0');
  } else {
    // Crater indentation carved into flour
    const depth = wrong ? 5 : 13;
    const rimH = wrong ? 1 : 5;
    // Raised crater rims (DO has crisp tall rims)
    pxRect(cx - 22, flourTop - rimH, 9, rimH + 2, '#fffdf7');
    pxRect(cx + 13, flourTop - rimH, 9, rimH + 2, '#fffdf7');
    pxRect(cx - 22, flourTop - rimH, 9, 1, '#78350f');
    pxRect(cx + 13, flourTop - rimH, 9, 1, '#78350f');
    // Crater bowl
    pCtx.fillStyle = '#e2e8f0';
    pCtx.beginPath();
    pCtx.moveTo(cx - 14, flourTop);
    pCtx.lineTo(cx, flourTop + depth);
    pCtx.lineTo(cx + 14, flourTop);
    pCtx.closePath();
    pCtx.fill();

    // In DON'T: huge choking cocoa dust puff!
    if (wrong) {
      const puffT = Math.min(1, (progress - impactT) / 0.45);
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + progress * 3;
        const dist = 10 + puffT * 38;
        const px = cx + Math.cos(ang) * dist;
        const py = flourTop - 6 - Math.abs(Math.sin(ang)) * dist * 0.9;
        pxCircle(px, py, 8 + (i % 3) * 3, 'rgba(107, 62, 38, 0.55)');
      }
      drawWarningIcon(cx, 112, progress * Math.PI * 2);
    }

    // Flashlight Demo (only clean in DO; weak/high in DON'T)
    if (!wrong) {
      const isLowAngle = progress >= 0.58;
      const moveF = progress < 0.50 ? 0 : progress < 0.58 ? (progress - 0.50) / 0.08 : 1;
      const ease = moveF * moveF * (3 - 2 * moveF);

      if (!isLowAngle && ease === 0) {
        // 90 deg overhead flashlight
        pxBox(cx - 8, 96, 16, 22, '#334155', '#0f172a', '#94a3b8');
        pxRect(cx - 6, 116, 12, 3, '#fde047');
        pCtx.fillStyle = 'rgba(254, 240, 138, 0.35)';
        pCtx.beginPath();
        pCtx.moveTo(cx - 6, 119);
        pCtx.lineTo(cx + 6, 119);
        pCtx.lineTo(cx + 30, flourTop);
        pCtx.lineTo(cx - 30, flourTop);
        pCtx.closePath();
        pCtx.fill();
      } else {
        // Low ~15 deg flashlight resting right on left tray rim!
        const fx = cx - (cx - (tx - 6)) * ease;
        const fy = 106 + (142 - 106) * ease;
        pxBox(fx - 12, fy - 7, 24, 14, '#334155', '#0f172a', '#94a3b8');
        pxRect(fx + 10, fy - 5, 4, 10, '#fde047');

        if (ease > 0.7) {
          // Grazing golden light beam
          pCtx.fillStyle = 'rgba(253, 224, 71, 0.34)';
          pCtx.beginPath();
          pCtx.moveTo(fx + 14, fy - 4);
          pCtx.lineTo(fx + 14, fy + 4);
          pCtx.lineTo(cx + 42, flourTop);
          pCtx.lineTo(cx + 26, flourTop - 16);
          pCtx.closePath();
          pCtx.fill();

          // Sharp dark 3D shadow inside bowl & behind right rim!
          pCtx.fillStyle = 'rgba(15, 23, 42, 0.85)';
          pCtx.beginPath();
          pCtx.moveTo(cx - 14, flourTop - rimH);
          pCtx.lineTo(cx, flourTop + depth);
          pCtx.lineTo(cx + 6, flourTop);
          pCtx.closePath();
          pCtx.fill();

          pCtx.beginPath();
          pCtx.moveTo(cx + 21, flourTop - rimH);
          pCtx.lineTo(cx + 52, flourTop);
          pCtx.lineTo(cx + 21, flourTop);
          pCtx.closePath();
          pCtx.fill();

          drawSparkle(cx + 30, flourTop - 16, progress * Math.PI * 10, '#fde047', 0.9);
        }
      }
    }
  }

  // Right Inset Zoom: Top-Down View of Crater Shadow!
  const ix = 338, iy = 42, iw = 126, ih = 144;
  pxBox(ix, iy, iw, ih, '#784421', wrong ? '#ef4444' : '#f43f5e');
  const gcx = ix + iw / 2, gcy = iy + ih / 2 + 4;

  if (progress >= impactT) {
    if (!wrong) {
      const lowLight = progress >= 0.58;
      // White flour splash
      for (let a = 0; a < 360; a += 30) {
        const rad = (a * Math.PI) / 180;
        pxLine(gcx, gcy, gcx + Math.cos(rad) * 38, gcy + Math.sin(rad) * 38, '#fef3c7', 2);
      }
      // Shadow behind rim when 15 deg
      if (lowLight) {
        pCtx.fillStyle = 'rgba(15, 23, 42, 0.82)';
        pCtx.beginPath();
        pCtx.moveTo(gcx + 4, gcy - 18);
        pCtx.lineTo(gcx + 44, gcy - 13);
        pCtx.lineTo(gcx + 44, gcy + 13);
        pCtx.lineTo(gcx + 4, gcy + 18);
        pCtx.closePath();
        pCtx.fill();
      }
      // Crater rim & floor
      pxCircle(gcx, gcy, 19, '#fffdf7');
      pxCircle(gcx, gcy, 14, '#e2e8f0');
      if (lowLight) {
        // Deep inner crescent shadow on left wall
        pCtx.fillStyle = '#1e293b';
        pCtx.beginPath();
        pCtx.arc(gcx, gcy, 14, Math.PI * 0.55, Math.PI * 1.45);
        pCtx.fill();
      }
    } else {
      // Flat muddy cocoa mess
      pxCircle(gcx, gcy, 10, '#5c3317');
      pxCircle(gcx, gcy, 7, '#9ca3af');
      pxLine(ix + 24, iy + 32, ix + iw - 24, iy + ih - 32, '#ef4444', 4);
      pxLine(ix + iw - 24, iy + 32, ix + 24, iy + ih - 32, '#ef4444', 4);
    }
  }

  blit();

  // High-Res Thai Callouts
  drawBadge(802, 60, 'ภาพหลุมมุมมองด้านบน', { bg: '#1b2845', border: '#fde047', fontSize: 14 });
  if (!wrong) {
    if (progress < impactT) {
      drawBadge(348, 148, 'แป้งฟูหนา 3–4 ซม. + โกโก้โรยบางๆ', { bg: '#059669', border: '#a7f3d0', fontSize: 15 });
    } else if (progress < 0.58) {
      drawBadge(348, 148, 'ส่องตั้งฉาก 90° (คืนวันเพ็ญ) → หลุมดูแบนไร้เงา', { bg: '#2563eb', border: '#bfdbfe', fontSize: 15 });
      drawBadge(802, 408, 'ไร้เงา • มองไม่ออกว่าลึกแค่ไหน', { bg: '#475569', border: '#cbd5e1', fontSize: 14 });
    } else {
      drawBadge(348, 148, 'วางไฟฉายชิดขอบกระบะ (~15°) → เงา 3 มิติชัดมาก!', { bg: '#be123c', border: '#fecdd3', fontSize: 15 });
      drawBadge(802, 408, 'เงาเข้มคมชัดกลางห้องสว่าง!', { bg: '#059669', border: '#a7f3d0', fontSize: 14.5 });
    }
  } else {
    drawBadge(348, 148, '✗ อัดแป้งแน่น + โรยโกโก้หนา = ฟุ้งสำลัก & หลุมตื้น!', { bg: '#dc2626', border: '#fecaca', fontSize: 15 });
    drawBadge(802, 408, '✗ แป้งแน่นเกิน ไม่เห็นขอบหลุม', { bg: '#dc2626', border: '#fecaca', fontSize: 14 });
  }

  drawTopHUD('ฐาน 1 • ฉาก 1/3 : เตรียมกระบะ & สาธิตแสงเงา (00–05 น.)', wrong);
}

// ---------------------------------------------------------------------------
// ฉาก 2 : ทดลองตกตรง 90° vs ปาเฉียง 20–30° ดูเขตว่าง (05–17 น.)
// ---------------------------------------------------------------------------
function renderScene2(eng, progress, wrong) {
  const { pCtx, pxRect, pxBox, pxCircle, pxLine, drawSparkle, drawWarningIcon, drawCharacter, blit, drawBadge, drawTopHUD } = eng;

  drawBrightRoomBg(eng);

  // Student Table & Tray
  pxBox(32, 184, 282, 20, '#d99b66', '#5c3d2e', '#f3c699', '#b07543');
  pxRect(46, 204, 12, 54, '#8c5830');
  pxRect(288, 204, 12, 54, '#8c5830');

  // Student operating the drop/throw
  drawCharacter(78, 184, {
    shirt: '#ec4899',
    shirtDark: '#be185d',
    shirtLight: '#fbcfe8',
    scale: 1.05,
    facing: 1,
    armRaise: wrong ? 1.0 : 0.6,
    happy: !wrong,
    sweat: wrong
  });
  drawCharacter(274, 184, {
    shirt: '#0ea5e9',
    shirtDark: '#0369a1',
    shirtLight: '#7dd3fc',
    scale: 1.05,
    facing: -1,
    happy: !wrong,
    confused: wrong
  });

  // Flour Tray
  const tx = 110, ty = 150, tw = 136, th = 34;
  pxBox(tx, ty, tw, th, '#e0f2fe', '#0369a1', '#ffffff');
  pxRect(tx + 3, 160, tw - 6, 22, '#fffdf7');
  pxRect(tx + 3, 160, tw - 6, 2, '#6b3e26');

  const isOblique = progress >= 0.48;
  const subP = isOblique ? (progress - 0.48) / 0.52 : progress / 0.48;
  const hitX = tx + tw / 2;
  const hitY = 160;

  if (!wrong) {
    if (!isOblique) {
      // Phase 1: Vertical 90 deg Drop
      if (subP < 0.35) {
        const f = subP / 0.35;
        const by = 92 + (hitY - 92) * (f * f);
        pxLine(hitX, 92, hitX, by, 'rgba(59, 130, 246, 0.5)', 1);
        pxCircle(hitX, by, 6, '#64748b');
        pxCircle(hitX - 2, by - 2, 2, '#f8fafc');
      } else {
        // Symmetric radial ejecta upward/outward
        const sp = Math.min(1, (subP - 0.35) / 0.35);
        for (let dx = -34; dx <= 34; dx += 11) {
          if (dx === 0) continue;
          const px = hitX + dx * sp;
          const py = hitY - Math.sin(sp * Math.PI) * 14 - 2;
          pxCircle(px, py, 2, '#fffdf7');
        }
        pxCircle(hitX, hitY + 4, 9, '#e2e8f0');
      }
    } else {
      // Phase 2: Gentle Oblique Throw 20-30 deg from Left (SW) -> Right (NE)
      if (subP < 0.35) {
        const f = subP / 0.35;
        const bx = 104 + (hitX - 104) * f;
        const by = 126 + (hitY - 126) * f;
        pxLine(104, 126, bx, by, '#fb7185', 1);
        pxCircle(bx, by, 6, '#64748b');
        pxCircle(bx - 2, by - 2, 2, '#f8fafc');
      } else {
        // Asymmetric ejecta flying forward to the right!
        const sp = Math.min(1, (subP - 0.35) / 0.35);
        for (let i = 0; i < 6; i++) {
          const px = hitX + 8 + i * 9 * sp;
          const py = hitY - 4 - Math.sin(sp * Math.PI) * (10 + i * 2);
          pxCircle(px, py, 2.5, '#fffdf7');
        }
        pxCircle(hitX, hitY + 4, 9, '#e2e8f0');
        drawSparkle(hitX - 20, hitY - 10, progress * Math.PI * 10, '#fde047', 0.9);
      }
    }
  } else {
    // DON'T: Wild hard fastball throw -> flour explodes everywhere + finger digging!
    if (progress < 0.35) {
      const f = progress / 0.35;
      const bx = 86 + (hitX + 20 - 86) * f;
      const by = 112 + (hitY - 112) * f;
      pxLine(86, 112, bx, by, '#ef4444', 2);
      pxCircle(bx, by, 7, '#334155');
    } else {
      // Flour explosion all over desk & floor!
      for (let i = 0; i < 16; i++) {
        const ang = -Math.PI * 0.9 + (i / 15) * Math.PI * 0.8;
        const dist = 16 + ((progress - 0.35) * 95) % 68;
        pxCircle(hitX + Math.cos(ang) * dist, hitY + Math.sin(ang) * dist, 3, i % 2 === 0 ? '#ffffff' : '#92400e');
      }
      // Messy white flour piles outside tray on desk!
      pxRect(44, 180, 56, 4, '#fffdf7');
      pxRect(252, 180, 54, 4, '#fffdf7');
      // Big clumsy hand digging directly into the flour!
      const digY = 148 + Math.sin(progress * Math.PI * 14) * 5;
      pxBox(hitX - 6, digY - 16, 14, 18, '#ffd8b8', '#7c2d12');
      pxRect(hitX - 6, digY + 1, 4, 8, '#ffd8b8');
      pxRect(hitX + 2, digY + 1, 4, 8, '#ffd8b8');
      drawWarningIcon(hitX, 114, progress * Math.PI * 2);
    }
  }

  // Right Inset Panel: Top-Down Ejecta Pattern with Compass N/S/E/W!
  const ix = 338, iy = 42, iw = 126, ih = 144;
  pxBox(ix, iy, iw, ih, '#784421', wrong ? '#ef4444' : '#f43f5e');
  const gcx = ix + iw / 2, gcy = iy + ih / 2 + 4;

  if (!wrong) {
    if (!isOblique) {
      // Symmetric 360-deg white ejecta rays
      if (subP >= 0.35) {
        for (let a = 0; a < 360; a += 24) {
          const rad = (a * Math.PI) / 180;
          const len = 36 + (a % 48 === 0 ? 10 : 0);
          pxLine(gcx, gcy, gcx + Math.cos(rad) * len, gcy + Math.sin(rad) * len, '#fef3c7', 2);
        }
        pxCircle(gcx, gcy, 15, '#fffdf7');
        pxCircle(gcx, gcy, 10, '#cbd5e1');
      }
    } else {
      // Oblique impact from SW -> Ejecta fan shooting to NE + Clear Forbidden Zone at SW!
      if (subP >= 0.35) {
        const fanAngles = [-80, -65, -50, -35, -20, -5, 10]; // Top-right (NE) in canvas coords
        fanAngles.forEach((deg, idx) => {
          const rad = (deg * Math.PI) / 180;
          const len = 34 + (idx % 3) * 8;
          pxLine(gcx, gcy, gcx + Math.cos(rad) * len, gcy + Math.sin(rad) * len, '#fef3c7', 3);
        });
        pxCircle(gcx, gcy, 15, '#fffdf7');
        pxCircle(gcx, gcy, 10, '#cbd5e1');

        // Highlight Forbidden Zone at SW (bottom-left of inset)
        pCtx.strokeStyle = '#fb7185';
        pCtx.lineWidth = 2;
        pCtx.setLineDash([3, 3]);
        pCtx.beginPath();
        pCtx.arc(gcx - 24, gcy + 24, 18, 0, Math.PI * 2);
        pCtx.stroke();
        pCtx.setLineDash([]);
      }
    }
  } else {
    // Smudged ruined flour mess from finger digging
    pxCircle(gcx - 6, gcy + 4, 28, '#d6b494');
    pxCircle(gcx + 8, gcy - 6, 20, '#e5d5c5');
    pxLine(ix + 24, iy + 32, ix + iw - 24, iy + ih - 32, '#ef4444', 4);
    pxLine(ix + iw - 24, iy + 32, ix + 24, iy + ih - 32, '#ef4444', 4);
  }

  blit();

  // Crisp High-Res Compass & Labels
  drawBadge(802, 60, 'รอยกระจาย (มุมมองด้านบน)', { bg: '#1b2845', border: '#fde047', fontSize: 14 });
  if (!wrong) {
    if (!isOblique) {
      drawBadge(352, 134, 'ตอนที่ 1 : หย่อนตรง 90° → กระจายสมมาตรรอบทิศ', { bg: '#2563eb', border: '#bfdbfe', fontSize: 15 });
      drawBadge(802, 408, 'กระจายเท่ากัน 360° (ไม่ตรงภาพ #01-A)', { bg: '#2563eb', border: '#bfdbfe', fontSize: 13.5 });
    } else {
      drawBadge(352, 134, 'ตอนที่ 2 : โยนเฉียงเบาๆ 20–30° (SW → NE)', { bg: '#be123c', border: '#fecdd3', fontSize: 15 });
      drawBadge(738, 344, 'เขตว่าง (SW)', { bg: '#e11d48', border: '#ffffff', fontSize: 13, padX: 7, padY: 3 });
      drawBadge(862, 180, 'พุ่งไป NE', { bg: '#059669', border: '#ffffff', fontSize: 13, padX: 7, padY: 3 });
      drawBadge(802, 408, 'เกิด “เขตว่าง” ด้านที่พุ่งเข้ามา!', { bg: '#059669', border: '#a7f3d0', fontSize: 14.5 });
    }
  } else {
    drawBadge(348, 134, '✗ ปาแรงจนแป้งสาดเต็มโต๊ะ + เอานิ้วคุ้ยทำหลุมพัง!', { bg: '#dc2626', border: '#fecaca', fontSize: 15 });
    drawBadge(802, 408, '✗ รอยกระจายเละ สังเกตไม่ได้!', { bg: '#dc2626', border: '#fecaca', fontSize: 14 });
  }

  drawTopHUD('ฐาน 1 • ฉาก 2/3 : ตกตรง 90° vs ปาเฉียง 20–30° (05–17 น.)', wrong);
}

// ---------------------------------------------------------------------------
// ฉาก 3 : ตรวจโบนัสจัดฉาก #01-A + คีมคีบ + เช็ดมือทิชชูเปียก (17–30 น.)
// ---------------------------------------------------------------------------
function renderScene3(eng, progress, wrong) {
  const { pCtx, PW, PH, pxRect, pxBox, pxCircle, pxLine, drawSparkle, drawWarningIcon, drawCharacter, blit, drawBadge, drawTopHUD } = eng;

  drawBrightRoomBg(eng);

  // Classroom Exit Door on Right Wall
  pxBox(376, 70, 74, 102, '#bae6fd', '#0369a1', '#e0f2fe');
  pxRect(386, 82, 54, 42, '#f0f9ff');
  pxCircle(440, 128, 3, '#f59e0b'); // doorknob

  // Left Table: Tray + Evidence #01-A Bonus Check
  pxBox(28, 184, 198, 20, '#d99b66', '#5c3d2e', '#f3c699', '#b07543');
  pxRect(40, 204, 10, 54, '#8c5830');
  pxRect(204, 204, 10, 54, '#8c5830');

  // Tray on left table
  const tx = 60, ty = 152, tw = 114, th = 32;
  pxBox(tx, ty, tw, th, '#e0f2fe', '#0369a1', '#ffffff');
  pxRect(tx + 3, 162, tw - 6, 20, '#fffdf7');
  pxRect(tx + 3, 162, tw - 6, 2, '#6b3e26');

  const isResetPhase = progress >= 0.50;

  if (!wrong) {
    // Wet Wipes & Trash Bin Station next to Exit Door!
    pxBox(274, 184, 86, 18, '#a7f3d0', '#047857', '#ecfdf5');
    pxRect(284, 202, 8, 56, '#047857');
    pxRect(342, 202, 8, 56, '#047857');
    // Wet wipes pack (cute pastel cyan box)
    pxBox(286, 166, 38, 18, '#38bdf8', '#0369a1', '#bae6fd');
    pxRect(298, 161, 14, 6, '#ffffff'); // wipe sticking out!
    // Small green trash bin
    pxBox(332, 162, 20, 22, '#10b981', '#065f46', '#6ee7b7');

    if (!isResetPhase) {
      // Phase 1: Teacher checks recreated #01-A (Oblique crater + 15 deg light from W)
      pxBox(tx - 10, 150, 18, 10, '#334155', '#0f172a');
      pCtx.fillStyle = 'rgba(253, 224, 71, 0.35)';
      pCtx.beginPath();
      pCtx.moveTo(tx + 8, 152);
      pCtx.lineTo(tx + 8, 158);
      pCtx.lineTo(tx + 90, 162);
      pCtx.lineTo(tx + 80, 146);
      pCtx.closePath();
      pCtx.fill();
      pxCircle(tx + 56, 164, 9, '#e2e8f0');

      drawCharacter(194, 184, {
        shirt: '#f43f5e', shirtDark: '#be123c', shirtLight: '#fda4af',
        scale: 1.08, facing: -1, armRaise: 0.85, glasses: true, lanyard: true, happy: true
      });
      drawCharacter(116, 248, {
        shirt: '#8b5cf6', shirtDark: '#6d28d9', shirtLight: '#ddd6fe',
        scale: 0.98, facing: 1, happy: true
      });
      drawSparkle(tx + 56, 134, progress * Math.PI * 10, '#fde047', 1.2);
    } else {
      // Phase 2: Lifting ball cleanly with silver Forceps + Wiping hands at Exit!
      const liftF = Math.min(1, (progress - 0.50) / 0.28);
      const ballY = 164 - liftF * 32;
      // Silver Forceps (V-shaped tweezers)
      pxLine(tx + 56, ballY - 22, tx + 51, ballY, '#94a3b8', 2);
      pxLine(tx + 56, ballY - 22, tx + 61, ballY, '#94a3b8', 2);
      pxCircle(tx + 56, ballY, 5, '#64748b');

      // Student wiping hands at wet-wipe station -> sparkling clean!
      const walkX = 296 + Math.max(0, (progress - 0.72) / 0.28) * 110;
      drawCharacter(walkX, 244, {
        shirt: '#14b8a6', shirtDark: '#0f766e', shirtLight: '#99f6e4',
        scale: 1.05, facing: 1, walkPhase: progress > 0.72 ? progress * 44 : 0,
        armRaise: progress <= 0.72 ? 0.65 : 0.2, happy: true
      });
      drawSparkle(walkX + 14, 214, progress * Math.PI * 12, '#38bdf8', 1.0);

      // Teacher smiling & stamping passport near door
      drawCharacter(352, 244, {
        shirt: '#f43f5e', shirtDark: '#be123c', shirtLight: '#fda4af',
        scale: 1.08, facing: -1, armRaise: 0.5, glasses: true, lanyard: true, happy: true
      });
    }
  } else {
    // DON'T: Kids running out with white floury hands leaving powder prints everywhere!
    // Messy crater left untouched with steel ball buried
    pxRect(36, 180, 174, 4, '#fffdf7');
    pxCircle(tx + 56, 165, 11, '#92400e');

    const runX = 130 + progress * 290;
    drawCharacter(runX, 242, {
      shirt: '#f59e0b', shirtDark: '#b45309', shirtLight: '#fef08a',
      scale: 1.05, facing: 1, walkPhase: progress * 55, armRaise: 0.9, confused: true
    });
    // White powdery hands!
    pxCircle(runX - 10, 212, 4, '#ffffff');
    pxCircle(runX + 10, 212, 4, '#ffffff');

    // Flour handprints & dust trail left behind across the floor!
    for (let fx = 140; fx < runX - 12; fx += 26) {
      pxCircle(fx, 244, 4, 'rgba(255, 255, 255, 0.85)');
      pxCircle(fx + 6, 240, 2, 'rgba(255, 255, 255, 0.75)');
    }

    // Teacher sweating in despair
    drawCharacter(72, 242, {
      shirt: '#f43f5e', shirtDark: '#be123c', shirtLight: '#fda4af',
      scale: 1.08, facing: 1, glasses: true, lanyard: true, sweat: true
    });
    drawWarningIcon(runX, 184, progress * Math.PI * 2);
  }

  blit();

  // Crisp Thai Overlays
  drawBadge(828, 116, 'ทางไปฐาน 2 →', { bg: '#0369a1', border: '#bae6fd', fontSize: 14, padX: 10, padY: 4 });

  if (!wrong) {
    if (!isResetPhase) {
      drawBadge(340, 134, '17–25 น. : จัดฉากปาเฉียง SW→NE + ไฟ 15° ทิศ W รับโบนัส +2!', {
        bg: '#be123c', border: '#fecdd3', fontSize: 15
      });
      drawBadge(248, 286, '✓ ตรงภาพ #01-A เป๊ะ!', { bg: '#059669', border: '#a7f3d0', fontSize: 14 });
    } else {
      drawBadge(380, 134, '25–30 น. : ใช้คีมคีบลูกเหล็ก + ปาดแป้งคืน + เช็ดมือทิชชูเปียก', {
        bg: '#059669', border: '#a7f3d0', fontSize: 15
      });
      drawBadge(612, 304, 'จุดทิชชูเปียก + ถังขยะ', { bg: '#0284c7', border: '#bae6fd', fontSize: 13.5 });
      drawBadge(480, 496, '🌟 ภาพจำปิดฐาน: ดูหลุมดวงจันทร์สวยสุดคืนข้างขึ้น–ข้างแรม (Terminator)!', {
        bg: '#1b2845', border: '#fde047', fontSize: 15
      });
    }
  } else {
    drawBadge(420, 134, '✗ ลืมบังคับเช็ดมือ + ไม่รีเซ็ตกระบะ → แป้งเลอะไปฐานอื่นทั้งค่าย!', {
      bg: '#dc2626', border: '#fecaca', fontSize: 15
    });
    drawBadge(460, 496, '✗ ฐาน 2–5 โดนรอยมือแป้งเลอะจานหมุนและมือถือหมด!', {
      bg: '#991b1b', border: '#fca5a5', fontSize: 14.5
    });
  }

  drawTopHUD('ฐาน 1 • ฉาก 3/3 : ตรวจโบนัส #01-A & เช็ดมือก่อนออก (17–30 น.)', wrong);
}