// ============================================================================
// ฐานที่ 5 : คลื่นแสงที่ตามองไม่เห็น (Visible • IR • UV • Radio AM — 30 นาที)
// ============================================================================
export default {
  id: 'station05',
  num: 5,
  code: 'WAVE-05',
  shortName: 'คลื่นล่องหน',
  title: 'ฐานที่ 5 : คลื่นแสงที่ตามองไม่เห็น (30 นาที)',
  subtitle: 'บรรยายสเปกตรัม → คาดการณ์ & ทดลอง (Visible / IR / UV / วิทยุ AM: ผ้า-ตะแกรง-ฟอยล์) → เฉลยเชื่อมดาราศาสตร์',
  color: '#8b5cf6',
  colorDark: '#6d28d9',
  softBg: '#f5f3ff',
  ready: true,

  scenes: [
    {
      time: '00–07 น. • ห้องสว่าง',
      title: '1. บรรยายคลื่นนอกเหนือจากแสงที่เห็น',
      sub: 'เปิดภาพสเปกตรัม: วิทยุ • IR • แสงที่ตามองเห็น • UV',
      do: {
        tag: '✓ วิธีบรรยายที่ถูกต้อง (00–07 น.)',
        title: 'เล่ากระชับ 5–7 นาทีด้วยภาพแถบสเปกตรัม ชี้ว่าตามนุษย์เห็นแค่แถบสีรุ้งแคบๆ',
        body: 'ครูเกริ่นนำให้เห็นภาพรวมของคลื่นแม่เหล็กไฟฟ้า ว่าดวงตาของเรารับรู้ได้เพียงช่วง “แสงที่ตามองเห็น (Visible Light)” ตั้งแต่สีม่วงถึงสีแดงเท่านั้น แต่ในอวกาศยังมีคลื่นที่ตามองไม่เห็นอีกมากมาย ทั้งคลื่นที่ยาวกว่าสีแดงอย่าง อินฟราเรด (IR) และ คลื่นวิทยุ (Radio) รวมถึงคลื่นที่สั้นกว่าสีม่วงอย่าง อัลตราไวโอเลต (UV)',
        tip: '💡 คำพูดเปิดฐานของครู: “ถ้าเราดูอวกาศด้วยตาเปล่าอย่างเดียว เราจะมองไม่เห็นอะไรอีกเยอะเลยครับ วันนี้เรามาลองจับคลื่นที่ตามองไม่เห็นกัน!”'
      },
      dont: {
        tag: '✗ จุดพลาดบ่อยหน้างาน — ระวัง!',
        title: 'ลงลึกสูตรคำนวณฟิสิกส์ (E = hf, c = λf) ยาวเกิน 15 นาทีจนเด็กง่วงและไม่ทันทดลอง',
        body: 'ฐานค่ายมีเวลาเพียง 30 นาที หากครูบรรยายทฤษฎีคลื่นแม่เหล็กไฟฟ้าและเขียนสมการบนกระดานยาวเหมือนสอนในห้องเรียน เด็กจะเริ่มเบื่อและเสียเวลาช่วงทดลองคาดการณ์กับช่วงเชื่อมโยงดาราศาสตร์ท้ายคาบ',
        tip: '🛠️ วิธีแก้: คุมเวลาบรรยายเปิดประเด็นไม่เกิน 5–7 นาที ใช้ภาพแถบสเปกตรัมสีสันชัดเจนแล้วรีบเข้าสู่กิจกรรมคาดการณ์และทดลองทันที'
      }
    },
    {
      time: '07–22 น. • ห้องสว่าง',
      title: '2. คาดการณ์ & ทดลองทั้ง 4 คลื่น',
      sub: 'ทายก่อน → ถุงดำ (Visible/IR) • ครีม/แว่น (UV) • ผ้า/ตะแกรง/ฟอยล์ (วิทยุ AM)',
      do: {
        tag: '✓ วิธีทดลองที่ถูกต้อง (07–22 น.)',
        title: 'ให้เด็กคาดการณ์ก่อน แล้วทดลองเทียบทั้ง 4 คลื่น (Visible • IR • UV • Radio AM)',
        body: 'ให้เด็กติ๊กตารางคาดการณ์ก่อนว่าวัสดุใดบังคลื่นได้บ้าง จากนั้นทดลองให้ดูทีละคลื่น: (1) ไฟฉายปกติโดนถุงดำบัง (2) รีโมท IR + กล้องหน้ามือถือทะลุถุงดำได้ (3) ไฟฉาย UV 365 nm ส่องธนบัตรเรืองแสง แต่โดนครีมกันแดด/แว่นตากั้น (4) วิทยุ AM 1 เครื่อง + ตัวจุดแก๊ส ทดสอบคลุมด้วย “ผ้า” (ทะลุ!) เทียบกับ “ตะแกรงโลหะ” และ “ฟอยล์” (กั้นคลื่นเงียบกริบ!)',
        tip: '💡 คำพูดกระตุ้นความว้าว: “ดูวิทยุ AM นะครับ คลุมด้วยผ้ายังดังแป๊ะๆ ทะลุสบาย แต่พอครอบตะแกรงมีรูหรือห่อฟอยล์กลับเงียบกริบเลย!”'
      },
      dont: {
        tag: '✗ จุดพลาดบ่อยหน้างาน — ระวัง!',
        title: 'เฉลยก่อนทดลอง + ใช้กล้องหลัง iPhone ส่อง IR หรือแจกวิทยุ AM หลายเครื่องจนเสียงตีกัน',
        body: 'หากครูรีบทดลองก่อนเด็กได้คาดการณ์ เด็กจะไม่ได้ฝึกตั้งสมมติฐาน นอกจากนี้กล้องหลัง iPhone รุ่นใหม่มีฟิลเตอร์บล็อก IR (ต้องใช้กล้องหน้า) ส่วนวิทยุ AM ควรใช้ชุดสาธิตของครูเพียง 1 เครื่องที่แปะเทปล็อกคลื่นว่างไว้แล้ว เพื่อไม่ให้เสียงประกายไฟกวนข้ามโต๊ะ',
        tip: '🛠️ วิธีแก้: บังคับติ๊กช่อง “คาดการณ์” ก่อนทดลอง เทสต์ถุงดำบางกับกล้องหน้ามือถือล่วงหน้า และล็อกปุ่มวิทยุ AM 1 เครื่องด้วยเทปใส'
      }
    },
    {
      time: '22–30 น. • ห้องสว่าง',
      title: '3. เฉลย & เชื่อมโยงดาราศาสตร์',
      sub: 'ถุงดำ = ฝุ่นอวกาศ (JWST) • ครีม = โอโซน (UV) • ตะแกรง = จานวิทยุบนโลก',
      do: {
        tag: '✓ วิธีสรุปที่ถูกต้อง (22–30 น.)',
        title: 'เฉลยเหตุผลและเทียบวัสดุทดลองทุกชิ้นเข้ากับกล้องโทรทรรศน์อวกาศและภาคพื้นดิน',
        body: 'ครูเฉลยผลแล้วโยงเข้าดาราศาสตร์ครบทั้ง 4 คลื่น: (1) ถุงดำ = กลุ่มฝุ่นอวกาศบังแสงปกติ แต่กล้องเจมส์ เวบบ์ (JWST) ใช้คลื่น IR มองทะลุได้ (2) ครีมกันแดด/แว่น = ชั้นโอโซนของโลกกั้น UV กล้อง UV จึงต้องอยู่อวกาศ (3) ผ้าทะลุได้แต่ตะแกรงกั้นคลื่นวิทยุได้ = จานกล้องโทรทรรศน์วิทยุยักษ์สร้างเป็นตะแกรงโปร่งเพื่อลดน้ำหนักและตั้งบนพื้นโลกได้ จากนั้นปิดสวิตช์วิทยุ AM และไฟฉาย UV',
        tip: '💡 คำพูดปิดฐาน 1 ภาพจำ: “ถุงดำคือฝุ่นอวกาศ (JWST), ครีมกันแดดคือชั้นโอโซน (กล้อง UV อยู่อวกาศ) และตะแกรงมีรูคือจานกล้องโทรทรรศน์วิทยุบนพื้นโลกครับ!”'
      },
      dont: {
        tag: '✗ จุดพลาดบ่อยหน้างาน — ระวัง!',
        title: 'จบแค่การทดลองโดยไม่โยงเข้าดาราศาสตร์ + ลืมปิดสวิตช์วิทยุ AM และไฟฉาย UV จนถ่านหมด',
        body: 'ถ้าสรุปจบแค่ผลการทดลองโดยไม่เชื่อมเข้ากับกล้อง JWST ชั้นโอโซน และจานกล้องโทรทรรศน์วิทยุ เด็กจะไม่เห็นภาพว่าเกี่ยวกับดาราศาสตร์อย่างไร แถมหากลืมปิดวิทยุ AM และไฟฉาย UV 365 nm ทิ้งไว้ระหว่างพักรอบ ถ่านจะหมดก่อนจบรอบบ่าย',
        tip: '🛠️ วิธีแก้: เหลือเวลาอย่างน้อย 6–8 นาทีท้ายคาบเพื่อสรุปเชื่อมโยงดาราศาสตร์ทุกครั้ง และกดปิดสวิตช์วิทยุ AM + ไฟฉาย UV ทันทีหลังจบการสาธิต'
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
// ฉากหลังห้องเรียนโทนม่วงพาสเทลสดใส (ใช้ร่วมกันในฐาน 5)
// ---------------------------------------------------------------------------
function drawBrightPurpleRoom(eng) {
  const { PW, PH, pxRect, pxBox, pxCircle } = eng;

  pxRect(0, 0, PW, 174, '#f5f3ff');
  for (let x = 0; x < PW; x += 30) {
    pxRect(x, 0, 1, 174, '#ede9fe');
  }

  // Sunny window on left
  pxBox(14, 18, 66, 54, '#7dd3fc', '#475569', '#e0f2fe');
  pxCircle(31, 31, 6, '#fde047');
  pxRect(45, 37, 22, 7, '#ffffff');
  pxRect(45, 18, 2, 54, '#475569');
  pxRect(14, 44, 66, 2, '#475569');

  // Warm wooden classroom floor
  pxRect(0, 174, PW, PH - 174, '#f3e5c7');
  pxRect(0, 174, PW, 4, '#e5c896');
}

// ---------------------------------------------------------------------------
// ฉาก 1 : ครูบรรยายถึงคลื่นอื่น ๆ นอกเหนือจากแสงที่เห็น (Radio • IR • Visible • UV)
// ---------------------------------------------------------------------------
function renderScene1(eng, progress, wrong) {
  const { pCtx, pxRect, pxBox, pxCircle, pxLine, drawSparkle, drawWarningIcon, drawCharacter, blit, drawBadge, drawTopHUD } = eng;

  drawBrightPurpleRoom(eng);

  // Large Classroom Presentation Board (x=96..456, y=20..112)
  const bx = 96, by = 20, bw = 360, bh = 92;
  pxBox(bx, by, bw, bh, '#0f172a', wrong ? '#ef4444' : '#6d28d9', '#a78bfa');

  if (!wrong) {
    // 1. Far Left Zone: Radio Waves — Very long sky-blue sine wave
    pCtx.strokeStyle = '#38bdf8';
    pCtx.lineWidth = 2.5;
    pCtx.beginPath();
    for (let x = 0; x <= 82; x += 2) {
      const wy = by + 52 + Math.sin(x * 0.075 - progress * Math.PI * 6) * 14;
      if (x === 0) pCtx.moveTo(bx + 12 + x, wy);
      else pCtx.lineTo(bx + 12 + x, wy);
    }
    pCtx.stroke();

    // 2. Mid-Left Zone: Infrared (IR) — Medium-long coral-pink wave
    pCtx.strokeStyle = '#fb7185';
    pCtx.lineWidth = 2.5;
    pCtx.beginPath();
    for (let x = 0; x <= 74; x += 2) {
      const wy = by + 52 + Math.sin(x * 0.16 - progress * Math.PI * 8) * 14;
      if (x === 0) pCtx.moveTo(bx + 102 + x, wy);
      else pCtx.lineTo(bx + 102 + x, wy);
    }
    pCtx.stroke();

    // 3. Narrow Band: Visible Light Rainbow Spectrum (Highlighted!)
    const vx = bx + 186, vw = 46;
    pxBox(vx - 3, by + 26, vw + 6, 52, '#1e293b', '#fde047');
    const rainbow = ['#ef4444', '#f97316', '#fde047', '#22c55e', '#38bdf8', '#6366f1', '#a855f7'];
    const bandW = vw / rainbow.length;
    rainbow.forEach((col, i) => {
      pxRect(vx + i * bandW, by + 29, Math.ceil(bandW), 46, col);
    });
    // Cute eye icon above visible spectrum
    pxCircle(vx + vw / 2, by + 16, 6, '#ffffff');
    pxCircle(vx + vw / 2, by + 16, 3, '#0284c7');

    // 4. Right Zone: Ultraviolet (UV) — Short tight violet wave
    pCtx.strokeStyle = '#c084fc';
    pCtx.lineWidth = 2.2;
    pCtx.beginPath();
    for (let x = 0; x <= 104; x += 2) {
      const wy = by + 52 + Math.sin(x * 0.36 - progress * Math.PI * 12) * 14;
      if (x === 0) pCtx.moveTo(bx + 242 + x, wy);
      else pCtx.lineTo(bx + 242 + x, wy);
    }
    pCtx.stroke();

    drawSparkle(vx + vw + 8, by + 24, progress * Math.PI * 10, '#fde047', 1.0);
  } else {
    // DON'T: Dense boring chalkboard full of physics equations!
    for (let row = 0; row < 5; row++) {
      const ly = by + 14 + row * 15;
      for (let col = 0; col < 5; col++) {
        const lx = bx + 16 + col * 66;
        pxRect(lx, ly, 46, 3, col % 2 === 0 ? '#cbd5e1' : '#94a3b8');
        pxRect(lx + 6, ly + 6, 34, 2, '#64748b');
      }
    }
    drawWarningIcon(bx + bw - 22, by + 22, progress * Math.PI * 2);
  }

  // Teacher standing on left pointing to the Spectrum Board
  drawCharacter(78, 196, {
    shirt: '#7c3aed',
    shirtDark: '#4c1d95',
    shirtLight: '#ddd6fe',
    scale: 1.15,
    facing: 1,
    armRaise: 0.85,
    glasses: true,
    lanyard: true,
    happy: !wrong,
    sweat: wrong
  });
  pxLine(92, 152, 190, 96, '#fbbf24', 2);

  // Foreground Students listening
  const kidShirts = [
    { s: '#ec4899', d: '#be185d', l: '#fbcfe8' },
    { s: '#14b8a6', d: '#0f766e', l: '#99f6e4' },
    { s: '#38bdf8', d: '#0369a1', l: '#bae6fd' },
    { s: '#f59e0b', d: '#b45309', l: '#fde68a' }
  ];
  kidShirts.forEach((ks, i) => {
    const kx = 172 + i * 74;
    const ky = 250 + (i % 2) * 4;
    drawCharacter(kx, ky, {
      shirt: ks.s,
      shirtDark: ks.d,
      shirtLight: ks.l,
      scale: 1.0,
      facing: -1,
      happy: !wrong,
      confused: wrong
    });
    if (wrong && i % 2 === 1) {
      const zy = ky - 46 - ((progress * 24) % 10);
      pxRect(kx + 8, zy, 5, 1, '#94a3b8');
      pxLine(kx + 13, zy, kx + 8, zy + 4, '#94a3b8', 1);
      pxRect(kx + 8, zy + 4, 5, 1, '#94a3b8');
    }
  });

  blit();

  // Crisp High-Res Thai HUD Labels
  if (!wrong) {
    drawBadge(296, 156, 'วิทยุ (Radio)', { bg: '#0284c7', border: '#bae6fd', fontSize: 13, padX: 8, padY: 4 });
    drawBadge(468, 156, 'อินฟราเรด (IR)', { bg: '#be185d', border: '#fecdd3', fontSize: 13, padX: 8, padY: 4 });
    drawBadge(612, 198, 'แสงที่ตามองเห็น', { bg: '#b45309', border: '#fde047', fontSize: 13, padX: 8, padY: 4 });
    drawBadge(792, 156, 'ยูวี (UV)', { bg: '#6d28d9', border: '#ddd6fe', fontSize: 13, padX: 8, padY: 4 });

    drawBadge(554, 274, '✓ บรรยาย 5–7 นาทีให้เห็นภาพว่า “ตามนุษย์เห็นแค่แถบสีรุ้งแคบๆ”', {
      bg: '#059669', border: '#a7f3d0', fontSize: 15
    });
  } else {
    drawBadge(550, 150, '✗ อัดสมการฟิสิกส์ยาวเกิน 15 นาที → เด็กง่วง & ไม่เหลือเวลาทดลอง!', {
      bg: '#dc2626', border: '#fecaca', fontSize: 15.5
    });
    drawBadge(550, 360, 'Zzz... ยาวจังเลยครับครู', { bg: '#334155', border: '#94a3b8', fontSize: 14 });
  }

  drawTopHUD('ฐาน 5 • ฉาก 1/3 : บรรยายคลื่นนอกเหนือจากแสงที่เห็น (00–07 น.)', wrong);
}

// ---------------------------------------------------------------------------
// ฉาก 2 : คาดการณ์ & ทดลองเทียบ 4 คลื่น (Visible / IR / UV / Radio AM) (07–22 น.)
// ---------------------------------------------------------------------------
function renderScene2(eng, progress, wrong) {
  const { pCtx, pxRect, pxBox, pxCircle, pxLine, drawSparkle, drawWarningIcon, drawCharacter, blit, drawBadge, drawTopHUD } = eng;

  drawBrightPurpleRoom(eng);

  // 5 Steps across progress (0..1):
  // 0 (0.00-0.16): Students tick Prediction sheet first!
  // 1 (0.16-0.36): Visible Light Flashlight vs Black Bag -> BLOCKED!
  // 2 (0.36-0.56): IR Remote + Front Phone Cam vs Black Bag -> PASSES!
  // 3 (0.56-0.76): UV 365 nm Torch vs Sunscreen / Glasses -> BLOCKED!
  // 4 (0.76-1.00): Radio AM (1 unit) + Piezo Spark vs Cloth (PASS) -> Mesh (BLOCK) -> Foil (BLOCK)!
  const step = progress < 0.16 ? 0
    : progress < 0.36 ? 1
    : progress < 0.56 ? 2
    : progress < 0.76 ? 3
    : 4;

  // Sub-phase inside step 4 (Radio AM barriers: 0=Cloth, 1=Mesh/Colander, 2=Foil)
  const radioSub = step === 4
    ? (progress < 0.84 ? 0 : progress < 0.92 ? 1 : 2)
    : 0;

  const pulse = Math.sin(progress * Math.PI * 22) > 0;

  // Demo Workbench
  pxBox(20, 184, 272, 20, '#8b5cf6', '#2e1065', '#c4b5fd', '#5b21b6');
  pxRect(34, 204, 12, 54, '#4c1d95');
  pxRect(266, 204, 12, 54, '#4c1d95');

  // Teacher & Student Helper at Demo Table
  drawCharacter(60, 184, {
    shirt: '#7c3aed', shirtDark: '#4c1d95', shirtLight: '#ddd6fe',
    scale: 1.1, facing: 1, armRaise: step === 0 ? 0.4 : 0.7, glasses: true, lanyard: true, happy: !wrong, sweat: wrong
  });
  drawCharacter(254, 184, {
    shirt: '#ec4899', shirtDark: '#be185d', shirtLight: '#fbcfe8',
    scale: 1.05, facing: -1, armRaise: step === 0 ? 0.35 : 0.65, happy: !wrong, confused: wrong
  });

  if (step === 0) {
    // STEP 0: Prediction Worksheet on table
    pxBox(118, 166, 76, 18, '#ffffff', '#6d28d9');
    if (!wrong) {
      drawSparkle(156, 152, progress * Math.PI * 12, '#fde047', 1.1);
    } else {
      drawWarningIcon(156, 146, progress * Math.PI * 2);
    }
  } else if (step === 1) {
    // STEP 1: Visible White Flashlight vs Black Plastic Bag -> BLOCKED!
    pxBox(88, 148, 26, 12, '#334155', '#0f172a', '#94a3b8');
    pxRect(112, 149, 3, 10, '#fef08a');

    // Black Bag Barrier
    pxBox(152, 128, 16, 54, '#1e293b', '#020617', '#334155');

    // Yellow Visible Light Beam stops dead at Black Bag!
    pCtx.fillStyle = 'rgba(253, 224, 71, 0.5)';
    pCtx.beginPath();
    pCtx.moveTo(115, 150);
    pCtx.lineTo(152, 138);
    pCtx.lineTo(152, 168);
    pCtx.lineTo(115, 158);
    pCtx.closePath();
    pCtx.fill();

    pxLine(156, 148, 164, 158, '#ef4444', 2);
    pxLine(164, 148, 156, 158, '#ef4444', 2);
  } else if (step === 2) {
    // STEP 2: IR Remote + Front Phone Camera through Black Bag -> PASSES!
    pxBox(88, 150, 24, 9, '#334155', '#0f172a', '#64748b');
    pxCircle(113, 154, 2.5, pulse ? '#fb7185' : '#9f1239');

    // Black Bag Barrier
    pxBox(152, 128, 16, 54, wrong ? '#05070c' : '#1e293b', '#020617');

    // Smartphone on right side of bag
    pxBox(204, 140, 10, 28, '#1e293b', '#0f172a', '#64748b');
    pxRect(206, 143, 6, 22, wrong ? '#090d16' : '#38bdf8');

    if (!wrong) {
      if (pulse) {
        pxLine(116, 154, 203, 154, '#f43f5e', 2);
        pxCircle(209, 154, 4, '#f0abfc');
        drawSparkle(210, 132, progress * Math.PI * 14, '#fde047', 1.1);
      }
    } else {
      pxLine(116, 154, 150, 154, '#f43f5e', 2);
      drawWarningIcon(160, 114, progress * Math.PI * 2);
    }
  } else if (step === 3) {
    // STEP 3: UV 365 nm Torch vs Sunscreen / Eyeglasses -> BLOCKED!
    pxBox(88, 148, 26, 11, '#1e1b4b', '#090d16', '#8b5cf6');
    pxRect(112, 149, 3, 9, '#6366f1');

    // Sunscreen-coated clear shield / Eyeglasses barrier
    pxBox(154, 132, 10, 48, 'rgba(186, 230, 253, 0.78)', '#0284c7');
    pxRect(156, 136, 6, 40, 'rgba(255, 255, 255, 0.55)');

    // Banknote behind shield (does NOT glow)
    pxBox(204, 142, 18, 34, '#dcfce7', '#166534');
    pxRect(211, 145, 3, 28, '#86efac');

    if (!wrong) {
      pCtx.fillStyle = 'rgba(139, 92, 246, 0.38)';
      pCtx.beginPath();
      pCtx.moveTo(115, 150);
      pCtx.lineTo(154, 140);
      pCtx.lineTo(154, 166);
      pCtx.lineTo(115, 158);
      pCtx.closePath();
      pCtx.fill();
      drawSparkle(159, 124, progress * Math.PI * 12, '#34d399', 1.0);
    } else {
      drawWarningIcon(159, 114, progress * Math.PI * 2);
    }
  } else {
    // STEP 4: Radio AM (1 Unit) + Piezo Spark vs Cloth (PASS) / Mesh (BLOCK) / Foil (BLOCK)
    if (!wrong) {
      // Teacher holding fuel-free Piezo Gas Igniter
      pxBox(86, 150, 24, 8, '#f59e0b', '#78350f');
      pxLine(110, 154, 122, 154, '#94a3b8', 2);
      if (pulse) {
        drawSparkle(125, 154, progress * Math.PI * 20, '#38bdf8', 1.0);
      }

      // Single Analog AM Radio on right side of workbench (with yellow tape lock on dial)
      const rx = 180, ry = 152;
      pxBox(rx, ry, 44, 32, '#334155', '#0f172a', '#64748b');
      pxCircle(rx + 14, ry + 16, 9, '#1e293b');
      pxRect(rx + 27, ry + 8, 11, 6, '#fde047');
      pxRect(rx + 30, ry + 17, 6, 6, '#f59e0b'); // tape lock
      pxLine(rx + 38, ry, rx + 42, ry - 20, '#cbd5e1', 2);

      if (radioSub === 0) {
        // 4A: CLOTH (ผ้า) draped over Radio -> Waves PASS THROUGH!
        pCtx.strokeStyle = '#f472b6';
        pCtx.lineWidth = 2.5;
        pCtx.strokeRect(rx - 7, ry - 23, 58, 55);
        pCtx.fillStyle = 'rgba(244, 114, 182, 0.25)';
        pCtx.fillRect(rx - 7, ry - 23, 58, 55);

        // Waves passing straight through cloth!
        for (let w = 0; w < 3; w++) {
          const wx = 132 + ((progress * 180 + w * 18) % 52);
          pCtx.strokeStyle = '#0284c7';
          pCtx.lineWidth = 2;
          pCtx.beginPath();
          pCtx.arc(wx, 156, 7, -0.8, 0.8);
          pCtx.stroke();
        }
        if (pulse) {
          drawSparkle(rx + 54, ry + 8, progress * Math.PI * 16, '#10b981', 1.0);
        }
      } else if (radioSub === 1) {
        // 4B: METAL MESH / STRAINER (ตะแกรง) over Radio -> Waves BLOCKED!
        pCtx.fillStyle = 'rgba(148, 163, 184, 0.52)';
        pCtx.beginPath();
        pCtx.arc(rx + 22, ry + 16, 33, Math.PI, 0);
        pCtx.fill();
        pCtx.strokeStyle = '#475569';
        pCtx.lineWidth = 2.5;
        pCtx.stroke();
        for (let mx = rx - 2; mx <= rx + 44; mx += 7) {
          pxRect(mx, ry - 3, 2, 2, '#1e293b');
          pxRect(mx + 3, ry - 9, 2, 2, '#1e293b');
        }
        // Reflected wave
        pxLine(132, 154, 168, 154, '#0284c7', 2);
        pxLine(168, 154, 152, 136, '#ef4444', 2);
      } else {
        // 4C: ALUMINUM FOIL (ฟอยล์) wrapped tightly -> Waves BLOCKED!
        pxBox(rx - 5, ry - 22, 54, 54, 'rgba(226, 232, 240, 0.88)', '#64748b', '#ffffff');
        pxLine(rx + 4, ry - 12, rx + 36, ry + 18, '#94a3b8', 1);
        pxLine(rx + 38, ry - 10, rx + 8, ry + 20, '#94a3b8', 1);
        // Reflected wave
        pxLine(132, 154, 172, 154, '#0284c7', 2);
        pxLine(172, 154, 154, 136, '#ef4444', 2);
      }
    } else {
      // DON'T: Multiple noisy AM radios interfering across tables
      [96, 152, 208].forEach((rx, idx) => {
        pxBox(rx, 158, 30, 24, '#334155', '#dc2626');
        pxCircle(rx + 15, 144 - (idx % 2) * 8, 7, 'rgba(239, 68, 68, 0.5)');
      });
      drawWarningIcon(168, 112, progress * Math.PI * 2);
    }
  }

  // =========================================================================
  // Right Panel: Live 4-Wave Comparison Scoreboard (Visible / IR / UV / Radio)
  // =========================================================================
  const px = 304, py = 34, pw = 162, ph = 206;
  pxBox(px, py, pw, ph, '#ffffff', wrong ? '#ef4444' : '#7c3aed', '#f5f3ff');

  const rows = [
    { y: py + 28,  active: step >= 1, pass: false,  bd: '#f59e0b', bg: '#fef3c7' },
    { y: py + 70,  active: step >= 2, pass: !wrong, bd: '#f43f5e', bg: '#ffe4e6' },
    { y: py + 112, active: step >= 3, pass: false,  bd: '#8b5cf6', bg: '#f3e8ff' },
    { y: py + 154, active: step >= 4, pass: !wrong && radioSub === 0, bd: '#0284c7', bg: '#e0f2fe' }
  ];

  rows.forEach((r) => {
    pxBox(px + 8, r.y, pw - 16, 36, r.active ? r.bg : '#f8fafc', r.active ? r.bd : '#cbd5e1');
    if (r.active) {
      const boxCol = r.pass ? '#10b981' : '#ef4444';
      pxBox(px + pw - 32, r.y + 8, 20, 20, boxCol, '#0f172a');
      if (r.pass) {
        pxLine(px + pw - 27, r.y + 18, px + pw - 23, r.y + 22, '#ffffff', 2);
        pxLine(px + pw - 23, r.y + 22, px + pw - 16, r.y + 13, '#ffffff', 2);
      } else {
        pxLine(px + pw - 27, r.y + 13, px + pw - 17, r.y + 23, '#ffffff', 2);
        pxLine(px + pw - 17, r.y + 13, px + pw - 27, r.y + 23, '#ffffff', 2);
      }
    } else {
      pxBox(px + pw - 32, r.y + 8, 20, 20, '#e2e8f0', '#64748b');
    }
  });

  blit();

  // Crisp High-Res Thai HUD Labels
  drawBadge(770, 54, 'ตารางเปรียบเทียบผล 4 คลื่น', { bg: '#1b2845', border: '#fde047', fontSize: 13.5 });

  // 4 Row Labels on Right Scoreboard
  drawBadge(738, 160, step >= 1 ? '1) แสงตามองเห็น : ถุงดำบัง' : '1) แสงตามองเห็น : รอทาย...', {
    bg: step >= 1 ? '#b45309' : '#475569', border: '#fde68a', fontSize: 12, padX: 7, padY: 3
  });
  drawBadge(738, 244, step >= 2 ? (wrong ? '2) IR : ไม่เห็นแสง!' : '2) IR : ทะลุถุงดำได้!') : '2) อินฟราเรด IR : รอทาย...', {
    bg: step >= 2 ? (wrong ? '#dc2626' : '#059669') : '#475569', border: '#fecdd3', fontSize: 12, padX: 7, padY: 3
  });
  drawBadge(738, 328, step >= 3 ? '3) UV : ครีม/แว่นกันได้' : '3) ยูวี UV : รอทาย...', {
    bg: step >= 3 ? '#6d28d9' : '#475569', border: '#ddd6fe', fontSize: 12, padX: 7, padY: 3
  });

  let radioRowText = '4) วิทยุ AM : รอทาย...';
  if (step >= 4) {
    if (wrong) radioRowText = '4) วิทยุ AM : เสียงกวนกัน!';
    else if (radioSub === 0) radioRowText = '4) วิทยุ AM : ทะลุผ้า!';
    else if (radioSub === 1) radioRowText = '4) วิทยุ AM : ตะแกรงกั้น!';
    else radioRowText = '4) วิทยุ AM : ฟอยล์กั้น!';
  }
  drawBadge(738, 412, radioRowText, {
    bg: step >= 4 ? (wrong ? '#dc2626' : (radioSub === 0 ? '#059669' : '#0284c7')) : '#475569',
    border: '#bae6fd', fontSize: 12, padX: 7, padY: 3
  });

  if (!wrong) {
    let bannerText = 'ขั้นที่ 1 : ให้นักเรียนติ๊กคาดการณ์ก่อนว่าวัสดุไหนบังคลื่นได้บ้าง!';
    if (step === 1) bannerText = 'ทดลอง 1 : แสงไฟฉายปกติ (Visible) → โดนถุงดำบังสนิท!';
    else if (step === 2) bannerText = 'ทดลอง 2 : รีโมท IR + กล้องหน้ามือถือ → ทะลุถุงดำได้เฉย!';
    else if (step === 3) bannerText = 'ทดลอง 3 : ไฟฉาย UV 365 nm → โดนครีมกันแดด/แว่นตากั้นได้!';
    else if (step === 4) {
      if (radioSub === 0) bannerText = 'ทดลอง 4A : วิทยุ AM + คลุม “ผ้า” → คลื่นวิทยุทะลุได้ “แป๊ะๆ!”';
      else if (radioSub === 1) bannerText = 'ทดลอง 4B : วิทยุ AM + ครอบ “ตะแกรงโลหะ” → กั้นคลื่นเงียบลง!';
      else bannerText = 'ทดลอง 4C : วิทยุ AM + ห่อ “ฟอยล์” ปิดมิด → กั้นคลื่นเงียบสนิท!';
    }
    drawBadge(312, 134, bannerText, {
      bg: (step === 2 || (step === 4 && radioSub > 0)) ? '#059669' : '#6d28d9',
      border: '#fde047',
      fontSize: 14.2
    });
  } else {
    drawBadge(312, 134, '✗ ข้ามขั้นคาดการณ์ + กล้องหลัง iPhone บล็อก IR / วิทยุหลายเครื่องเสียงกวนกัน!', {
      bg: '#dc2626', border: '#fecaca', fontSize: 14.2
    });
  }

  drawTopHUD('ฐาน 5 • ฉาก 2/3 : คาดการณ์ & ทดลองเทียบ 4 คลื่น (07–22 น.)', wrong);
}

// ---------------------------------------------------------------------------
// ฉาก 3 : เฉลยสรุปผล & เชื่อมโยงดาราศาสตร์ 4 คลื่น + ปิดสวิตช์อุปกรณ์ (22–30 น.)
// ---------------------------------------------------------------------------
function renderScene3(eng, progress, wrong) {
  const { pCtx, pxRect, pxBox, pxCircle, pxLine, drawSparkle, drawWarningIcon, drawCharacter, blit, drawBadge, drawTopHUD } = eng;

  drawBrightPurpleRoom(eng);

  // Teacher Table on Left
  pxBox(24, 184, 198, 20, '#8b5cf6', '#2e1065', '#c4b5fd', '#5b21b6');
  pxRect(38, 204, 12, 54, '#4c1d95');
  pxRect(196, 204, 12, 54, '#4c1d95');

  const switchedOff = !wrong && progress >= 0.50;

  // Teacher summarizing & turning OFF both AM Radio & UV Torch
  drawCharacter(126, 184, {
    shirt: '#7c3aed',
    shirtDark: '#4c1d95',
    shirtLight: '#ddd6fe',
    scale: 1.12,
    facing: switchedOff ? -1 : 1,
    armRaise: switchedOff ? 0.65 : 0.75,
    glasses: true,
    lanyard: true,
    happy: !wrong,
    sweat: wrong
  });

  // AM Radio on table (LED turns off in DO, stays ON in DON'T)
  pxBox(40, 158, 38, 26, '#334155', '#0f172a', '#64748b');
  pxCircle(52, 171, 7, '#1e293b');
  pxCircle(72, 163, 2.5, switchedOff ? '#475569' : '#22c55e');

  // UV Flashlight on table (turns off in DO, stays ON in DON'T)
  pxBox(84, 174, 24, 10, '#1e1b4b', '#090d16');
  pxCircle(106, 179, 2.5, switchedOff ? '#475569' : '#c084fc');
  if (!switchedOff) {
    pxLine(109, 179, 124, 175, '#c084fc', 3);
  }

  // Cloth, Mesh, Foil neatly stacked on right end of desk
  pxBox(166, 172, 42, 12, '#fbcfe8', '#be185d'); // cloth
  pxBox(170, 164, 34, 8, '#cbd5e1', '#475569');  // foil & mesh

  if (switchedOff) {
    drawSparkle(58, 148, progress * Math.PI * 10, '#34d399', 1.0);
    drawSparkle(96, 162, progress * Math.PI * 10 + 1, '#34d399', 0.9);
  }

  // Happy Student nodding at astronomy connection
  drawCharacter(198, 248, {
    shirt: '#14b8a6',
    shirtDark: '#0f766e',
    shirtLight: '#99f6e4',
    scale: 1.02,
    facing: -1,
    happy: !wrong,
    confused: wrong
  });

  // =========================================================================
  // Right Panel: 4 Astronomy Connection Cards (Visible / IR / UV / Radio Mesh)
  // =========================================================================
  const px = 238, py = 32, pw = 230, ph = 210;
  pxBox(px, py, pw, ph, '#ffffff', wrong ? '#ef4444' : '#7c3aed', '#f5f3ff');

  if (!wrong) {
    const astroCards = [
      { y: py + 28,  bg: '#fef3c7', bd: '#f59e0b' },
      { y: py + 70,  bg: '#ffe4e6', bd: '#f43f5e' },
      { y: py + 112, bg: '#f3e8ff', bd: '#8b5cf6' },
      { y: py + 154, bg: '#e0f2fe', bd: '#0284c7' }
    ];
    astroCards.forEach((c, idx) => {
      pxBox(px + 8, c.y, pw - 16, 36, c.bg, c.bd);
      pxCircle(px + 24, c.y + 18, 9, '#0f172a');
      if (idx === 0) {
        pxCircle(px + 24, c.y + 18, 5, '#64748b'); // cosmic dust
      } else if (idx === 1) {
        pxCircle(px + 24, c.y + 18, 6, '#fbbf24'); // JWST mirror
        pxCircle(px + 24, c.y + 18, 2.5, '#f43f5e');
      } else if (idx === 2) {
        pxCircle(px + 24, c.y + 18, 5, '#3b82f6'); // Earth + Ozone
        pCtx.strokeStyle = '#38bdf8';
        pCtx.lineWidth = 1.5;
        pCtx.beginPath();
        pCtx.arc(px + 24, c.y + 18, 8, 0, Math.PI * 2);
        pCtx.stroke();
      } else {
        // Radio mesh dish dots
        pxRect(px + 21, c.y + 15, 2, 2, '#38bdf8');
        pxRect(px + 26, c.y + 15, 2, 2, '#38bdf8');
        pxRect(px + 23, c.y + 20, 2, 2, '#38bdf8');
      }
    });
    drawSparkle(px + pw - 14, py + 16, progress * Math.PI * 10, '#fde047', 1.1);
  } else {
    pxBox(px + 24, py + 44, pw - 48, 64, '#f1f5f9', '#94a3b8');
    pxLine(px + 42, py + 56, px + pw - 42, py + 96, '#ef4444', 4);
    pxLine(px + pw - 42, py + 56, px + 42, py + 96, '#ef4444', 4);

    const bat = Math.max(0.1, 1 - progress * 0.85);
    pxBox(px + 54, py + 132, 108, 42, '#0f172a', '#ef4444');
    pxRect(px + 162, py + 144, 7, 18, '#ef4444');
    pxRect(px + 58, py + 136, Math.round(100 * bat), 34, bat > 0.35 ? '#f59e0b' : '#ef4444');
    drawWarningIcon(74, 144, progress * Math.PI * 2);
  }

  blit();

  // Crisp High-Res Thai Callouts
  if (!wrong) {
    drawBadge(706, 52, 'เฉลย & เชื่อมโยงดาราศาสตร์', { bg: '#5b21b6', border: '#fde047', fontSize: 13.5 });
    drawBadge(738, 156, 'แสงปกติ : ติดฝุ่นอวกาศ (เหมือนถุงดำ)', { bg: '#b45309', border: '#fde68a', fontSize: 12, padX: 8, padY: 3 });
    drawBadge(738, 240, 'IR : ทะลุฝุ่นได้ → กล้องเจมส์ เวบบ์ (JWST)', { bg: '#be123c', border: '#fecdd3', fontSize: 12, padX: 8, padY: 3 });
    drawBadge(738, 324, 'UV : ติดโอโซน (ครีม/แว่น) → ตั้งอวกาศ', { bg: '#6d28d9', border: '#ddd6fe', fontSize: 12, padX: 8, padY: 3 });
    drawBadge(738, 408, 'วิทยุ : ตะแกรงกั้นได้ → จานตะแกรงบนโลก!', { bg: '#0284c7', border: '#bae6fd', fontSize: 12, padX: 8, padY: 3 });

    drawBadge(248, 266, switchedOff ? '✓ ปิดสวิตช์วิทยุ AM & ไฟฉาย UV แล้ว!' : 'เฉลยครบทั้ง 4 คลื่นเชื่อมดาราศาสตร์', {
      bg: switchedOff ? '#059669' : '#7c3aed',
      border: '#a7f3d0',
      fontSize: 14
    });
  } else {
    drawBadge(248, 240, '✗ ลืมปิดวิทยุ AM & ไฟฉาย UV + ไม่ได้เชื่อมดาราศาสตร์!', { bg: '#dc2626', border: '#fecaca', fontSize: 14.5 });
    drawBadge(706, 160, 'จบแค่การทดลอง ไม่ได้โยงเข้าอวกาศ!', { bg: '#991b1b', border: '#fca5a5', fontSize: 14 });
    drawBadge(706, 412, '✗ ถ่านวิทยุ & UV หมดก่อนจบรอบบ่าย!', { bg: '#dc2626', border: '#fecaca', fontSize: 14 });
  }

  drawTopHUD('ฐาน 5 • ฉาก 3/3 : เฉลย & เชื่อมโยงดาราศาสตร์ (22–30 น.)', wrong);
}