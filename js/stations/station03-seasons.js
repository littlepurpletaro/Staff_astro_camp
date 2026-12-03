// ============================================================================
// ฐานที่ 3 : การเกิดฤดูกาล (ฉบับห้องมืด 30 นาที — โทนสดใสสไตล์เกม 32-Bit)
// ============================================================================
export default {
  id: 'station03',
  num: 3,
  code: 'CSI-03',
  shortName: 'ฤดูกาล (ห้องมืด)',
  title: 'ฐานที่ 3 : การเกิดฤดูกาล (ฉบับห้องมืด 30 นาที)',
  subtitle: 'ห้องมืด 15 น. (ลูกบอลเสียบไม้ + มือถือแกนทิชชู) → เปิดไฟ 15 น. (ใบงานทีม + Peer Check)',
  color: '#10b981',
  colorDark: '#047857',
  softBg: '#ecfdf5',
  ready: true,

  scenes: [
    {
      time: '00–05 น. • ห้องมืด',
      title: '1. สาธิตลูกบอลเสียบไม้',
      sub: 'ชี้แกนไปป้ายดาวเหนือคงที่ (ไม่ต้องมีลูกโลก)',
      do: {
        tag: '✓ วิธีสาธิตที่ถูกต้อง (00–05 น.)',
        title: 'ติดป้าย “★ ทิศดาวเหนือ” บนผนัง แล้วเดินชี้ปลายไม้ไปทิศเดิมตลอด',
        body: 'ปิดไฟห้องมืด ตั้งไฟฉายแรงสูงกลางโต๊ะแทนดวงอาทิตย์ ครูถือลูกบอลเสียบไม้เอียงแกน 23.5° เดินเทียบแค่ 2 จุด (ฝั่งซ้าย = 21 มิ.ย. ซีกเหนือเอียงรับแสงตรง / ฝั่งขวา = 22 ธ.ค. ซีกใต้เอียงรับแสงตรง) เด็กเข้าใจแก่นเรื่องฤดูกาลทันทีโดยไม่ต้องใช้ลูกโลกตั้งโต๊ะ',
        tip: '💡 คำพูดแนะนำของครู: “สังเกตปลายไม้ของครูนะ ครูไม่ได้หมุนแกนเลย ชี้ไปป้ายดาวเหนือเดิมตลอด แต่พอเดินมาอีกฝั่ง ซีกใต้กลับเป็นฝ่ายเอียงรับแดดตรงแทน!”'
      },
      dont: {
        tag: '✗ จุดพลาดบ่อยหน้างาน — ระวัง!',
        title: 'เผลอบิดข้อมือหมุนแกนลูกบอลหันเข้าหาไฟฉายตามตัว',
        body: 'ข้อผิดพลาดอันดับ 1 ตอนเดินวนรอบไฟฉายคือครูหรือเด็กมักเผลอบิดข้อมือให้ขั้วโลกเหนือหันเข้าหาดวงอาทิตย์ตลอดทาง ทำให้ซีกโลกเหนือกลายเป็นฤดูร้อนทั้งปี เด็กจะสับสนทันทีว่าทำไมเดือนธันวาคมญี่ปุ่นถึงหนาว',
        tip: '🛠️ วิธีแก้: แปะป้าย “★ ทิศดาวเหนือ” ไว้บนผนังด้านใดด้านหนึ่งของห้องก่อนเริ่มเสมอ เพื่อล็อกสายตาและข้อมือให้ชี้ไปจุดเดิม'
      }
    },
    {
      time: '05–15 น. • ห้องมืด',
      title: '2. แล็บมือถือ + แกนทิชชู',
      sub: 'วางมือนิ่ง แล้วเอียงแฟ้มกระดาษกราฟ 90° → 30°',
      do: {
        tag: '✓ วิธีทดลองที่ถูกต้อง (05–15 น.)',
        title: 'ครอบแกนทิชชูบนแฟลชมือถือวางนิ่งๆ แล้ว “เอนแฟ้มกระดาษกราฟ” แทน',
        body: 'ให้เด็กวางมือถือที่ครอบแกนทิชชูแล้วหนุนบนกองสมุดหรือกล่องให้นิ่งๆ ห่างแฟ้ม 5–10 ซม. วาดวงกลมตอนตั้งแฟ้มตรง 90° (สีน้ำเงิน) แล้วเอนแฟ้มลง ~30° วาดวงรี (สีแดง) ทับลงแผ่นเดิม เด็กจะเห็นคาตาในห้องมืดเลยว่าวงแสงยืดยาว ~2 เท่า และแสงจางลงครึ่งหนึ่ง',
        tip: '💡 คำพูดแนะนำของครู: “อย่าขยับมือถือนะ! เอียงแค่แฟ้มอย่างเดียว แล้วนับช่องแนวยาวเทียบกันดูสิว่าวงสีแดงยืดออกกี่เท่า และสว่างจางลงไหม?”'
      },
      dont: {
        tag: '✗ จุดพลาดบ่อยหน้างาน — ระวัง!',
        title: 'ส่องแฟลชมือถือเปลือย (ไม่ครอบแกนทิชชู) และถือเอียงมือถือด้วยมือเปล่า',
        body: 'แฟลชมือถือออกแบบให้กระจายแสงบานกว้าง ถ้าไม่ครอบแกนทิชชูแสงจะสว่างฟุ้งเต็มกระดาษจนหาขอบวาดไม่ได้ และถ้าให้เด็กถือเอียงมือถือเอง มือจะสั่น ระยะห่างใกล้–ไกลเพี้ยนจนเทียบสัดส่วน 2 เท่าไม่ได้',
        tip: '🛠️ วิธีแก้: เตรียมแกนทิชชู (หรือม้วนกระดาษดำยาว 10–15 ซม.) วางรอไว้บนโต๊ะกลุ่มละ 2 อัน และย้ำให้วางมือถือพิงกล่องนิ่งๆ เสมอ'
      }
    },
    {
      time: '15–30 น. • เปิดไฟห้อง',
      title: '3. ใบงานทีม & สลับตรวจ',
      sub: 'จับผิด 4 เมือง + เป่านกหวีด Peer Check ข้ามโต๊ะ',
      do: {
        tag: '✓ วิธีบริหารเวลาที่ถูกต้อง (15–30 น.)',
        title: 'เปิดไฟทำใบงานทีม 7 นาที + เป่านกหวีดสลับตรวจข้ามโต๊ะ (Peer Check)',
        body: 'นาทีที่ 15 เปิดไฟห้องให้สว่างทันที แจกใบงานทีม (กลุ่มละ 1 แผ่น) ช่วยกันติ๊กจับผิด 4 เมือง ครบนาทีที่ 22 เป่านกหวีด “วางปากกา! สลับใบงานให้โต๊ะข้างๆ ตรวจ” ครูชูลูกบอลเฉลยทีละเมือง ตรวจเสร็จครบ 4 กลุ่มใน 5 นาที เหลือเวลาสรุปหักมุมเดือนมกราคมสบายๆ',
        tip: '💡 คำพูดปิดท้ายชวนว้าว: “ก่อนไปฐานต่อไปจำไว้ทายเพื่อนนะ — ต้นเดือนมกราคมที่ญี่ปุ่นกับบ้านเราหนาวจัด โลกกลับอยู่ใกล้ดวงอาทิตย์ที่สุดในรอบปี!”'
      },
      dont: {
        tag: '✗ จุดพลาดบ่อยหน้างาน — ระวัง!',
        title: 'ลืมเปิดไฟห้อง และเก็บใบงานมาตรวจคนเดียวหน้าชั้น',
        body: 'หากปล่อยห้องมืดสลัวเด็กจะอ่านใบงานลำบากและคิดช้า และถ้าครูเก็บใบงานทั้ง 4 กลุ่มมานั่งตรวจให้คะแนนเองทีละแผ่น จะเกิดคอขวด เด็กว่างคุยกัน และกินเวลาเลย 30 นาทีจนกระทบการเวียนฐานทั้งค่าย',
        tip: '🛠️ วิธีแก้: เปิดไฟสว่างทันทีที่ทดลองมือถือเสร็จ และใช้ระบบ Peer Check สลับโต๊ะตรวจพร้อมกัน จะคุมเวลา 30 นาทีอยู่หมัดและเด็กได้ลุ้นคะแนนสนุกมาก'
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
// ฉาก 1 : ห้องมืดโทนอินดิโก้สดใส — ครูเดินถือลูกบอลเสียบไม้ 2 ฝั่ง
// ---------------------------------------------------------------------------
function renderScene1(eng, progress, wrong) {
  const { pCtx, PW, PH, pxRect, pxBox, pxCircle, pxLine, drawSparkle, drawWarningIcon, drawCharacter, blit, drawBadge, drawTopHUD } = eng;

  // Starry vibrant indigo dark room (cozy game night tone)
  pxRect(0, 0, PW, 178, '#172554');
  for (let x = 0; x < PW; x += 28) {
    pxRect(x, 0, 1, 178, '#1e3a8a');
  }
  // Cute poster on back wall
  pxBox(102, 26, 54, 42, '#1e40af', '#0f172a', '#3b82f6');
  pxCircle(129, 47, 10, '#60a5fa');
  pxLine(115, 52, 143, 42, '#fde047', 2);

  // Drawn blackout curtains on left window
  pxBox(16, 26, 58, 82, '#312e81', '#0f172a', '#4338ca');
  for (let cx = 22; cx < 70; cx += 9) {
    pxRect(cx, 28, 3, 78, '#3730a3');
  }
  pxRect(12, 22, 66, 5, '#fbbf24');

  // Warm cozy dark wood floor
  pxRect(0, 178, PW, PH - 178, '#2d243b');
  pxRect(0, 178, PW, 4, '#4c3d63');
  for (let fy = 194; fy < PH; fy += 18) {
    pxRect(0, fy, PW, 1, '#231c2e');
  }

  // Sparkling North Star Sign on Right Wall
  pxBox(368, 22, 96, 36, wrong ? '#450a0a' : '#1e3a8a', wrong ? '#f87171' : '#fde047', wrong ? '#991b1b' : '#3b82f6');
  drawSparkle(384, 40, progress * Math.PI * 8, '#fde047', 1.1);

  // Center Table + Bright Golden Sun Lamp
  const sunX = 240, sunY = 140;
  pxBox(210, 166, 60, 11, '#a16207', '#422006', '#eab308');
  pxRect(216, 177, 6, 30, '#713f12');
  pxRect(258, 177, 6, 30, '#713f12');
  pxRect(236, 152, 8, 14, '#94a3b8');
  pxRect(228, 163, 24, 4, '#cbd5e1');

  // Multi-ring game glow for Sun
  const pulse = Math.sin(progress * Math.PI * 8) * 2.5;
  [
    { r: 86 + pulse, c: 'rgba(253, 224, 71, 0.08)' },
    { r: 60 + pulse, c: 'rgba(253, 224, 71, 0.14)' },
    { r: 38 + pulse, c: 'rgba(250, 204, 21, 0.24)' },
    { r: 22, c: 'rgba(254, 249, 195, 0.5)' }
  ].forEach(g => pxCircle(sunX, sunY, g.r, g.c));
  pxCircle(sunX, sunY, 14, '#f59e0b');
  pxCircle(sunX, sunY, 11, '#fde047');
  pxCircle(sunX - 3, sunY - 3, 5, '#ffffff');

  // Movement timeline: Left (Jun 21) -> Walk -> Right (Dec 22) -> Return
  let lerpVal = 0;
  let walking = false;
  if (progress < 0.34) lerpVal = 0;
  else if (progress < 0.54) { lerpVal = (progress - 0.34) / 0.20; walking = true; }
  else if (progress < 0.88) lerpVal = 1;
  else { lerpVal = 1 - (progress - 0.88) / 0.12; walking = true; }
  const ease = lerpVal * lerpVal * (3 - 2 * lerpVal);

  const ballX = 114 + (366 - 114) * ease;
  const ballY = 140;
  const teacherX = ballX + (ease < 0.5 ? -38 : 38);

  // Orbit dotted guide
  for (let ox = 120; ox <= 360; ox += 8) {
    if (Math.abs(ox - sunX) > 24) pxRect(ox, 174, 4, 2, 'rgba(147, 197, 253, 0.4)');
  }

  // Teacher sprite
  drawCharacter(teacherX, 204, {
    shirt: '#0ea5e9',
    shirtDark: '#0369a1',
    shirtLight: '#7dd3fc',
    scale: 1.15,
    facing: ease < 0.5 ? 1 : -1,
    walkPhase: walking ? progress * 46 : 0,
    armRaise: 0.75,
    glasses: true,
    lanyard: true,
    happy: !wrong,
    sweat: wrong && ease > 0.58
  });

  // Tilt angle: DO stays +23.5 deg; DON'T flips toward Sun (-23.5 deg)
  const tiltDeg = wrong ? (23.5 - 47 * ease) : 23.5;
  const tiltRad = (tiltDeg * Math.PI) / 180;

  // Golden parallel guide line toward North Star in DO mode
  if (!wrong) {
    for (let d = 26; d < 105; d += 7) {
      const gx = ballX + Math.sin(tiltRad) * d;
      const gy = ballY - Math.cos(tiltRad) * d;
      if (gy > 16 && gx < PW - 10) pxRect(gx, gy, 2, 2, '#fde047');
    }
  }

  // Sun rays hitting Earth ball
  const rayDir = ballX < sunX ? -1 : 1;
  for (let ry = -12; ry <= 12; ry += 8) {
    const x1 = sunX + rayDir * 24;
    const x2 = ballX - rayDir * 24;
    if (Math.abs(x2 - x1) > 10) {
      pxLine(x1, sunY + ry, x2, ballY + ry, 'rgba(253, 224, 71, 0.6)', 1);
    }
  }

  // Wooden skewer axis
  const stickLen = 30;
  const nx = ballX + Math.sin(tiltRad) * stickLen;
  const ny = ballY - Math.cos(tiltRad) * stickLen;
  const sx2 = ballX - Math.sin(tiltRad) * stickLen;
  const sy2 = ballY + Math.cos(tiltRad) * stickLen;
  pxLine(sx2, sy2, nx, ny, '#b45309', 3);
  pxLine(sx2, sy2, nx, ny, '#fde68a', 1);

  // Vibrant 32-bit Earth Ball with Day/Night shading + White Equator Tape
  const R = 18;
  const sunIsRight = ballX < sunX;
  for (let dy = -R; dy <= R; dy++) {
    for (let dx = -R; dx <= R; dx++) {
      if (dx * dx + dy * dy <= R * R) {
        const lit = sunIsRight ? (dx > -1) : (dx < 1);
        const eqDist = Math.abs(dx * Math.sin(tiltRad) - dy * Math.cos(tiltRad));
        let col;
        if (eqDist < 1.3) {
          col = lit ? '#ffffff' : '#64748b';
        } else {
          const distNorm = Math.sqrt(dx * dx + dy * dy) / R;
          if (lit) col = distNorm < 0.62 ? '#38bdf8' : '#0284c7';
          else col = distNorm < 0.68 ? '#1e293b' : '#0f172a';
        }
        pCtx.fillStyle = col;
        pCtx.fillRect(Math.round(ballX + dx), Math.round(ballY + dy), 1, 1);
      }
    }
  }
  for (let a = 0; a < 360; a += 4) {
    const rad = (a * Math.PI) / 180;
    pxRect(ballX + Math.cos(rad) * R, ballY + Math.sin(rad) * R, 1, 1, '#0f172a');
  }

  // Bright pins: Coral-Red (North / Japan) & Bright Gold (South / Australia)
  pxCircle(ballX + Math.sin(tiltRad) * 9, ballY - Math.cos(tiltRad) * 9, 2.5, '#fb7185');
  pxCircle(ballX - Math.sin(tiltRad) * 9, ballY + Math.cos(tiltRad) * 9, 2.5, '#fde047');

  // Tip indicator + sparkle or warning icon
  pxCircle(nx, ny, 3.5, wrong && ease > 0.55 ? '#ef4444' : '#34d399');
  if (!wrong && (ease < 0.25 || ease > 0.75)) {
    drawSparkle(nx + 10, ny - 6, progress * Math.PI * 10, '#a7f3d0', 0.9);
  }
  if (wrong && ease > 0.62) {
    drawWarningIcon(nx, ny - 14, progress * Math.PI * 2);
  }

  // Cheerful Students in pastel game shirts
  drawCharacter(66, 256, { shirt: '#f472b6', shirtDark: '#db2777', shirtLight: '#fbcfe8', scale: 0.96, facing: 1, happy: !wrong, confused: wrong && ease > 0.6 });
  drawCharacter(122, 260, { shirt: '#2dd4bf', shirtDark: '#0d9488', shirtLight: '#99f6e4', scale: 0.96, facing: 1, happy: !wrong, confused: wrong && ease > 0.6 });
  drawCharacter(358, 260, { shirt: '#a78bfa', shirtDark: '#7c3aed', shirtLight: '#ddd6fe', scale: 0.96, facing: -1, happy: !wrong, confused: wrong && ease > 0.6 });
  drawCharacter(414, 256, { shirt: '#fbbf24', shirtDark: '#d97706', shirtLight: '#fef08a', scale: 0.96, facing: -1, happy: !wrong, confused: wrong && ease > 0.6 });

  blit();

  // Crisp Thai Labels
  drawBadge(832, 80, '★ ป้ายทิศดาวเหนือ', {
    bg: wrong ? '#991b1b' : '#1e3a8a',
    border: wrong ? '#fca5a5' : '#fde047',
    fontSize: 15
  });
  drawBadge(480, 210, 'ไฟฉายกลางโต๊ะ (ดวงอาทิตย์)', {
    bg: '#b45309',
    border: '#fde047',
    fontSize: 14
  });

  if (ease < 0.3) {
    drawBadge(235, 168, '21 มิ.ย. : ซีกเหนือเอียงรับแสงตรง = ฤดูร้อน!', {
      bg: '#059669',
      border: '#a7f3d0',
      fontSize: 15
    });
  } else if (ease > 0.7) {
    if (!wrong) {
      drawBadge(712, 168, '22 ธ.ค. : แกนชี้ทิศเดิม → ซีกใต้ร้อน ซีกเหนือหนาว!', {
        bg: '#059669',
        border: '#a7f3d0',
        fontSize: 15
      });
    } else {
      drawBadge(680, 168, '✗ พลาด! เผลอบิดแกนหันเข้าหาไฟ ซีกเหนือเลยร้อนทั้งปี!', {
        bg: '#dc2626',
        border: '#fecaca',
        fontSize: 15
      });
      drawBadge(190, 445, '??? แล้วหน้าหนาวอยู่ไหนครับครู!', {
        bg: '#dc2626',
        border: '#ffffff',
        fontSize: 14
      });
    }
  }

  drawTopHUD('ฐาน 3 • ฉาก 1/3 : สาธิตลูกบอลเสียบไม้ (00–05 น.)', wrong);
}

// ---------------------------------------------------------------------------
// ฉาก 2 : แล็บห้องมืด — มือถือครอบแกนทิชชูวางนิ่ง + เอนแฟ้มกระดาษกราฟ
// ---------------------------------------------------------------------------
function renderScene2(eng, progress, wrong) {
  const { pCtx, PW, PH, pxRect, pxBox, pxCircle, pxLine, drawSparkle, drawWarningIcon, blit, drawBadge, drawTopHUD } = eng;

  // Deep starry-blue dark room wall + warm lab bench
  pxRect(0, 0, PW, 198, '#131d3b');
  for (let y = 18; y < 198; y += 26) {
    pxRect(0, y, PW, 1, '#1a284f');
  }
  pxRect(0, 198, PW, PH - 198, '#5c3d2e');
  pxRect(0, 198, PW, 4, '#8c5f47');
  pxRect(0, 202, PW, 2, '#3d271c');

  // Colorful Game Textbooks Stack (Supporting the phone)
  pxBox(26, 172, 96, 26, '#3b82f6', '#0f172a', '#93c5fd', '#1d4ed8');
  pxRect(34, 178, 80, 3, '#eff6ff');
  pxBox(32, 152, 86, 20, '#10b981', '#0f172a', '#6ee7b7', '#047857');
  pxRect(40, 158, 70, 2, '#ecfdf5');

  // Animation Phases: 90 deg -> tilt -> ~30 deg -> return
  let tiltFrac = 0;
  if (progress < 0.40) tiltFrac = 0;
  else if (progress < 0.56) tiltFrac = (progress - 0.40) / 0.16;
  else if (progress < 0.90) tiltFrac = 1;
  else tiltFrac = 1 - (progress - 0.90) / 0.10;
  const ease = tiltFrac * tiltFrac * (3 - 2 * tiltFrac);

  // Smartphone position (Steady in DO, shaky hand in DON'T)
  let phoneX = 38, phoneY = 136, phoneTilt = 0;
  if (wrong) {
    phoneX = 48 + Math.sin(progress * Math.PI * 6) * 16;
    phoneY = 122 + Math.sin(progress * Math.PI * 18) * 3.5;
    phoneTilt = Math.sin(progress * Math.PI * 4) * 0.24;
  }

  pCtx.save();
  pCtx.translate(Math.round(phoneX + 34), Math.round(phoneY + 8));
  pCtx.rotate(phoneTilt);
  pxBox(-34, -8, 68, 16, '#334155', '#020617', '#64748b');
  pxRect(-26, -5, 48, 10, '#38bdf8');
  pxRect(28, -4, 6, 8, '#fde047'); // LED flash
  pCtx.restore();

  // Cardboard Tissue Roll Tube (only in DO mode)
  if (!wrong) {
    pxBox(104, 131, 50, 25, '#d99152', '#451a03', '#f3bc82', '#a16207');
    pxLine(116, 132, 126, 155, '#a16207', 1);
    pxLine(132, 132, 142, 155, '#a16207', 1);
    // Pastel mint masking tape
    pxBox(99, 133, 9, 21, '#a7f3d0', '#065f46');
  }

  // Clipboard Pivot on Desk
  const pivotX = 248, pivotY = 196, boardLen = 112;
  const boardAngle = wrong ? 0.15 : ease * (Math.PI / 3);
  const topX = pivotX + Math.sin(boardAngle) * boardLen;
  const topY = pivotY - Math.cos(boardAngle) * boardLen;

  // Light Beam
  if (!wrong) {
    const beamTopY = 134, beamBotY = 154;
    const tanA = Math.tan(boardAngle);
    const hitTopX = pivotX + (pivotY - beamTopY) * tanA;
    const hitBotX = pivotX + (pivotY - beamBotY) * tanA;

    pCtx.fillStyle = 'rgba(253, 224, 71, 0.25)';
    pCtx.beginPath();
    pCtx.moveTo(154, beamTopY - 2);
    pCtx.lineTo(hitTopX, beamTopY - 2);
    pCtx.lineTo(hitBotX, beamBotY + 2);
    pCtx.lineTo(154, beamBotY + 2);
    pCtx.closePath();
    pCtx.fill();

    pCtx.fillStyle = 'rgba(254, 249, 195, 0.42)';
    pCtx.beginPath();
    pCtx.moveTo(154, beamTopY + 3);
    pCtx.lineTo(hitTopX, beamTopY + 3);
    pCtx.lineTo(hitBotX, beamBotY - 3);
    pCtx.lineTo(154, beamBotY - 3);
    pCtx.closePath();
    pCtx.fill();

    pxLine(hitBotX - 1, beamBotY, hitTopX - 1, beamTopY, ease > 0.5 ? '#fb7185' : '#38bdf8', 4);
  } else {
    const ex = phoneX + 74, ey = phoneY + 8;
    pCtx.fillStyle = 'rgba(253, 224, 71, 0.28)';
    pCtx.beginPath();
    pCtx.moveTo(ex, ey);
    pCtx.lineTo(344, 18);
    pCtx.lineTo(344, 222);
    pCtx.closePath();
    pCtx.fill();
    drawWarningIcon(phoneX + 35, phoneY - 14, progress * Math.PI * 2);
  }

  // Clipboard & Graph Paper side profile
  pxLine(pivotX, pivotY, topX, topY, '#b45309', 6);
  pxLine(pivotX - 2, pivotY, topX - 2, topY, '#ffffff', 3);
  pxCircle(pivotX, pivotY, 4.5, '#fbbf24');

  // Constant distance ruler
  if (!wrong) {
    pxLine(156, 186, 244, 186, '#93c5fd', 1);
    pxRect(156, 183, 1, 7, '#93c5fd');
    pxRect(244, 183, 1, 7, '#93c5fd');
  }

  // Inset Front-View Graph Paper Panel (Right Side)
  const ix = 350, iy = 42, iw = 114, ih = 144;
  pxBox(ix, iy, iw, ih, '#ffffff', wrong ? '#ef4444' : '#fde047');
  for (let gx = ix + 8; gx < ix + iw - 2; gx += 8) pxRect(gx, iy + 2, 1, ih - 4, '#dbeafe');
  for (let gy = iy + 8; gy < iy + ih - 2; gy += 8) pxRect(ix + 2, gy, iw - 4, 1, '#dbeafe');

  const gcx = ix + iw / 2;
  const gcy = iy + ih / 2;

  if (!wrong) {
    // Blue 90-deg circle
    pCtx.fillStyle = ease < 0.5 ? 'rgba(250, 204, 21, 0.72)' : 'rgba(56, 189, 248, 0.16)';
    pCtx.beginPath();
    pCtx.arc(gcx, gcy, 22, 0, Math.PI * 2);
    pCtx.fill();
    pCtx.strokeStyle = '#0284c7';
    pCtx.lineWidth = 2.2;
    pCtx.stroke();

    // Red ~30-deg stretched & dimmer ellipse
    if (ease > 0.05) {
      const ry = 22 + 22 * ease;
      const alpha = 0.65 - 0.38 * ease;
      pCtx.fillStyle = `rgba(250, 204, 21, ${alpha.toFixed(2)})`;
      pCtx.beginPath();
      pCtx.ellipse(gcx, gcy, 22, ry, 0, 0, Math.PI * 2);
      pCtx.fill();
      pCtx.strokeStyle = '#e11d48';
      pCtx.lineWidth = 2.2;
      pCtx.stroke();
    }
    if (ease > 0.85) {
      drawSparkle(ix + iw - 12, iy + 14, progress * Math.PI * 10, '#10b981', 0.9);
    }
  } else {
    pCtx.fillStyle = 'rgba(253, 224, 71, 0.6)';
    pCtx.fillRect(ix + 2, iy + 2, iw - 4, ih - 4);
    pxLine(ix + 22, iy + 32, ix + iw - 22, iy + ih - 32, '#dc2626', 4);
    pxLine(ix + iw - 22, iy + 32, ix + 22, iy + ih - 32, '#dc2626', 4);
  }

  blit();

  // High-res Thai Badges
  if (!wrong) {
    drawBadge(144, 232, 'มือถือวางนิ่งบนกองสมุด', { bg: '#1e3a8a', border: '#38bdf8', fontSize: 14 });
    drawBadge(260, 232, 'แกนทิชชู', { bg: '#b45309', border: '#fde047', fontSize: 14 });
    drawBadge(400, 394, 'ห่างคงที่ 5–10 ซม.', { bg: '#0f172a', border: '#93c5fd', fontSize: 13.5 });

    if (ease < 0.5) {
      drawBadge(525, 126, 'ท่าที่ 1 : ตั้งแฟ้มตรง 90° (วาดสีน้ำเงิน)', { bg: '#0284c7', border: '#bae6fd', fontSize: 15 });
      drawBadge(814, 408, 'วงกลมเล็ก • แสงจ้า 100%', { bg: '#0284c7', border: '#bae6fd', fontSize: 14 });
    } else {
      drawBadge(592, 126, 'ท่าที่ 2 : เอนแฟ้มเฉียง ~30° (วาดสีแดง)', { bg: '#e11d48', border: '#fecdd3', fontSize: 15 });
      drawBadge(814, 408, 'ยืดยาว ~2 เท่า • แสงจางลง 50%!', { bg: '#e11d48', border: '#fecdd3', fontSize: 14 });
    }
    drawBadge(814, 60, 'ภาพบนกระดาษกราฟ', { bg: '#1b2845', border: '#fde047', fontSize: 14 });
  } else {
    drawBadge(245, 170, '✗ ไม่ครอบแกนทิชชู + มือถือสั่นขยับไปมา!', { bg: '#dc2626', border: '#fecaca', fontSize: 15 });
    drawBadge(814, 60, 'ภาพบนกระดาษกราฟ', { bg: '#991b1b', border: '#fca5a5', fontSize: 14 });
    drawBadge(814, 408, '✗ แสงฟุ้งทั้งแผ่น หาขอบวาดไม่ได้!', { bg: '#dc2626', border: '#fecaca', fontSize: 14 });
  }

  drawTopHUD('ฐาน 3 • ฉาก 2/3 : แล็บมือถือ + แกนทิชชู (05–15 น.)', wrong);
}

// ---------------------------------------------------------------------------
// ฉาก 3 : เปิดไฟห้องสดใส — ใบงานทีม 4 เมือง & สลับตรวจ Peer Check
// ---------------------------------------------------------------------------
function renderScene3(eng, progress, wrong) {
  const { pCtx, PW, PH, pxRect, pxBox, pxCircle, pxLine, drawSparkle, drawWarningIcon, drawCharacter, blit, drawBadge, drawTopHUD } = eng;

  // Bright cheerful pastel classroom in DO vs dim dreary room in DON'T
  pxRect(0, 0, PW, 78, wrong ? '#1e293b' : '#fef9e7');
  pxRect(0, 78, PW, PH - 78, wrong ? '#283147' : '#f3e5c7');
  for (let fx = 0; fx < PW; fx += 32) {
    pxRect(fx, 78, 1, PH - 78, wrong ? '#1e2538' : '#e6d3ad');
  }
  for (let fy = 104; fy < PH; fy += 28) {
    pxRect(0, fy, PW, 1, wrong ? '#1e2538' : '#e6d3ad');
  }

  // Sunny blue-sky windows on left wall (bright in DO, dark in DON'T)
  pxBox(16, 16, 74, 44, wrong ? '#0f172a' : '#7dd3fc', '#475569', wrong ? null : '#e0f2fe');
  if (!wrong) {
    pxCircle(36, 30, 6, '#fde047'); // cute sun outside window
    pxRect(52, 34, 24, 8, '#ffffff'); // fluffy cloud
  }
  pxRect(52, 16, 2, 44, '#475569');

  // Whiteboard at front
  pxBox(118, 12, 244, 50, wrong ? '#334155' : '#ffffff', '#334155', '#e2e8f0');

  // Ceiling Lamp
  pxBox(190, 2, 100, 7, wrong ? '#475569' : '#fef08a', '#1e293b');
  if (!wrong) {
    pCtx.fillStyle = 'rgba(254, 249, 195, 0.18)';
    pCtx.fillRect(0, 0, PW, PH);
  }

  // 4 Colorful Group Islands
  const desks = [
    { x: 74,  y: 122, color: '#f472b6', dark: '#be185d' },
    { x: 318, y: 122, color: '#38bdf8', dark: '#0369a1' },
    { x: 318, y: 204, color: '#34d399', dark: '#047857' },
    { x: 74,  y: 204, color: '#fbbf24', dark: '#b45309' }
  ];

  const isSwap = !wrong && progress >= 0.36 && progress < 0.58;
  const isGraded = !wrong && progress >= 0.58;
  const swapFrac = isSwap ? (progress - 0.36) / 0.22 : 0;
  const swapEase = swapFrac * swapFrac * (3 - 2 * swapFrac);

  // Teacher Desk & Teacher
  pxBox(204, 78, 72, 24, '#d97706', '#451a03', '#fbbf24');
  drawCharacter(240, 84, {
    shirt: '#0ea5e9',
    shirtDark: '#0369a1',
    shirtLight: '#7dd3fc',
    scale: 0.92,
    armRaise: isGraded || (isSwap && Math.sin(progress * 40) > 0) ? 0.9 : 0.25,
    glasses: true,
    lanyard: true,
    happy: !wrong,
    sweat: wrong
  });

  if (isGraded) {
    pxLine(254, 62, 267, 44, '#d97706', 2);
    pxCircle(261, 53, 6.5, '#38bdf8');
    drawSparkle(274, 42, progress * Math.PI * 10, '#fbbf24', 0.9);
  }

  // Paper stack + warning icon in DON'T
  if (wrong) {
    for (let p = 0; p < 6; p++) {
      pxBox(212 + (p % 2) * 2, 74 - p * 3, 24, 14, '#ffffff', '#64748b');
    }
    drawWarningIcon(240, 32, progress * Math.PI * 2);
  }

  // Digital Timer Box
  pxBox(378, 16, 86, 36, wrong ? '#7f1d1d' : '#065f46', wrong ? '#f87171' : '#34d399');

  // 4 Group Desks + Kids
  desks.forEach((d, idx) => {
    pxBox(d.x, d.y, 88, 36, '#e5b887', '#5c3d2e', '#f5d5b0', '#c4925e');
    // Group color stripe on desk front
    pxRect(d.x + 2, d.y + 31, 84, 3, d.color);

    drawCharacter(d.x + 18, d.y + 4, { shirt: d.color, shirtDark: d.dark, scale: 0.68, happy: isGraded, confused: wrong });
    drawCharacter(d.x + 70, d.y + 4, { shirt: desks[(idx + 1) % 4].color, shirtDark: desks[(idx + 1) % 4].dark, scale: 0.68, happy: isGraded, confused: wrong });

    if (!isSwap && !wrong) {
      pxBox(d.x + 32, d.y + 7, 24, 20, '#ffffff', '#334155');
      pxRect(d.x + 36, d.y + 11, 16, 2, '#94a3b8');
      pxRect(d.x + 36, d.y + 15, 12, 2, '#94a3b8');
      pxRect(d.x + 36, d.y + 19, 14, 2, '#94a3b8');
      if (isGraded) {
        pxLine(d.x + 47, d.y + 18, d.x + 50, d.y + 22, '#10b981', 2);
        pxLine(d.x + 50, d.y + 22, d.x + 56, d.y + 12, '#10b981', 2);
        drawSparkle(d.x + 60, d.y + 6, progress * Math.PI * 10 + idx, '#fbbf24', 0.7);
      }
    }
  });

  // Flying Worksheet Swap Animation (Clockwise 1 -> 2 -> 3 -> 4 -> 1)
  if (isSwap) {
    desks.forEach((d, idx) => {
      const next = desks[(idx + 1) % 4];
      const px = d.x + 32 + (next.x - d.x) * swapEase;
      const py = d.y + 7 + (next.y - d.y) * swapEase - Math.sin(swapEase * Math.PI) * 16;
      pxBox(px, py, 24, 20, '#fef08a', '#d97706');
      pxRect(px + 4, py + 5, 16, 2, '#b45309');
      pxRect(px + 4, py + 10, 12, 2, '#b45309');
    });
  }

  blit();

  // Crisp Thai HUD Overlays
  if (!wrong) {
    const min = Math.floor(15 + progress * 15);
    drawBadge(842, 68, `⏱ ${min}:00 / 30:00`, { bg: '#065f46', border: '#6ee7b7', fontSize: 16 });

    drawBadge(236, 340, isGraded ? 'กลุ่ม 1 (+10!)' : 'กลุ่ม 1', { bg: '#be185d', border: '#fbcfe8', fontSize: 13.5, padX: 9, padY: 4 });
    drawBadge(724, 340, isGraded ? 'กลุ่ม 2 (+10!)' : 'กลุ่ม 2', { bg: '#0369a1', border: '#bae6fd', fontSize: 13.5, padX: 9, padY: 4 });
    drawBadge(724, 504, isGraded ? 'กลุ่ม 3 (+10!)' : 'กลุ่ม 3', { bg: '#047857', border: '#a7f3d0', fontSize: 13.5, padX: 9, padY: 4 });
    drawBadge(236, 504, isGraded ? 'กลุ่ม 4 (+10!)' : 'กลุ่ม 4', { bg: '#b45309', border: '#fde68a', fontSize: 13.5, padX: 9, padY: 4 });

    if (progress < 0.36) {
      drawBadge(480, 74, 'เปิดไฟสว่าง! ทีมช่วยกันติ๊กจับผิด 4 เมือง (15–22 น.)', { bg: '#2563eb', border: '#bfdbfe', fontSize: 15.5 });
    } else if (isSwap) {
      drawBadge(480, 74, '📢 ปรี๊ดด! วางปากกา — สลับใบงานให้โต๊ะข้างๆ ตรวจ!', { bg: '#d97706', border: '#fef08a', fontSize: 16 });
    } else {
      drawBadge(480, 74, '✓ ครูชูลูกบอลเฉลยสด ตรวจครบ 4 กลุ่มใน 5 นาที!', { bg: '#059669', border: '#a7f3d0', fontSize: 15.5 });
      drawBadge(480, 398, '🌟 โบนัสหักมุม: มกราคมโลกอยู่ใกล้ดวงอาทิตย์ที่สุด!', { bg: '#1e3a8a', border: '#fde047', fontSize: 15.5 });
    }
  } else {
    const overMin = 30 + Math.floor(progress * 8);
    drawBadge(842, 68, `⏱ ${overMin}:20 เลยเวลา!`, { bg: '#991b1b', border: '#fca5a5', fontSize: 16 });
    drawBadge(480, 74, '✗ ลืมเปิดไฟห้อง + ครูเก็บมานั่งตรวจเองคนเดียว = คอขวด!', { bg: '#dc2626', border: '#fecaca', fontSize: 15.5 });
    drawBadge(480, 222, 'ตรวจไม่ทันแล้ว... กลุ่มรอบหน้ายืนรอหน้าห้อง!', { bg: '#991b1b', border: '#fca5a5', fontSize: 14 });
    drawBadge(236, 340, 'นั่งรอว่าง...', { bg: '#334155', border: '#94a3b8', fontSize: 13 });
    drawBadge(724, 340, 'ห้องมืดอ่านไม่ชัด...', { bg: '#334155', border: '#94a3b8', fontSize: 13 });
  }

  drawTopHUD('ฐาน 3 • ฉาก 3/3 : ใบงานทีม & สลับตรวจ (15–30 น.)', wrong);
}