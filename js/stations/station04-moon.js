// ============================================================================
// ฐานที่ 4 : เฟสดวงจันทร์ (CSI-04 ฉบับ 30 นาที — โทนสดใสสไตล์เกม 32-Bit)
// ============================================================================
export default {
  id: 'station04',
  num: 4,
  code: 'CSI-04',
  shortName: 'เฟสดวงจันทร์',
  title: 'ฐานที่ 4 : เฟสดวงจันทร์ (ฉบับ 30 นาที)',
  subtitle: 'ลูกโฟม 3 มิติ 4 เฟสหลัก + จานหมุนนักสืบ 2 ชั้น + จับโกหกพยานตัวตึง 4 ปาก',
  color: '#4f46e5',
  colorDark: '#3730a3',
  softBg: '#eef2ff',
  ready: true,

  scenes: [
    {
      time: '00–06 น. • ห้องสว่าง',
      title: '1. สาธิตลูกโฟม 3 มิติ',
      sub: '4 เฟสหลัก + ยกลูกโฟมพ้นเงาหัวตอนวันเพ็ญ',
      do: {
        tag: '✓ วิธีสาธิตที่ถูกต้อง (00–06 น.)',
        title: 'ส่องไฟฉายแรงสูงใส่ลูกโฟมผิวด้าน 4 เฟสหลัก และยกลูกโฟมพ้นเงาหัวตอนวันเพ็ญ',
        body: 'เปิดไฟฉายแรงสูงบนขาตั้งส่องใส่ลูกโฟมสีขาวผิวด้าน (15–20 ซม.) แล้วหมุนให้เด็กดู 4 เฟสหลัก (แรม 15 ค่ำ → ขึ้น 8 ค่ำ → ขึ้น 15 ค่ำ → แรม 8 ค่ำ) ย้ำว่าลูกโฟมสว่างครึ่งลูกเสมอ ที่เห็นเปลี่ยนรูปร่างเพราะมุมมองของเรา และตอนขึ้น 15 ค่ำต้องยกลูกโฟมให้สูงพ้นเงาหัวครู',
        tip: '💡 คำพูดแนะนำของครู: “เห็นไหมครับว่าลูกโฟมสว่างครึ่งลูกตลอดเวลา ไม่ได้โดนเงาโลกบัง! ถ้าลดลงมาให้หัวครูบังเมื่อไหร่ นั่นคือจันทรุปราคาครับ”'
      },
      dont: {
        tag: '✗ จุดพลาดบ่อยหน้างาน — ระวัง!',
        title: 'ถือลูกโฟมระดับสายตาจนหัวครูบังแสงตอนวันเพ็ญ (กลายเป็นจันทรุปราคาแทน)',
        body: 'เวลาหมุนตัวสาธิตไปถึงตำแหน่งขึ้น 15 ค่ำ (หันหลังให้ไฟฉาย) หากครูถือลูกโฟมไว้ระดับอกหรือระดับศีรษะ เงาหัวของครูจะไปบังลูกโฟมจนมืดแดง เด็กจะเข้าใจผิดทันทีว่าวันเพ็ญคือวันที่เกิดเงาบัง หรือสับสนกับจันทรุปราคา',
        tip: '🛠️ วิธีแก้: ใช้ลูกโฟมผิวด้านขนาดใหญ่ (15–20 ซม.) เสียบไม้ยาว และยกชูขึ้นเหนือศีรษะเล็กน้อยทุกครั้งที่หมุนถึงตำแหน่งขึ้น 15 ค่ำ'
      }
    },
    {
      time: '06–20 น. • ห้องสว่าง',
      title: '2. จานหมุน & กับดัก 08:30 น.',
      sub: 'เช็กพยานคุณหมอพิมพ์ (พูดจริง!) vs นายก้อง (โกหก!)',
      do: {
        tag: '✓ วิธีทดลองที่ถูกต้อง (06–20 น.)',
        title: 'สอนหมุนจานนักสืบ 2 ชั้นเช็กครบ 3 อย่าง (ดิถี + เวลา + ทิศ) ห้ามเดาจากความรู้สึก',
        body: 'ย้ำกฎจานหมุน 2 วินาที: “หมุนคนไปที่ 12:00 น. → ซ้ายมือ = ตะวันออก (ขึ้น), ขวามือ = ตะวันตก (ตก)” แล้วปล่อยเด็กตรวจพยานตัวตึง 4 ปาก โดยเฉพาะกับดักข้อแรก (คุณหมอพิมพ์ 08:30 น. แรม 8 ค่ำ) เมื่อหมุนจานดูจะเห็นว่าดวงจันทร์ลอยอยู่ทางทิศตะวันตกตอนเช้าจริง ส่วนนายก้อง (ขึ้น 8 ค่ำ 02:30 น.) โกหกเพราะตกตั้งแต่เที่ยงคืนแล้ว',
        tip: '💡 คำพูดแนะนำของครู: “อย่าเพิ่งรีบกาว่าคุณหมอพิมพ์โกหกเพราะเห็นดวงจันทร์ตอน 8 โมงครึ่งนะ! ลองหมุนจานดูทิศตะวันตกก่อน แล้วจะอ๋อเลย!”'
      },
      dont: {
        tag: '✗ จุดพลาดบ่อยหน้างาน — ระวัง!',
        title: 'เด็กเดาจากความจำว่า “ตอนเช้าไม่มีดวงจันทร์” + หมุดจานหมุนหลวม',
        body: 'เด็กส่วนใหญ่มีความเชื่อฝังหัวว่าดวงจันทร์ขึ้นเฉพาะตอนกลางคืน จึงรีบกาว่าพยาน 08:30 น. โกหกโดยไม่หมุนจาน และหากหมุดทองเหลืองตรงกลางจานหมุนหลวมหรือไม่มีลูกศรบอกทิศ E/W ชัดเจน เด็กจะหมุนแผ่นบน–ล่างเลื่อนจนอ่านเวลาผิดทั้งหมด',
        tip: '🛠️ วิธีแก้: แปะสติกเกอร์ลูกศร “E (ขึ้น)” ทางซ้าย และ “W (ตก)” ทางขวาบนแผ่นคนสังเกต และตรวจย้ำหมุดทองเหลืองให้แน่นก่อนเริ่มทุกรอบ'
      }
    },
    {
      time: '20–30 น. • ห้องสว่าง',
      title: '3. โบนัสหมุนจานสด 30 วิ',
      sub: 'เดินสุ่มโจทย์ลับหน้าโต๊ะ + รีเซ็ตจานหมุนก่อนออก',
      do: {
        tag: '✓ วิธีปิดฐานที่ถูกต้อง (20–30 น.)',
        title: 'เดินสุ่มโจทย์ลับสดหน้าโต๊ะให้หมุนโชว์ใน 30 วินาที แล้วรีเซ็ตจานก่อนเปลี่ยนฐาน',
        body: 'ช่วง 5 นาทีก่อนหมดเวลา ครูเดินสุ่มตั้งโจทย์สดทีละโต๊ะ (เช่น “ขึ้น 15 ค่ำ เที่ยงคืน ดวงจันทร์อยู่ตรงไหน?”) ให้เด็กช่วยกันหมุนจานตอบภายใน 30 วินาทีเพื่อรับโบนัส (+2 คะแนน) จากนั้นสรุป 1 ภาพจำเรื่องดวงจันทร์ขึ้นช้าลงวันละ ~50 นาที และให้เด็กลบซองใสก่อนเดินไปฐาน 5',
        tip: '💡 คำพูดปิดฐาน 1 ภาพจำ: “ดวงจันทร์เดินตรงเวลาเหมือนนาฬิกาอวกาศที่ช้าลงวันละ 50 นาที และถ้าเย็นนี้เห็นเสี้ยวดวงจันทร์ทางทิศตะวันตก ให้รู้เลยว่าเป็นข้างขึ้นครับ!”'
      },
      dont: {
        tag: '✗ จุดพลาดบ่อยหน้างาน — ระวัง!',
        title: 'ยืนอ่านเฉลยหน้าห้องอย่างเดียว + ปล่อยเด็กวางจานหมุนกระจัดกระจาย',
        body: 'หากครูยืนเฉลยหน้าห้องโดยไม่เดินสุ่มทดสอบหน้าโต๊ะ เด็กที่ยังหมุนจานไม่คล่องจะแค่จดตามเพื่อนโดยไม่เข้าใจจริง และถ้าไม่เก็บจานหมุนซ้อนเข้าที่กับลบซองใบงานให้เรียบร้อย รอบถัดไปจะเสียเวลาจัดโต๊ะใหม่',
        tip: '🛠️ วิธีแก้: เดินตรวจโบนัสสดครบทั้ง 4 โต๊ะ (โต๊ะละ ~45 วินาที) และย้ำกติกา “ลบซองใส + วางจานหมุนซ้อนมุมโต๊ะ = ปั๊มตราพาสปอร์ต”'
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
// ฉากหลังห้องเรียนโทนฟ้า-ลาเวนเดอร์สดใส (ใช้ร่วมกันในฐาน 4)
// ---------------------------------------------------------------------------
function drawBrightIndigoRoom(eng) {
  const { PW, PH, pxRect, pxBox, pxCircle } = eng;
  pxRect(0, 0, PW, 174, '#eef2ff');
  for (let x = 0; x < PW; x += 30) {
    pxRect(x, 0, 1, 174, '#e0e7ff');
  }

  // Sunny window on left
  pxBox(14, 18, 70, 56, '#7dd3fc', '#475569', '#e0f2fe');
  pxCircle(32, 32, 6, '#fde047');
  pxRect(48, 38, 24, 8, '#ffffff');
  pxRect(48, 18, 2, 56, '#475569');
  pxRect(14, 45, 70, 2, '#475569');

  // Moon Phase Chart Poster on wall
  pxBox(102, 22, 66, 44, '#1e1b4b', '#4338ca', '#6366f1');
  pxCircle(116, 44, 5, '#475569');
  pxCircle(129, 44, 5, '#fde047');
  pxRect(124, 39, 5, 10, '#475569');
  pxCircle(142, 44, 5, '#fde047');
  pxCircle(155, 44, 5, '#fde047');
  pxRect(155, 39, 5, 10, '#475569');

  // Warm wooden classroom floor
  pxRect(0, 174, PW, PH - 174, '#f3e5c7');
  pxRect(0, 174, PW, 4, '#e5c896');
}

// ---------------------------------------------------------------------------
// ฉาก 1 : สาธิตลูกโฟม 3 มิติ 4 เฟสหลัก + ยกพ้นเงาหัวตอนวันเพ็ญ (00–06 น.)
// ---------------------------------------------------------------------------
function renderScene1(eng, progress, wrong) {
  const { pCtx, pxRect, pxBox, pxCircle, pxLine, drawSparkle, drawWarningIcon, drawCharacter, blit, drawBadge, drawTopHUD } = eng;

  drawBrightIndigoRoom(eng);

  // 4 Key Phases cycle across progress (0..1):
  // 0: New Moon (0.00-0.24)
  // 1: First Quarter (0.24-0.48)
  // 2: Full Moon (0.48-0.78) -> Crucial moment!
  // 3: Last Quarter (0.78-1.00)
  const phaseIdx = progress < 0.24 ? 0 : progress < 0.48 ? 1 : progress < 0.78 ? 2 : 3;

  // High-power Flashlight on Tripod Stand (Left side = Sunlight)
  const lampX = 52, lampY = 128;
  pxLine(lampX, lampY + 8, lampX - 14, 186, '#475569', 3);
  pxLine(lampX, lampY + 8, lampX + 14, 186, '#475569', 3);
  pxRect(lampX - 2, lampY + 6, 4, 80, '#334155');
  pxBox(lampX - 14, lampY - 8, 28, 16, '#1e293b', '#0f172a', '#64748b');
  pxRect(lampX + 12, lampY - 6, 4, 12, '#fde047');

  // Broad Golden Sunlight Beam from Left -> Right
  pCtx.fillStyle = 'rgba(253, 224, 71, 0.28)';
  pCtx.beginPath();
  pCtx.moveTo(lampX + 16, lampY - 6);
  pCtx.lineTo(295, 64);
  pCtx.lineTo(295, 192);
  pCtx.lineTo(lampX + 16, lampY + 6);
  pCtx.closePath();
  pCtx.fill();

  // Teacher standing at x = 186, y = 204
  const tx = 186, ty = 204;
  // Determine foam ball position around teacher
  let bx = tx, by = 128;
  let facing = -1;
  let armRaise = 0.65;

  if (phaseIdx === 0) {
    // New Moon: Ball between Sun (left) and Teacher
    bx = 132; by = 130; facing = -1; armRaise = 0.6;
  } else if (phaseIdx === 1) {
    // First Quarter: Ball in front/side
    bx = 186; by = 152; facing = 1; armRaise = 0.45;
  } else if (phaseIdx === 2) {
    // Full Moon: Ball opposite Sun (right of teacher)
    bx = 242;
    facing = 1;
    if (!wrong) {
      // DO: Raised high ABOVE head shadow!
      by = 98;
      armRaise = 1.0;
    } else {
      // DON'T: Held low right behind head shadow!
      by = 130;
      armRaise = 0.35;
    }
  } else {
    // Last Quarter: Ball held high on opposite side
    bx = 186; by = 96; facing = -1; armRaise = 0.95;
  }

  // Draw Teacher
  drawCharacter(tx, ty, {
    shirt: '#4f46e5',
    shirtDark: '#3730a3',
    shirtLight: '#a5b4fc',
    scale: 1.15,
    facing,
    armRaise,
    glasses: true,
    lanyard: true,
    happy: !wrong,
    sweat: wrong && phaseIdx === 2
  });

  // In DON'T mode during Full Moon: cast Teacher's dark head shadow onto the ball!
  const isEclipsed = wrong && phaseIdx === 2;
  if (isEclipsed) {
    pCtx.fillStyle = 'rgba(15, 23, 42, 0.58)';
    pCtx.beginPath();
    pCtx.moveTo(tx + 8, 114);
    pCtx.lineTo(275, 110);
    pCtx.lineTo(275, 148);
    pCtx.lineTo(tx + 8, 144);
    pCtx.closePath();
    pCtx.fill();
  }

  // Wooden stick holding the Styrofoam ball
  pxLine(tx + (bx >= tx ? 10 : -10), 156, bx, by, '#b45309', 2);

  // 3D Matte-White Styrofoam Ball (Always lit on left facing flashlight, unless eclipsed!)
  const R = 16;
  for (let dy = -R; dy <= R; dy++) {
    for (let dx = -R; dx <= R; dx++) {
      if (dx * dx + dy * dy <= R * R) {
        let col;
        if (isEclipsed) {
          col = '#7f1d1d'; // Shadowed red eclipse!
        } else if (dx <= 0) {
          // Left half facing flashlight is always brightly lit!
          col = dx < -6 ? '#ffffff' : '#fef9c3';
        } else {
          // Right half in shadow
          col = '#334155';
        }
        pCtx.fillStyle = col;
        pCtx.fillRect(Math.round(bx + dx), Math.round(by + dy), 1, 1);
      }
    }
  }
  // Crisp outline
  for (let a = 0; a < 360; a += 4) {
    const rad = (a * Math.PI) / 180;
    pxRect(bx + Math.cos(rad) * R, by + Math.sin(rad) * R, 1, 1, '#0f172a');
  }

  if (!wrong && phaseIdx === 2) {
    drawSparkle(bx + 16, by - 12, progress * Math.PI * 12, '#fde047', 1.1);
  }
  if (isEclipsed) {
    drawWarningIcon(bx, by - 22, progress * Math.PI * 2);
  }

  // Students watching from foreground
  drawCharacter(96, 256, { shirt: '#ec4899', shirtDark: '#be185d', shirtLight: '#fbcfe8', scale: 0.96, facing: 1, happy: !wrong, confused: isEclipsed });
  drawCharacter(278, 256, { shirt: '#14b8a6', shirtDark: '#0f766e', shirtLight: '#99f6e4', scale: 0.96, facing: -1, happy: !wrong, confused: isEclipsed });

  // =========================================================================
  // Right Inset Panel: What Earth Observer Sees (Actual Moon Phase!)
  // =========================================================================
  const ix = 328, iy = 40, iw = 136, ih = 152;
  pxBox(ix, iy, iw, ih, '#0f172a', isEclipsed ? '#ef4444' : '#6366f1');
  const mcx = ix + iw / 2, mcy = iy + 72, mr = 38;

  // Draw Moon phase as seen from Earth
  pxCircle(mcx, mcy, mr, '#1e293b'); // dark base
  if (isEclipsed) {
    pxCircle(mcx, mcy, mr - 2, '#991b1b'); // accidental lunar eclipse!
    pxLine(ix + 28, iy + 36, ix + iw - 28, iy + 110, '#ef4444', 4);
    pxLine(ix + iw - 28, iy + 36, ix + 28, iy + 110, '#ef4444', 4);
  } else if (phaseIdx === 0) {
    // New Moon: thin dark rim
    pCtx.strokeStyle = '#64748b';
    pCtx.lineWidth = 2;
    pCtx.beginPath();
    pCtx.arc(mcx, mcy, mr - 1, 0, Math.PI * 2);
    pCtx.stroke();
  } else if (phaseIdx === 1) {
    // First Quarter: right half lit!
    pCtx.fillStyle = '#fef08a';
    pCtx.beginPath();
    pCtx.arc(mcx, mcy, mr - 1, -Math.PI / 2, Math.PI / 2);
    pCtx.fill();
  } else if (phaseIdx === 2) {
    // Full Moon: 100% glowing golden disk!
    pxCircle(mcx, mcy, mr - 1, '#fde047');
    pxCircle(mcx - 10, mcy - 8, 9, '#fef9c3');
    pxCircle(mcx + 12, mcy + 6, 7, '#facc15');
  } else {
    // Last Quarter: left half lit!
    pCtx.fillStyle = '#fef08a';
    pCtx.beginPath();
    pCtx.arc(mcx, mcy, mr - 1, Math.PI / 2, Math.PI * 1.5);
    pCtx.fill();
  }

  blit();

  // Crisp Thai Labels
  const phaseNames = [
    '1) แรม 15 ค่ำ (มืดทั้งดวง)',
    '2) ขึ้น 8 ค่ำ (สว่างซีกขวา)',
    '3) ขึ้น 15 ค่ำ (เต็มดวง!)',
    '4) แรม 8 ค่ำ (สว่างซีกซ้าย)'
  ];
  drawBadge(792, 58, 'มุมมองที่คนบนโลกเห็น', { bg: '#1e1b4b', border: '#fde047', fontSize: 14 });
  drawBadge(792, 412, isEclipsed ? '✗ หัวครูบังแสง = จันทรุปราคา!' : phaseNames[phaseIdx], {
    bg: isEclipsed ? '#dc2626' : '#4338ca',
    border: isEclipsed ? '#fecaca' : '#c7d2fe',
    fontSize: 14
  });

  if (!wrong) {
    if (phaseIdx === 2) {
      drawBadge(468, 134, '✓ ยกลูกโฟมขึ้นเหนือหัว → สว่างเต็มดวง ไม่โดนบัง!', { bg: '#059669', border: '#a7f3d0', fontSize: 15 });
    } else {
      drawBadge(372, 134, 'ลูกโฟมสว่างครึ่งลูกเสมอ เปลี่ยนแค่มุมมองของเรา!', { bg: '#4f46e5', border: '#c7d2fe', fontSize: 14.5 });
    }
  } else {
    if (phaseIdx === 2) {
      drawBadge(456, 134, '✗ พลาด! ถือต่ำจนเงาหัวครูบัง → เด็กนึกว่าวันเพ็ญเกิดจากเงาบัง!', { bg: '#dc2626', border: '#fecaca', fontSize: 15 });
    } else {
      drawBadge(372, 134, 'ระวัง! ตอนหมุนไปวันเพ็ญต้องยกสูงพ้นเงาหัวครู', { bg: '#b45309', border: '#fde68a', fontSize: 14.5 });
    }
  }

  drawTopHUD('ฐาน 4 • ฉาก 1/3 : สาธิตลูกโฟม 3 มิติ 4 เฟสหลัก (00–06 น.)', wrong);
}

// ---------------------------------------------------------------------------
// ฉาก 2 : จานหมุนนักสืบ 2 ชั้น & จับกับดักพยาน 08:30 น. (06–20 น.)
// ---------------------------------------------------------------------------
function renderScene2(eng, progress, wrong) {
  const { pCtx, PW, PH, pxRect, pxBox, pxCircle, pxLine, drawSparkle, drawWarningIcon, blit, drawBadge, drawTopHUD } = eng;

  // Clean pastel desk backdrop for close-up Moon Wheel view
  pxRect(0, 0, PW, PH, '#e0e7ff');
  for (let gx = 0; gx < PW; gx += 24) pxRect(gx, 0, 1, PH, '#c7d2fe');
  for (let gy = 0; gy < PH; gy += 24) pxRect(0, gy, PW, 1, '#c7d2fe');

  // Sunlight arrows on far left
  for (let sy = 68; sy <= 228; sy += 40) {
    pxLine(12, sy, 48, sy, '#f59e0b', 3);
    pxLine(40, sy - 5, 48, sy, '#f59e0b', 2);
    pxLine(40, sy + 5, 48, sy, '#f59e0b', 2);
  }

  // Two Case Phases:
  // Phase A (0.00-0.52): Witness 1 — คุณหมอพิมพ์ (แรม 8 ค่ำ • 08:30 น. • ทิศตะวันตก) -> TRUE!
  // Phase B (0.52-1.00): Witness 2 — นายก้อง (ขึ้น 8 ค่ำ • 02:30 น. • กลางหัว) -> LIE!
  const isCaseB = progress >= 0.52;
  const subP = isCaseB ? (progress - 0.52) / 0.48 : progress / 0.52;

  // Detective Moon Wheel Center
  const wcx = 166, wcy = 148;
  const wobbleX = wrong ? Math.sin(progress * Math.PI * 16) * 6 : 0;
  const wobbleY = wrong ? Math.cos(progress * Math.PI * 12) * 5 : 0;

  // Outer Orbit Ring (Base Layer)
  pxCircle(wcx, wcy, 94, '#1e1b4b');
  pxCircle(wcx, wcy, 90, '#f8fafc');
  pCtx.strokeStyle = '#94a3b8';
  pCtx.lineWidth = 1.5;
  pCtx.setLineDash([4, 3]);
  pCtx.beginPath();
  pCtx.arc(wcx, wcy, 68, 0, Math.PI * 2);
  pCtx.stroke();
  pCtx.setLineDash([]);

  // 4 Fixed Moon Phase Disks on Outer Ring (Always lit on left, dark on right!)
  const moons = [
    { name: 'new',  x: wcx - 68, y: wcy,      active: false },
    { name: 'fq',   x: wcx,      y: wcy + 68, active: isCaseB },
    { name: 'full', x: wcx + 68, y: wcy,      active: false },
    { name: 'lq',   x: wcx,      y: wcy - 68, active: !isCaseB }
  ];

  moons.forEach(m => {
    if (m.active && !wrong) {
      pxCircle(m.x, m.y, 17, 'rgba(16, 185, 129, 0.35)');
    }
    pxCircle(m.x, m.y, 12, '#0f172a');
    // Left half yellow (lit)
    pCtx.fillStyle = '#fde047';
    pCtx.beginPath();
    pCtx.arc(m.x, m.y, 11, Math.PI / 2, Math.PI * 1.5);
    pCtx.fill();
  });

  // Inner Rotating Earth & Observer Horizon Dial (Top Layer)
  // Angle definition:
  // 0 rad = observer pointing straight left (12:00 Noon, facing Sun)
  // +PI/2 = pointing down (18:00 Sunset)
  // +PI = pointing right (00:00 Midnight)
  // -PI/2 (or 1.5*PI) = pointing up (06:00 Sunrise)
  // For 08:30 AM: slightly left of straight-up (-PI/2 - 0.65 rad)
  // For 02:30 AM: slightly right of straight-right (PI + 0.65 rad)
  const targetAngle = !isCaseB ? (-Math.PI / 2 - 0.65) : (Math.PI + 0.65);
  const startAngle = -Math.PI / 2;
  const spinFrac = wrong ? 0 : Math.min(1, subP / 0.45);
  const spinEase = spinFrac * spinFrac * (3 - 2 * spinFrac);
  const obsAngle = startAngle + (targetAngle - startAngle) * spinEase;

  const dialX = wcx + wobbleX;
  const dialY = wcy + wobbleY;

  // Earth circle
  pxCircle(dialX, dialY, 36, '#2563eb');
  pCtx.fillStyle = '#60a5fa';
  pCtx.beginPath();
  pCtx.arc(dialX, dialY, 35, Math.PI / 2, Math.PI * 1.5);
  pCtx.fill();
  // Cute green continents
  pxRect(dialX - 16, dialY - 12, 12, 9, '#22c55e');
  pxRect(dialX + 6, dialY + 4, 14, 10, '#22c55e');

  // Observer Stick Figure + Horizon Tangent Line (E = Left/Rise, W = Right/Set)
  const ox = dialX + Math.cos(obsAngle) * 36;
  const oy = dialY + Math.sin(obsAngle) * 36;
  const nx = Math.cos(obsAngle), ny = Math.sin(obsAngle);
  // Tangent vector: looking outward from Earth, Left is East (Rise), Right is West (Set)
  const tx = ny, ty = -nx; // Left-hand tangent (East)

  // Horizon line
  pxLine(ox - tx * 52, oy - ty * 52, ox + tx * 52, oy + ty * 52, '#ef4444', 2);
  // Observer dot on Earth rim
  pxCircle(ox, oy, 4, '#fbbf24');
  pxCircle(ox, oy, 2, '#0f172a');

  // Sightline from Observer to Target Moon!
  const targetMoon = isCaseB ? moons[1] : moons[3];
  if (!wrong && spinEase > 0.85) {
    if (!isCaseB) {
      // Doctor Pim (08:30 AM, Last Quarter): ABOVE horizon on the West (right) side!
      pxLine(ox, oy, targetMoon.x, targetMoon.y, '#10b981', 2);
      drawSparkle(targetMoon.x + 14, targetMoon.y - 10, progress * Math.PI * 12, '#10b981', 1.1);
    } else {
      // Security Guard Kong (02:30 AM, First Quarter): BLOCKED by Earth (below horizon)!
      pxLine(ox, oy, targetMoon.x, targetMoon.y, '#ef4444', 2);
      drawWarningIcon(targetMoon.x + 18, targetMoon.y - 8, progress * Math.PI * 2);
    }
  }

  // Brass Fastener Pin in Center (Tight gold in DO, loose wobbling in DON'T)
  pxCircle(dialX, dialY, wrong ? 6 : 4, wrong ? '#ef4444' : '#fbbf24');
  pxCircle(dialX, dialY, 2, '#78350f');
  if (wrong) {
    drawWarningIcon(dialX, dialY - 18, progress * Math.PI * 2);
  }

  // =========================================================================
  // Right Side: Witness Testimony Verification Card
  // =========================================================================
  const cx = 282, cy = 44, cw = 184, ch = 196;
  pxBox(cx, cy, cw, ch, '#ffffff', wrong ? '#ef4444' : '#4f46e5', '#eef2ff');
  pxRect(cx + 2, cy + 2, cw - 4, 26, !isCaseB ? '#0284c7' : '#7c3aed');

  // Checklist lines inside card
  pxBox(cx + 12, cy + 84, 160, 28, '#f8fafc', '#cbd5e1');
  pxBox(cx + 12, cy + 118, 160, 28, '#f8fafc', '#cbd5e1');
  pxBox(cx + 12, cy + 154, 160, 32, !wrong ? (!isCaseB ? '#dcfce7' : '#fee2e2') : '#fee2e2', !wrong ? (!isCaseB ? '#10b981' : '#ef4444') : '#ef4444');

  blit();

  // Crisp High-Res Thai HUD & Testimony Card Text
  drawBadge(116, 130, 'แสงอาทิตย์', { bg: '#d97706', border: '#fde047', fontSize: 13.5, padX: 8, padY: 4 });
  if (!wrong && spinEase > 0.85) {
    const ePos = { x: (ox + tx * 44) * 2, y: (oy + ty * 44) * 2 };
    const wPos = { x: (ox - tx * 44) * 2, y: (oy - ty * 44) * 2 };
    drawBadge(ePos.x, ePos.y, 'E (ขึ้น)', { bg: '#059669', border: '#fff', fontSize: 12.5, padX: 6, padY: 3 });
    drawBadge(wPos.x, wPos.y, 'W (ตก)', { bg: '#e11d48', border: '#fff', fontSize: 12.5, padX: 6, padY: 3 });
  }

  if (!isCaseB) {
    drawBadge(748, 114, 'พยาน 1 : คุณหมอพิมพ์ (กับดักยอดฮิต!)', { bg: '#0369a1', border: '#bae6fd', fontSize: 14.5 });
    drawBadge(748, 196, 'อ้าง: แรม 8 ค่ำ • เวลา 08:30 น. • ทิศตะวันตก', { bg: '#1e293b', border: '#94a3b8', fontSize: 13.5 });
    drawBadge(748, 264, 'จานหมุน: ขึ้น 00:00 → สูงสุด 06:00 → ตก 12:00', { bg: '#334155', border: '#cbd5e1', fontSize: 13 });
    if (!wrong) {
      drawBadge(748, 340, '✓ พูดจริง! 08:30 น. ลอยอยู่ทางทิศตะวันตกตอนเช้า', { bg: '#059669', border: '#a7f3d0', fontSize: 14 });
    } else {
      drawBadge(748, 340, '✗ เดาผิด! รีบกาว่าโกหกโดยไม่ยอมหมุนจาน!', { bg: '#dc2626', border: '#fecaca', fontSize: 14 });
    }
  } else {
    drawBadge(748, 114, 'พยาน 2 : นายก้อง (รปภ.)', { bg: '#6d28d9', border: '#ddd6fe', fontSize: 14.5 });
    drawBadge(748, 196, 'อ้าง: ขึ้น 8 ค่ำ • เวลา 02:30 น. • กลางศีรษะ', { bg: '#1e293b', border: '#94a3b8', fontSize: 13.5 });
    drawBadge(748, 264, 'จานหมุน: ขึ้น 12:00 → สูงสุด 18:00 → ตก 00:00', { bg: '#334155', border: '#cbd5e1', fontSize: 13 });
    if (!wrong) {
      drawBadge(748, 340, '✗ โกหก! ขึ้น 8 ค่ำตกตั้งแต่เที่ยงคืนแล้ว!', { bg: '#dc2626', border: '#fecaca', fontSize: 14.5 });
    } else {
      drawBadge(748, 340, '✗ หมุดจานหมุนหลวม แผ่นเลื่อนอ่านเวลาเพี้ยนหมด!', { bg: '#dc2626', border: '#fecaca', fontSize: 14 });
    }
  }

  drawTopHUD('ฐาน 4 • ฉาก 2/3 : จานหมุนนักสืบ & กับดัก 08:30 น. (06–20 น.)', wrong);
}

// ---------------------------------------------------------------------------
// ฉาก 3 : โบนัสหมุนจานสด 30 วินาที & รีเซ็ตจานหมุนก่อนออก (20–30 น.)
// ---------------------------------------------------------------------------
function renderScene3(eng, progress, wrong) {
  const { pCtx, PW, PH, pxRect, pxBox, pxCircle, pxLine, drawSparkle, drawWarningIcon, drawCharacter, blit, drawBadge, drawTopHUD } = eng;

  // Bright cheerful classroom top-3/4 view
  pxRect(0, 0, PW, 78, '#eef2ff');
  pxRect(0, 78, PW, PH - 78, '#f3e5c7');
  for (let fx = 0; fx < PW; fx += 32) pxRect(fx, 78, 1, PH - 78, '#e6d3ad');
  for (let fy = 104; fy < PH; fy += 28) pxRect(0, fy, PW, 1, '#e6d3ad');

  // Sunny window & Whiteboard
  pxBox(16, 16, 74, 44, '#7dd3fc', '#475569', '#e0f2fe');
  pxCircle(36, 30, 6, '#fde047');
  pxBox(118, 12, 244, 50, '#ffffff', '#334155', '#e2e8f0');
  pxBox(378, 16, 86, 36, wrong ? '#7f1d1d' : '#312e81', wrong ? '#f87171' : '#a5b4fc');

  // 4 Group Desks
  const desks = [
    { x: 74,  y: 122, color: '#f472b6', dark: '#be185d' },
    { x: 318, y: 122, color: '#38bdf8', dark: '#0369a1' },
    { x: 318, y: 204, color: '#34d399', dark: '#047857' },
    { x: 74,  y: 204, color: '#fbbf24', dark: '#b45309' }
  ];

  // Teacher Desk at front
  pxBox(204, 78, 72, 24, '#6366f1', '#1e1b4b', '#a5b4fc');

  // Teacher movement:
  // In DO: Teacher walks briskly between all 4 desks giving live 30-sec wheel challenges!
  // In DON'T: Teacher stays seated/standing passively at front desk!
  let tx = 240, ty = 84, tFacing = 1, tWalk = 0;
  if (!wrong) {
    const waypoints = [
      { x: 174, y: 128, f: -1 },
      { x: 304, y: 128, f: 1 },
      { x: 304, y: 206, f: 1 },
      { x: 174, y: 206, f: -1 }
    ];
    const seg = Math.min(3, Math.floor(progress * 4));
    const wp = waypoints[seg];
    tx = wp.x;
    ty = wp.y;
    tFacing = wp.f;
    tWalk = progress * 48;
  }

  drawCharacter(tx, ty, {
    shirt: '#4f46e5',
    shirtDark: '#3730a3',
    shirtLight: '#a5b4fc',
    scale: 0.94,
    facing: tFacing,
    walkPhase: tWalk,
    armRaise: !wrong ? 0.85 : 0.15,
    glasses: true,
    lanyard: true,
    happy: !wrong,
    sweat: wrong
  });

  if (wrong) {
    drawWarningIcon(240, 34, progress * Math.PI * 2);
  }

  const isResetPhase = !wrong && progress >= 0.65;

  // Draw 4 Student Group Desks + Spinning Moon Wheels!
  desks.forEach((d, idx) => {
    pxBox(d.x, d.y, 88, 36, '#e5b887', '#5c3d2e', '#f5d5b0', '#c4925e');
    pxRect(d.x + 2, d.y + 31, 84, 3, d.color);

    drawCharacter(d.x + 18, d.y + 4, {
      shirt: d.color,
      shirtDark: d.dark,
      scale: 0.68,
      armRaise: !wrong && !isResetPhase ? 0.8 : 0.2,
      happy: !wrong,
      confused: wrong
    });
    drawCharacter(d.x + 70, d.y + 4, {
      shirt: desks[(idx + 1) % 4].color,
      shirtDark: desks[(idx + 1) % 4].dark,
      scale: 0.68,
      happy: !wrong,
      confused: wrong
    });

    if (!wrong) {
      // Mini Moon Wheel + clean sleeve on desk
      pxCircle(d.x + 36, d.y + 16, 8, '#4f46e5');
      pxCircle(d.x + 36, d.y + 16, 4, '#fde047');
      pxBox(d.x + 50, d.y + 9, 18, 15, '#ffffff', '#334155');
      if (!isResetPhase) {
        drawSparkle(d.x + 44, d.y + 4, progress * Math.PI * 12 + idx, '#fde047', 0.85);
      } else {
        // Neat stacked checkmark during reset
        pxLine(d.x + 54, d.y + 17, d.x + 57, d.y + 20, '#10b981', 2);
        pxLine(d.x + 57, d.y + 20, d.x + 63, d.y + 12, '#10b981', 2);
      }
    } else {
      // DON'T: Messy un-wiped sleeves & crooked wheels left scattered!
      pxCircle(d.x + 26 + (idx % 2) * 14, d.y + 18, 8, '#94a3b8');
      pxBox(d.x + 48, d.y + 11, 18, 15, '#cbd5e1', '#ef4444');
    }
  });

  blit();

  // Crisp High-Res Thai HUD Overlays
  if (!wrong) {
    const min = Math.floor(20 + progress * 10);
    drawBadge(842, 68, `⏱ ${min}:00 / 30:00`, { bg: '#312e81', border: '#a5b4fc', fontSize: 16 });

    if (!isResetPhase) {
      drawBadge(480, 74, '⚡ เดินสุ่มโจทย์ลับสดหน้าโต๊ะ! หมุนจานตอบใน 30 วิ (+2 โบนัส)', {
        bg: '#4f46e5', border: '#fde047', fontSize: 15.5
      });
      drawBadge(236, 340, 'กลุ่ม 1 (+2!)', { bg: '#be185d', border: '#fbcfe8', fontSize: 13.5, padX: 8, padY: 3 });
      drawBadge(724, 340, 'กลุ่ม 2 (+2!)', { bg: '#0369a1', border: '#bae6fd', fontSize: 13.5, padX: 8, padY: 3 });
      drawBadge(724, 504, 'กลุ่ม 3 (+2!)', { bg: '#047857', border: '#a7f3d0', fontSize: 13.5, padX: 8, padY: 3 });
      drawBadge(236, 504, 'กลุ่ม 4 (+2!)', { bg: '#b45309', border: '#fde68a', fontSize: 13.5, padX: 8, padY: 3 });
    } else {
      drawBadge(480, 74, '✓ ลบซองใส + เช็กหมุดจานหมุนให้แน่น + ปั๊มตราพาสปอร์ต!', {
        bg: '#059669', border: '#a7f3d0', fontSize: 15.5
      });
      drawBadge(480, 496, '🌟 ภาพจำปิดฐาน: ดวงจันทร์ขึ้นช้าลงวันละ ~50 นาที เหมือนนาฬิกาอวกาศ!', {
        bg: '#1b2845', border: '#fde047', fontSize: 15
      });
    }
  } else {
    drawBadge(842, 68, '⏱ 30:00 หมดเวลา!', { bg: '#991b1b', border: '#fca5a5', fontSize: 16 });
    drawBadge(480, 74, '✗ ครูยืนอ่านเฉลยหน้าห้องอย่างเดียว + ไม่เช็กจานหมุนก่อนออก!', {
      bg: '#dc2626', border: '#fecaca', fontSize: 15.5
    });
    drawBadge(480, 496, '✗ ซองใบงานยังไม่ลบ & หมุดจานหมุนหลวมค้างไว้ให้รอบถัดไป!', {
      bg: '#991b1b', border: '#fca5a5', fontSize: 14.5
    });
  }

  drawTopHUD('ฐาน 4 • ฉาก 3/3 : โบนัสหมุนจานสด 30 วิ & รีเซ็ต (20–30 น.)', wrong);
}