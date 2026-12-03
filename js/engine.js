// ============================================================================
// 32-Bit Hi-Bit Pixel Engine (Dual-Layer)
// Layer 1: 480x270 crisp integer pixel art scaled 2x -> 960x540
// Layer 2: 960x540 crisp Thai Sarabun HUD, speech callouts & badges
// ============================================================================
export const PW = 480;
export const PH = 270;
export const CW = 960;
export const CH = 540;

export function createEngine(mainCanvas) {
  const ctx = mainCanvas.getContext('2d');
  const pCanvas = document.createElement('canvas');
  pCanvas.width = PW;
  pCanvas.height = PH;
  const pCtx = pCanvas.getContext('2d');
  pCtx.imageSmoothingEnabled = false;

  function clearPixel(color = '#0f172a') {
    pCtx.fillStyle = color;
    pCtx.fillRect(0, 0, PW, PH);
  }

  function pxRect(x, y, w, h, color) {
    pCtx.fillStyle = color;
    pCtx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function pxBox(x, y, w, h, fill, border = '#141b2d', highlight = null, shadow = null) {
    x = Math.round(x);
    y = Math.round(y);
    w = Math.round(w);
    h = Math.round(h);
    pCtx.fillStyle = border;
    pCtx.fillRect(x, y, w, h);
    pCtx.fillStyle = fill;
    pCtx.fillRect(x + 1, y + 1, w - 2, h - 2);
    if (highlight) {
      pCtx.fillStyle = highlight;
      pCtx.fillRect(x + 1, y + 1, w - 2, 1);
    }
    if (shadow) {
      pCtx.fillStyle = shadow;
      pCtx.fillRect(x + 1, y + h - 2, w - 2, 1);
    }
  }

  function pxCircle(cx, cy, r, color) {
    cx = Math.round(cx);
    cy = Math.round(cy);
    r = Math.round(r);
    pCtx.fillStyle = color;
    for (let dy = -r; dy <= r; dy++) {
      const dx = Math.floor(Math.sqrt(r * r - dy * dy));
      pCtx.fillRect(cx - dx, cy + dy, dx * 2 + 1, 1);
    }
  }

  function pxLine(x0, y0, x1, y1, color, thickness = 1) {
    x0 = Math.round(x0);
    y0 = Math.round(y0);
    x1 = Math.round(x1);
    y1 = Math.round(y1);
    pCtx.fillStyle = color;
    const dx = Math.abs(x1 - x0);
    const dy = Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;
    const half = Math.floor(thickness / 2);
    while (true) {
      pCtx.fillRect(x0 - half, y0 - half, thickness, thickness);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 > -dy) { err -= dy; x0 += sx; }
      if (e2 < dx) { err += dx; y0 += sy; }
    }
  }

  // Twinkling 32-bit game sparkle (for DO highlights & starry skies)
  function drawSparkle(x, y, phase = 0, color = '#fde047', size = 1) {
    const pulse = 0.5 + 0.5 * Math.sin(phase);
    const arm = Math.round((2 + pulse * 3) * size);
    pxRect(x, y - arm, 1, arm * 2 + 1, color);
    pxRect(x - arm, y, arm * 2 + 1, 1, color);
    pxRect(x - 1, y - 1, 3, 3, '#ffffff');
  }

  // Bouncing red arcade warning icon (for DON'T highlights)
  function drawWarningIcon(x, y, phase = 0) {
    const bob = Math.sin(phase * 10) * 2.5;
    const wy = Math.round(y + bob);
    pxCircle(x, wy, 8, '#dc2626');
    pxCircle(x, wy, 6, '#ef4444');
    pxRect(x - 1, wy - 4, 2, 5, '#ffffff');
    pxRect(x - 1, wy + 3, 2, 2, '#ffffff');
  }

  // Vibrant 32-Bit Character Sprite (Teacher / Student)
  function drawCharacter(x, y, opts = {}) {
    const {
      shirt = '#3b82f6',
      shirtDark = '#1d4ed8',
      shirtLight = '#93c5fd',
      hair = '#33223b',
      skin = '#ffd8b8',
      skinShade = '#ebb084',
      pants = '#2b3a55',
      scale = 1,
      facing = 1,
      walkPhase = 0,
      armRaise = 0,
      sweat = false,
      confused = false,
      happy = false,
      glasses = false,
      lanyard = false
    } = opts;

    const s = scale;
    const bx = Math.round(x);
    const by = Math.round(y);
    const bob = Math.abs(Math.sin(walkPhase)) * 1.8 * s;

    // Ground shadow
    pCtx.fillStyle = 'rgba(15, 23, 42, 0.25)';
    pCtx.fillRect(Math.round(bx - 8 * s), Math.round(by - 1 * s), Math.round(16 * s), Math.round(3 * s));

    // Legs & sneakers
    const step = Math.sin(walkPhase) * 2.4 * s;
    pxRect(bx - 5 * s + step, by - 10 * s, 4 * s, 10 * s, pants);
    pxRect(bx + 1 * s - step, by - 10 * s, 4 * s, 10 * s, pants);
    pxRect(bx - 6 * s + step, by - 2.5 * s, 5 * s, 2.5 * s, '#1e293b');
    pxRect(bx + 1 * s - step, by - 2.5 * s, 5 * s, 2.5 * s, '#1e293b');

    // Torso (multi-tone 32-bit shading)
    const ty = by - 25 * s - bob;
    pxBox(bx - 7 * s, ty, 14 * s, 16 * s, shirt, '#162036', shirtLight, shirtDark);
    pxRect(bx - 6 * s, ty + 12 * s, 12 * s, 2.5 * s, shirtDark);

    // Collar + optional teacher lanyard
    pxRect(bx - 2.5 * s, ty + 1 * s, 5 * s, 2.5 * s, '#ffffff');
    if (lanyard) {
      pxRect(bx - 1 * s, ty + 3.5 * s, 2 * s, 6 * s, '#fbbf24');
      pxRect(bx - 2 * s, ty + 8.5 * s, 4 * s, 3 * s, '#fef08a');
    }

    // Arms
    const armY = ty + 3 * s - armRaise * 5 * s;
    pxBox(bx - 10 * s, armY, 4 * s, 10 * s, shirt, '#162036');
    pxRect(bx - 9 * s, armY + 9 * s, 3 * s, 3 * s, skin);
    pxBox(bx + 6 * s, armY, 4 * s, 10 * s, shirt, '#162036');
    pxRect(bx + 6 * s, armY + 9 * s, 3 * s, 3 * s, skin);

    // Head
    const hy = ty - 14 * s;
    pxBox(bx - 7 * s, hy, 14 * s, 14 * s, skin, '#162036');
    pxRect(bx - 6 * s, hy + 11 * s, 12 * s, 2 * s, skinShade);
    // Rosy game-style cheeks
    pxRect(bx - 5 * s, hy + 8.5 * s, 2 * s, 1.5 * s, '#fda4af');
    pxRect(bx + 3 * s, hy + 8.5 * s, 2 * s, 1.5 * s, '#fda4af');

    // Hair with glossy highlight
    pxRect(bx - 8 * s, hy - 2.5 * s, 16 * s, 5.5 * s, hair);
    pxRect(bx - 8 * s, hy + 2 * s, 3 * s, 4 * s, hair);
    pxRect(bx + 5 * s, hy + 2 * s, 3 * s, 4 * s, hair);
    pxRect(bx - 4 * s, hy - 1.2 * s, 6 * s, 1.2 * s, '#6d557a');

    // Eyes
    const ex = facing >= 0 ? 1 : -1;
    pxRect(bx - 3 * s + ex * s, hy + 5.5 * s, 2 * s, 2.5 * s, '#162036');
    pxRect(bx + 2 * s + ex * s, hy + 5.5 * s, 2 * s, 2.5 * s, '#162036');
    pxRect(bx - 3 * s + ex * s, hy + 5.5 * s, 1 * s, 1 * s, '#ffffff');
    pxRect(bx + 2 * s + ex * s, hy + 5.5 * s, 1 * s, 1 * s, '#ffffff');

    if (glasses) {
      pxRect(bx - 4 * s + ex * s, hy + 4.5 * s, 4 * s, 1 * s, '#334155');
      pxRect(bx + 1 * s + ex * s, hy + 4.5 * s, 4 * s, 1 * s, '#334155');
      pxRect(bx + 0 * s + ex * s, hy + 5.5 * s, 1 * s, 1 * s, '#334155');
    }

    // Mouth expression
    if (sweat || confused) {
      pxRect(bx - 2 * s + ex * s, hy + 10.5 * s, 4 * s, 1.2 * s, '#b91c1c');
    } else if (happy) {
      pxRect(bx - 2.5 * s + ex * s, hy + 9.5 * s, 5 * s, 2 * s, '#e11d48');
      pxRect(bx - 1.5 * s + ex * s, hy + 9.5 * s, 3 * s, 1 * s, '#ffffff');
    } else {
      pxRect(bx - 2 * s + ex * s, hy + 10 * s, 4 * s, 1.2 * s, '#c26b59');
    }

    // Animated sweat drop
    if (sweat) {
      const dropY = hy + 2 * s + ((Date.now() / 110) % 6) * s;
      pxRect(bx + 8.5 * s, dropY, 2.2 * s, 3.2 * s, '#38bdf8');
      pxRect(bx + 8.5 * s, dropY, 1 * s, 1 * s, '#ffffff');
    }
  }

  // Blit pixel buffer to high-res main canvas
  function blit() {
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, CW, CH);
    ctx.drawImage(pCanvas, 0, 0, CW, CH);
  }

  // High-Res Crisp Thai Game Badge (on 960x540 ctx)
  function drawBadge(x, y, text, opts = {}) {
    const {
      bg = 'rgba(20, 30, 56, 0.94)',
      border = '#fde047',
      color = '#ffffff',
      fontSize = 16,
      align = 'center',
      padX = 13,
      padY = 7
    } = opts;
    ctx.save();
    ctx.font = `800 ${fontSize}px 'Sarabun', sans-serif`;
    const w = ctx.measureText(text).width + padX * 2;
    const h = fontSize + padY * 2;
    let rx = x;
    if (align === 'center') rx = x - w / 2;
    else if (align === 'right') rx = x - w;
    const ry = y - h / 2;

    // Arcade drop shadow
    ctx.fillStyle = 'rgba(15, 23, 42, 0.36)';
    ctx.fillRect(rx + 4, ry + 4, w, h);
    ctx.fillStyle = bg;
    ctx.fillRect(rx, ry, w, h);
    ctx.strokeStyle = border;
    ctx.lineWidth = 3;
    ctx.strokeRect(rx, ry, w, h);

    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, rx + w / 2, ry + h / 2 + 1);
    ctx.restore();
  }

  // Standard Arcade HUD Header on Top of Canvas
  function drawTopHUD(label, wrong) {
    drawBadge(18, 28, label, {
      align: 'left',
      bg: 'rgba(15, 23, 42, 0.9)',
      border: '#93c5fd',
      fontSize: 14.5,
      padX: 11,
      padY: 5
    });

    drawBadge(CW - 18, 28, wrong ? '✗ โหมดพลาดบ่อย (DON’T)' : '✓ โหมดทำถูก (DO)', {
      align: 'right',
      bg: wrong ? '#dc2626' : '#059669',
      border: wrong ? '#fecaca' : '#a7f3d0',
      fontSize: 14.5,
      padX: 13,
      padY: 5
    });
  }

  // Cute Placeholder Screen for Upcoming Stations
  function drawComingSoon(station, progress) {
    clearPixel('#1e294b');
    // Starry pastel arcade background
    for (let i = 0; i < 18; i++) {
      const sx = (i * 53 + 23) % PW;
      const sy = (i * 37 + 19) % PH;
      drawSparkle(sx, sy, progress * Math.PI * 4 + i, i % 2 === 0 ? '#fde047' : '#93c5fd', 0.8);
    }
    // Cute planet in center
    pxCircle(240, 120, 34, station.color);
    pxCircle(230, 110, 10, 'rgba(255,255,255,0.35)');
    pxLine(186, 132, 294, 108, '#fde047', 4);

    // Cheerful teacher waving
    drawCharacter(145, 220, {
      shirt: station.color,
      shirtDark: station.colorDark,
      scale: 1.2,
      armRaise: 0.6 + 0.3 * Math.sin(progress * Math.PI * 6),
      happy: true,
      glasses: true,
      lanyard: true
    });
    drawCharacter(335, 220, {
      shirt: '#f59e0b',
      shirtDark: '#b45309',
      scale: 1.05,
      facing: -1,
      happy: true
    });

    blit();

    drawBadge(CW / 2, 345, `${station.title}`, {
      bg: 'rgba(15, 23, 42, 0.94)',
      border: station.color,
      fontSize: 22,
      padX: 20,
      padY: 10
    });
    drawBadge(CW / 2, 412, '🛠️ กำลังเตรียมสร้างฉากแอนิเมชัน 32-Bit ของฐานนี้ (กดดูฐานที่ 3 ก่อนได้เลย!)', {
      bg: 'rgba(37, 99, 235, 0.92)',
      border: '#fde047',
      fontSize: 16,
      padX: 16,
      padY: 8
    });
  }

  return {
    ctx,
    pCtx,
    PW,
    PH,
    CW,
    CH,
    clearPixel,
    pxRect,
    pxBox,
    pxCircle,
    pxLine,
    drawSparkle,
    drawWarningIcon,
    drawCharacter,
    blit,
    drawBadge,
    drawTopHUD,
    drawComingSoon
  };
}