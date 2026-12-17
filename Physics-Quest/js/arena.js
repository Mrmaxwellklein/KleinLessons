/* ==================== 10. LAYERED RENDER PIPELINE (BG -> BG GRASS -> GROUND -> CHARS -> FG) ==================== */
var canvas = document.getElementById('dungeonCanvas'), ctx = canvas.getContext('2d');
var previewCanvas = document.getElementById('wardrobePreviewCanvas'), pctx = previewCanvas.getContext('2d');
var W = 700, H = 330, tick = 0;

function resizeCanvas() {
  const container = document.getElementById('stage-container');
  const rect = container.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = window.devicePixelRatio || 1;
  W = rect.width; H = rect.height;
  canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener('resize', resizeCanvas);
if (typeof ResizeObserver !== 'undefined') {
  new ResizeObserver(() => resizeCanvas()).observe(document.getElementById('stage-container'));
}

function drawWindStreams(color = 'rgba(255, 255, 255, 0.16)', speedMult = 1) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const y = 38 + i * 38 + Math.sin(tick * 0.03 + i) * 6;
    const span = W + 220;
    const x = ((tick * (1.8 + (i % 3) * 0.45) * speedMult + i * 190) % span) - 110;
    const len = 48 + (i % 3) * 24;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.5, y - 5, x + len, y);
    ctx.stroke();
  }
  ctx.restore();
}

// Organic prime-hashed grass blades (eliminates horizontal colored rows)
function drawGrassBlades(color1, color2, swayAmp = 6.0, count = 420, heightBase = 14, scrollSpeed = 0.32, yBaseOverride = null) {
  const groundTop = H - 40;
  const span = W + 100;
  const halfW = 1.65;
  const totalBlades = Math.min(2600, count * 6);
  const midColor = color1;
  for (let i = 0; i < totalBlades; i++) {
    const h1 = ((i * 2654435761) >>> 0);
    const h2 = ((i * 2246822519) >>> 0);
    const rawX = ((h1 % 10000) / 10000) * span - tick * scrollSpeed;
    const bx = ((rawX % span) + span) % span - 50;
    const depthFrac = (h2 % 1000) / 1000;
    const spreadDepth = yBaseOverride !== null
      ? (H - 22) + depthFrac * 18
      : groundTop + depthFrac * 36;
    const h = heightBase + (h1 % 7) * 1.9;
    const sway = Math.sin(tick * 0.065 + (h2 % 628) * 0.01) * (swayAmp * (0.7 + depthFrac * 0.45));

    const colPick = h2 % 3;
    ctx.fillStyle = colPick === 0 ? color1 : colPick === 1 ? color2 : midColor;
    ctx.beginPath();
    ctx.moveTo(bx - halfW, spreadDepth);
    ctx.quadraticCurveTo(bx - 0.25 + sway * 0.45, spreadDepth - h * 0.62, bx + sway, spreadDepth - h);
    ctx.quadraticCurveTo(bx + 0.95 + sway * 0.45, spreadDepth - h * 0.62, bx + halfW, spreadDepth);
    ctx.closePath();
    ctx.fill();
  }
}

function drawGroundTexture(r, groundY) {
  ctx.fillStyle = r.ground;
  ctx.fillRect(0, groundY, W, H - groundY);
  for (let ty = groundY; ty < H; ty += 7) {
    ctx.fillStyle = ((ty - groundY) / 7) % 2 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.14)';
    ctx.fillRect(0, ty, W, 3);
  }
  for (let gx = 0; gx < W; gx += 18) {
    const gy = groundY + 4 + ((gx * 7) % Math.max(8, H - groundY - 6));
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    ctx.fillRect(gx, gy, 4, 2);
  }
}

function drawForegroundGrass(color1, color2, swayAmp = 6.5, scrollSpeed = 0.42) {
  const span = W + 120;
  const count = 95;
  for (let i = 0; i < count; i++) {
    const h1 = ((i * 1597334677) >>> 0);
    const h2 = ((i * 3812015801) >>> 0);
    const rawX = ((h1 % 10000) / 10000) * span - tick * scrollSpeed;
    const bx = ((rawX % span) + span) % span - 60;
    const depthFrac = (h2 % 1000) / 1000;
    const startY = (H - 34) + depthFrac * 26;
    const h = 13 + (h1 % 6) * 2.4;
    const sway = Math.sin(tick * 0.075 + (h2 % 628) * 0.01) * swayAmp;

    ctx.fillStyle = (h2 % 2 === 0) ? color1 : color2;
    ctx.beginPath();
    ctx.moveTo(bx - 2.3, startY);
    ctx.quadraticCurveTo(bx - 0.3 + sway * 0.5, startY - h * 0.6, bx + sway, startY - h);
    ctx.quadraticCurveTo(bx + 1.4 + sway * 0.5, startY - h * 0.6, bx + 2.3, startY);
    ctx.closePath();
    ctx.fill();
  }
}

function drawRockyGravel(scrollSpeed = 0.25) {
  const groundY = H - 44;
  const span = W + 80;
  for (let i = 0; i < 42; i++) {
    const rawX = (i * (span / 42) + ((i * 19) % 15) - tick * scrollSpeed);
    const gx = ((rawX % span) + span) % span - 40;
    const gy = groundY + 2 + ((i * 5) % 9);
    const rw = 4 + (i % 4) * 2.2;
    const rh = 2.5 + (i % 3) * 1.3;
    ctx.fillStyle = i % 3 === 0 ? '#78716c' : i % 3 === 1 ? '#57534e' : '#a8a29e';
    ctx.beginPath();
    ctx.ellipse(gx, gy, rw, rh, (i % 5) * 0.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawDriftingClouds(color = 'rgba(255, 255, 255, 0.22)', speed = 0.22) {
  ctx.save();
  ctx.fillStyle = color;
  const span = W + 260;
  for (let c = 0; c < 5; c++) {
    const cx = ((c * 230 + tick * speed) % span) - 130;
    const cy = 34 + (c % 3) * 26;
    ctx.beginPath();
    ctx.arc(cx, cy, 20, 0, Math.PI * 2);
    ctx.arc(cx + 18, cy - 6, 24, 0, Math.PI * 2);
    ctx.arc(cx + 38, cy, 18, 0, Math.PI * 2);
    ctx.arc(cx + 18, cy + 6, 20, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawTexturedTree(x, baseY, h, palette = null) {
  const c = palette || {
    trunk: '#451a03', bark: '#78350f',
    t1: '#14532d', h1: '#22c55e',
    t2: '#166534', h2: '#4ade80',
    t3: '#15803d', h3: '#86efac'
  };
  ctx.fillStyle = c.trunk;
  ctx.fillRect(x - 7, baseY - 26, 14, 26);
  ctx.strokeStyle = c.bark;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x - 2, baseY - 24); ctx.lineTo(x - 2, baseY - 4);
  ctx.moveTo(x + 3, baseY - 20); ctx.lineTo(x + 3, baseY - 2);
  ctx.stroke();

  const tiers = [
    { yOff: 22, w: 42, tierH: h * 0.46, col: c.t1, hi: c.h1 },
    { yOff: 46, w: 34, tierH: h * 0.42, col: c.t2, hi: c.h2 },
    { yOff: 68, w: 24, tierH: h * 0.36, col: c.t3, hi: c.h3 }
  ];
  tiers.forEach(tr => {
    const yBot = baseY - tr.yOff;
    const yTop = yBot - tr.tierH;
    ctx.fillStyle = tr.col;
    ctx.beginPath();
    ctx.moveTo(x, yTop);
    ctx.lineTo(x - tr.w, yBot);
    ctx.lineTo(x + tr.w, yBot);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = tr.hi;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, yTop + 3);
    ctx.lineTo(x - tr.w * 0.72, yBot - 3);
    ctx.stroke();

    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath();
    ctx.moveTo(x, yTop);
    ctx.lineTo(x + tr.w, yBot);
    ctx.lineTo(x + 2, yBot);
    ctx.closePath();
    ctx.fill();
  });
}

function drawDetailedMountain(x, baseY, w, h, snowLine = 0.36, snowyBase = false) {
  ctx.fillStyle = snowyBase ? '#94a3b8' : '#334155';
  ctx.beginPath();
  ctx.moveTo(x - w, baseY);
  ctx.lineTo(x, baseY - h);
  ctx.lineTo(x + w, baseY);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = snowyBase ? '#64748b' : '#1e293b';
  ctx.beginPath();
  ctx.moveTo(x, baseY - h);
  ctx.lineTo(x + w, baseY);
  ctx.lineTo(x + w * 0.12, baseY);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = snowyBase ? '#cbd5e1' : '#475569';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x, baseY - h);
  ctx.lineTo(x - w * 0.14, baseY - h * 0.55);
  ctx.lineTo(x + w * 0.06, baseY - h * 0.25);
  ctx.stroke();

  if (snowLine > 0) {
    const sy = baseY - h * (1 - snowLine);
    const sw = w * snowLine;
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(x, baseY - h);
    ctx.lineTo(x - sw, sy);
    ctx.lineTo(x - sw * 0.45, sy + 9);
    ctx.lineTo(x, sy - 4);
    ctx.lineTo(x + sw * 0.45, sy + 10);
    ctx.lineTo(x + sw, sy);
    ctx.closePath();
    ctx.fill();
  }
}

function drawEyrieCastle(cx, baseY) {
  ctx.fillStyle = '#44403c';
  ctx.beginPath();
  ctx.moveTo(cx - 88, baseY);
  ctx.lineTo(cx - 46, baseY - 125);
  ctx.lineTo(cx + 46, baseY - 125);
  ctx.lineTo(cx + 88, baseY);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#292524';
  ctx.beginPath();
  ctx.moveTo(cx + 8, baseY - 125);
  ctx.lineTo(cx + 46, baseY - 125);
  ctx.lineTo(cx + 88, baseY);
  ctx.lineTo(cx + 15, baseY);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#d6d3d1';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 72, baseY - 2);
  ctx.lineTo(cx + 44, baseY - 34);
  ctx.lineTo(cx - 38, baseY - 68);
  ctx.lineTo(cx + 30, baseY - 98);
  ctx.lineTo(cx - 8, baseY - 124);
  ctx.stroke();

  const wallY = baseY - 125;
  ctx.fillStyle = '#e7e5e4';
  ctx.fillRect(cx - 36, wallY - 26, 72, 26);

  const towers = [
    { tx: cx - 34, w: 16, h: 46 },
    { tx: cx - 11, w: 22, h: 62 },
    { tx: cx + 18, w: 16, h: 46 }
  ];
  towers.forEach(tw => {
    ctx.fillStyle = '#f5f5f4';
    ctx.fillRect(tw.tx, wallY - tw.h, tw.w, tw.h);
    ctx.strokeStyle = '#a8a29e';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(tw.tx, wallY - tw.h, tw.w, tw.h);

    ctx.fillStyle = '#1e3a8a';
    ctx.beginPath();
    ctx.moveTo(tw.tx - 2, wallY - tw.h);
    ctx.lineTo(tw.tx + tw.w / 2, wallY - tw.h - 18);
    ctx.lineTo(tw.tx + tw.w + 2, wallY - tw.h);
    ctx.closePath();
    ctx.fill();
  });

  ctx.fillStyle = '#fde047';
  ctx.fillRect(cx - 3, wallY - 46, 6, 9);
  ctx.fillRect(cx - 28, wallY - 32, 4, 7);
  ctx.fillRect(cx + 24, wallY - 32, 4, 7);
}

function drawStripedPavilion(ctx, px, baseY, w, h, c1, c2) {
  ctx.fillStyle = '#78350f';
  ctx.fillRect(px - w * 0.42, baseY - h, 4, h);
  ctx.fillRect(px + w * 0.42 - 4, baseY - h, 4, h);

  const stripes = 8;
  const sw = (w + 12) / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? c1 : c2;
    const sx0 = px - (w + 12) * 0.5 + i * sw;
    const sx1 = sx0 + sw;
    const topRatio = Math.abs((i - (stripes - 1) * 0.5) / ((stripes - 1) * 0.5));
    const topY = baseY - h - 12 + topRatio * 6;
    ctx.beginPath();
    ctx.moveTo(px + (sx0 - px) * 0.62, topY);
    ctx.lineTo(px + (sx1 - px) * 0.62, topY);
    ctx.lineTo(sx1, baseY - h);
    ctx.lineTo(sx0, baseY - h);
    ctx.closePath();
    ctx.fill();
  }
}

function drawDocksideScene(groundY) {
  const townSpan = W + 340;

  // 1a. Wooden boardwalk ground directly beneath the 1st row of houses, scrolling at the EXACT SAME speed (-tick * 0.16)!
  const baseY1 = groundY - 68;
  ctx.fillStyle = '#78350f';
  ctx.fillRect(0, baseY1, W, 10);
  ctx.fillStyle = '#451a03';
  ctx.fillRect(0, baseY1 + 8, W, 4);
  const plankSpan1 = W + 64;
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 1.5;
  for (let pk = 0; pk < Math.ceil(plankSpan1 / 22); pk++) {
    const px = (((pk * 22 - tick * 0.16) % plankSpan1) + plankSpan1) % plankSpan1 - 32;
    ctx.beginPath(); ctx.moveTo(px, baseY1); ctx.lineTo(px, baseY1 + 10); ctx.stroke();
  }

  // 1b. Back row of houses & striped market pavilions standing on that wooden boardwalk
  for (let b = 0; b < 11; b++) {
    const bx = (((b * 105 - tick * 0.16) % townSpan) + townSpan) % townSpan - 170;
    if (b % 3 === 2) {
      drawStripedPavilion(ctx, bx + 30, baseY1, 56, 26, b % 6 === 2 ? '#ef4444' : '#0284c7', '#f8fafc');
    } else {
      const bh = 46 + (b % 3) * 10;
      ctx.fillStyle = b % 2 === 0 ? '#64748b' : '#78350f';
      ctx.fillRect(bx, baseY1 - bh, 64, bh);
      ctx.fillStyle = b % 2 === 0 ? '#991b1b' : '#0369a1';
      ctx.beginPath();
      ctx.moveTo(bx - 4, baseY1 - bh);
      ctx.lineTo(bx + 32, baseY1 - bh - 12);
      ctx.lineTo(bx + 68, baseY1 - bh);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.fillRect(bx + 12, baseY1 - bh + 10, 9, 9);
      ctx.fillRect(bx + 42, baseY1 - bh + 10, 9, 9);
    }
  }

  // 1c. Boxes & barrels at the EXACT SAME height level & scroll speed (-tick * 0.16) as the 1st level of houses!
  for (let pr = 0; pr < 14; pr++) {
    const px = (((pr * 82 + 68 - tick * 0.16) % townSpan) + townSpan) % townSpan - 170;
    const py = baseY1;
    ctx.fillStyle = '#b45309';
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.rect(px - 10, py - 9, 9, 9);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.roundRect(px + 2, py - 9, 8, 9, 3);
    ctx.fill(); ctx.stroke();
  }

  // 2. Rolling green hills & upper stone terrace moving at the EXACT SAME speed (-tick * 0.25) as the 2nd row of houses!
  ctx.fillStyle = '#15803d';
  ctx.beginPath();
  ctx.moveTo(0, groundY - 42);
  for (let hx = 0; hx <= W + 36; hx += 36) {
    const worldX = hx + tick * 0.25;
    ctx.lineTo(hx, groundY - 58 - Math.sin(worldX * 0.015) * 10);
  }
  ctx.lineTo(W, groundY - 42);
  ctx.closePath();
  ctx.fill();

  // Solid wooden & stone seawall terrace directly beneath the 2nd layer of houses (baseY2 = groundY - 42), scrolling at -tick * 0.25!
  ctx.fillStyle = '#5c2d16';
  ctx.fillRect(0, groundY - 46, W, 10);
  ctx.fillStyle = '#475569';
  ctx.fillRect(0, groundY - 42, W, 6);
  ctx.strokeStyle = '#291205';
  ctx.lineWidth = 1.5;
  const plankSpan2 = W + 72;
  for (let sx = 0; sx < Math.ceil(plankSpan2 / 24); sx++) {
    const px2 = (((sx * 24 - tick * 0.25) % plankSpan2) + plankSpan2) % plankSpan2 - 36;
    ctx.strokeRect(px2, groundY - 46, 24, 9);
  }

  // 3. Front row (2nd layer) of houses & striped market pavilions standing on that stone ground terrace
  for (let b2 = 0; b2 < 10; b2++) {
    const bx2 = (((b2 * 116 + 48 - tick * 0.25) % townSpan) + townSpan) % townSpan - 170;
    const baseY2 = groundY - 42;
    if (b2 % 3 === 1) {
      drawStripedPavilion(ctx, bx2 + 32, baseY2, 62, 28, b2 % 6 === 1 ? '#f59e0b' : '#10b981', '#ffffff');
    } else {
      const bh2 = 44 + (b2 % 2) * 10;
      ctx.fillStyle = b2 % 2 === 0 ? '#94a3b8' : '#78350f';
      ctx.fillRect(bx2, baseY2 - bh2, 66, bh2);
      ctx.fillStyle = b2 % 2 === 0 ? '#b91c1c' : '#1d4ed8';
      ctx.beginPath();
      ctx.moveTo(bx2 - 4, baseY2 - bh2);
      ctx.lineTo(bx2 + 33, baseY2 - bh2 - 12);
      ctx.lineTo(bx2 + 70, baseY2 - bh2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.fillRect(bx2 + 12, baseY2 - bh2 + 10, 10, 10);
      ctx.fillRect(bx2 + 44, baseY2 - bh2 + 10, 10, 10);
    }
  }

  // 4. Harbor water channel & shoreline IN FRONT of the 2nd layer of houses, with boats IN FRONT of the shoreline!
  ctx.fillStyle = '#0369a1';
  ctx.fillRect(0, groundY - 38, W, 18);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(0, groundY - 31, W, 10);
  // Crisp shoreline foam/edge line behind the boats
  ctx.strokeStyle = '#bae6fd';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(0, groundY - 38); ctx.lineTo(W, groundY - 38); ctx.stroke();

  for (let sh = 0; sh < 3; sh++) {
    const shX = (((sh * 280 + tick * (sh % 2 === 0 ? 0.36 : -0.28)) % (W + 220)) + (W + 220)) % (W + 220) - 110;
    const shY = groundY - 27 + Math.sin(tick * 0.06 + sh) * 1.5;
    ctx.save();
    ctx.translate(shX, shY);
    ctx.scale(1.55, 1.55);
    // Hull (drawn IN FRONT of the shoreline and houses!)
    ctx.fillStyle = '#451a03';
    ctx.strokeStyle = '#1c1917';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-26, -4);
    ctx.lineTo(26, -4);
    ctx.lineTo(20, 5);
    ctx.lineTo(-20, 5);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Mast & billowing sail
    ctx.fillStyle = '#78350f';
    ctx.fillRect(-1.5, -26, 3, 22);
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(1.5, -24);
    ctx.quadraticCurveTo(18, -14, 1.5, -6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#78350f';
  ctx.fillRect(0, groundY - 24, W, 12);
  ctx.fillStyle = '#451a03';
  for (let p = 18; p < W; p += 58) {
    ctx.fillRect(p, groundY - 26, 9, 28);
  }

  const shipLeft = W * 0.08;
  const shipW = W * 0.92;
  const deckY = groundY - 6;

  // Huge Captain's Den on right side going off screen edge with door & planking
  const denX = W * 0.80;
  const denW = W - denX + 10;
  const denH = 112;
  ctx.fillStyle = '#78350f';
  ctx.fillRect(denX, deckY - denH, denW, denH);
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 2;
  for (let py = deckY - denH + 14; py < deckY; py += 14) {
    ctx.beginPath(); ctx.moveTo(denX, py); ctx.lineTo(W, py); ctx.stroke();
  }
  ctx.fillStyle = '#451a03';
  ctx.fillRect(denX + 14, deckY - 66, 28, 66);
  ctx.fillStyle = '#facc15';
  ctx.beginPath(); ctx.arc(denX + 36, deckY - 32, 2.5, 0, Math.PI * 2); ctx.fill();

  // Ship planks & railings
  ctx.fillStyle = '#b45309';
  ctx.fillRect(shipLeft, deckY, shipW, 12);
  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(shipLeft, deckY - 16); ctx.lineTo(denX, deckY - 16); ctx.stroke();
  for (let rx = shipLeft; rx <= denX; rx += 28) {
    ctx.beginPath(); ctx.moveTo(rx, deckY - 16); ctx.lineTo(rx, deckY); ctx.stroke();
  }

  // Gangplank to walk
  ctx.fillStyle = '#92400e';
  ctx.beginPath();
  ctx.moveTo(shipLeft + 8, deckY + 2);
  ctx.lineTo(shipLeft - 42, groundY + 14);
  ctx.lineTo(shipLeft - 24, groundY + 14);
  ctx.lineTo(shipLeft + 24, deckY + 2);
  ctx.closePath();
  ctx.fill();

  // HUGE grainy wooden mast IN FRONT of railing layer & sail reaching above screen
  const mastX = W * 0.46;
  ctx.fillStyle = '#5c260a';
  ctx.fillRect(mastX - 10, 0, 20, deckY + 4);
  ctx.strokeStyle = '#3b1504';
  ctx.lineWidth = 1.5;
  [-5, 0, 5].forEach(gx => {
    ctx.beginPath(); ctx.moveTo(mastX + gx, 0); ctx.lineTo(mastX + gx, deckY + 4); ctx.stroke();
  });
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(mastX + 10, -10);
  ctx.quadraticCurveTo(mastX + 78, deckY - 115, mastX + 10, deckY - 56);
  ctx.closePath();
  ctx.fill();
}

function drawSmaugsDenScene(groundY) {
  // 1. Evenly spaced dark red full-height Ionic columns
  const colCount = 5;
  const colSpan = W + 200;
  for (let c = 0; c < colCount; c++) {
    const cx = (((c * (colSpan / colCount) - tick * 0.12) % colSpan) + colSpan) % colSpan - 100;
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(cx - 14, 14, 28, groundY - 26);
    ctx.strokeStyle = '#450a0a';
    ctx.lineWidth = 1.3;
    [-7, 0, 7].forEach(fl => {
      ctx.beginPath(); ctx.moveTo(cx + fl, 16); ctx.lineTo(cx + fl, groundY - 28); ctx.stroke();
    });
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(cx - 20, 0, 40, 14);
    ctx.beginPath();
    ctx.arc(cx - 18, 9, 6, 0, Math.PI * 2);
    ctx.arc(cx + 18, 9, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(cx - 18, groundY - 14, 36, 14);
  }

  // 2. Three parallax gold layers — randomly clumped coins + rare slow goblin head peek behind a pile!
  const goldLayers = [
    { speed: 0.10, amp: 132, color: '#78350f', count: 6, yBase: groundY - 10 },
    { speed: 0.20, amp: 102, color: '#ca8a04', count: 7, yBase: groundY - 4 },
    { speed: 0.34, amp: 78,  color: '#facc15', count: 8, yBase: groundY + 2 }
  ];
  // Rare slow peek (~once every 32 seconds at 60fps; lasts 260 ticks = ~4.3s):
  // slowly rises (0..75), watches steadily (75..185), then slowly sinks back below the hill (185..260)
  const peekCycle = tick % 1920;
  const peekActive = peekCycle < 260;
  let peekRatio = 0;
  if (peekActive) {
    if (peekCycle < 75) peekRatio = peekCycle / 75;
    else if (peekCycle < 185) peekRatio = 1;
    else peekRatio = Math.max(0, 1 - (peekCycle - 185) / 75);
  }
  const peekLift = peekRatio * 14;

  goldLayers.forEach((lyr, lIdx) => {
    const span = W + 280;
    for (let p = 0; p < lyr.count; p++) {
      const px = (((p * (span / lyr.count) + lIdx * 48 - tick * lyr.speed) % span) + span) % span - 140;

      // Rare Goblin head slowly rising behind the crest of middle pile (lIdx === 1, p === 2)
      if (lIdx === 1 && p === 2 && peekActive) {
        const crestY = lyr.yBase - lyr.amp * 0.50;
        const gx = px + 2;
        const gy = crestY + 7 - peekLift;

        // Small burst of gold coins popping out when he rises!
        if (peekCycle < 95) {
          const bp = peekCycle / 95;
          const burstSeeds = [-14, -8, -3, 4, 10, 15];
          burstSeeds.forEach((bxOff, bIdx) => {
            const arcX = gx + bxOff * (0.4 + bp * 0.9);
            const arcY = crestY - 4 - Math.sin(bp * Math.PI) * (14 + (bIdx % 3) * 5) + bp * bp * 12;
            ctx.fillStyle = bIdx % 2 === 0 ? '#fef08a' : '#fde047';
            ctx.strokeStyle = '#92400e'; ctx.lineWidth = 0.8;
            ctx.beginPath(); ctx.ellipse(arcX, arcY, 2.7, 1.7, bp * 3 + bIdx, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          });
        }

        // Detailed peeking goblin head (pointed ears, green brow, glowing eyes) emerging from behind the hill
        ctx.save();
        ctx.fillStyle = '#4d7c0f';
        ctx.strokeStyle = '#1a2e05';
        ctx.lineWidth = 1.4;
        // Pointed goblin ears
        ctx.beginPath();
        ctx.moveTo(gx - 6, gy - 3); ctx.lineTo(gx - 13, gy - 6); ctx.lineTo(gx - 6, gy + 1);
        ctx.moveTo(gx + 6, gy - 3); ctx.lineTo(gx + 13, gy - 6); ctx.lineTo(gx + 6, gy + 1);
        ctx.fill(); ctx.stroke();
        // Rounded goblin head
        ctx.beginPath(); ctx.arc(gx, gy, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Glowing yellow-red eyes watching the hero
        ctx.fillStyle = '#fde047';
        ctx.fillRect(gx - 4.2, gy - 2.5, 2.6, 2.2);
        ctx.fillRect(gx + 1.6, gy - 2.5, 2.6, 2.2);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(gx - 3.6, gy - 2.0, 1.2, 1.2);
        ctx.fillRect(gx + 2.0, gy - 2.0, 1.2, 1.2);
        ctx.restore();
      }

      // Gold mound silhouette
      ctx.fillStyle = lyr.color;
      ctx.beginPath();
      ctx.moveTo(px - 76, lyr.yBase);
      ctx.quadraticCurveTo(px, lyr.yBase - lyr.amp, px + 76, lyr.yBase);
      ctx.closePath();
      ctx.fill();

      // Evenly distributed coins across the entire surface of each gold pile (with natural organic jitter)
      const pileSeed = (lIdx * 97 + p * 31) >>> 0;
      const cols = 7;
      const rows = 3;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const h = ((pileSeed + row * 41 + col * 17) * 2654435761) >>> 0;
          const u = (col + 0.5) / cols; // 0..1 across width
          const baseOx = (u - 0.5) * 116 + (((h % 11) - 5) * 1.3);
          const normX = Math.min(0.92, Math.abs(baseOx) / 72);
          const domeEnvelope = Math.max(0.12, 1 - normX * normX);
          const v = (row + 0.45) / rows; // 0..1 vertically within pile
          const maxRise = lyr.amp * 0.46 * domeEnvelope;
          const oy = lyr.yBase - Math.max(3, maxRise * (0.22 + v * 0.72) + (((h >> 8) % 7) - 3));
          ctx.fillStyle = (row + col) % 3 === 0 ? '#fef08a' : (row + col) % 2 === 0 ? '#fde047' : '#fbbf24';
          ctx.strokeStyle = 'rgba(120, 53, 15, 0.55)';
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.ellipse(px + baseOx, oy, 2.8, 1.7, ((h >> 4) % 5 - 2) * 0.14, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }
    }
  });

  // 3. Full-floor brick tiling + crisp, bright gold coins scattered across the floor!
  ctx.fillStyle = '#44403c';
  ctx.fillRect(0, groundY, W, H - groundY);
  for (let by = groundY; by < H; by += 8) {
    const rowShift = (((by - groundY) / 8) % 2) * 14;
    for (let bx = -14; bx < W + 14; bx += 28) {
      ctx.strokeStyle = '#292524';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(bx + rowShift, by, 28, 8);
    }
  }
  const floorCoinSpan = W + 120;
  for (let cSeed = 0; cSeed < 220; cSeed++) {
    const h1 = ((cSeed * 2654435761) >>> 0);
    const h2 = ((cSeed * 2246822519) >>> 0);
    const rawCx = ((h1 % 10000) / 10000) * floorCoinSpan - tick * 0.25;
    const cx = ((rawCx % floorCoinSpan) + floorCoinSpan) % floorCoinSpan - 60;
    const cy = groundY + 2.5 + ((h2 % 1000) / 1000) * Math.max(6, H - groundY - 5);
    ctx.fillStyle = cSeed % 3 === 0 ? '#fef08a' : cSeed % 2 === 0 ? '#fde047' : '#facc15';
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 3.1, 1.9, (h2 % 7 - 3) * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}

function drawMegacityCastle(ctx, x, groundY, scale = 0.88) {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(scale, scale);

  // Soft circular atmospheric glow behind spires (no rectangular bounding box)

  const p = {
    skyTint: 0.22,
    wallBack: '#cbd5e1', wallFront: '#e2e8f0', trim: '#94a3b8',
    roof: '#1e3a8a', gold: '#facc15', gate: '#1e293b'
  };

  // Citadel core & 7 high towers
  const highTowers = [
    { tx: -92, w: 18, h: 145, roofH: 26 },
    { tx: -58, w: 24, h: 178, roofH: 34 },
    { tx: -24, w: 28, h: 205, roofH: 40 },
    { tx:  10, w: 34, h: 232, roofH: 46 },
    { tx:  48, w: 26, h: 192, roofH: 36 },
    { tx:  82, w: 22, h: 162, roofH: 30 },
    { tx: 112, w: 18, h: 135, roofH: 24 }
  ];

  ctx.fillStyle = p.wallBack;
  ctx.fillRect(-105, -135, 225, 135);

  highTowers.forEach((tw, idx) => {
    ctx.fillStyle = idx % 2 === 0 ? p.wallBack : p.wallFront;
    ctx.fillRect(tw.tx, -tw.h, tw.w, tw.h);
    ctx.strokeStyle = p.trim;
    ctx.lineWidth = 1;
    ctx.strokeRect(tw.tx, -tw.h, tw.w, tw.h);

    ctx.fillStyle = p.wallFront;
    for (let bx = tw.tx; bx < tw.tx + tw.w - 2; bx += 6) {
      ctx.fillRect(bx, -tw.h - 4, 4, 4);
    }

    ctx.fillStyle = p.roof;
    ctx.beginPath();
    ctx.moveTo(tw.tx - 3, -tw.h - 3);
    ctx.lineTo(tw.tx + tw.w / 2, -tw.h - tw.roofH);
    ctx.lineTo(tw.tx + tw.w + 3, -tw.h - 3);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = p.gold;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(tw.tx + tw.w / 2, -tw.h - tw.roofH);
    ctx.lineTo(tw.tx + tw.w / 2, -tw.h - tw.roofH - 10);
    ctx.stroke();
    if (idx === 3 || idx === 1) {
      ctx.fillStyle = p.gold;
      ctx.beginPath();
      ctx.moveTo(tw.tx + tw.w / 2, -tw.h - tw.roofH - 10);
      ctx.lineTo(tw.tx + tw.w / 2 + 10, -tw.h - tw.roofH - 7);
      ctx.lineTo(tw.tx + tw.w / 2, -tw.h - tw.roofH - 4);
      ctx.fill();
    }

    ctx.fillStyle = p.gold;
    for (let wy = -tw.h + 14; wy < -75; wy += 22) {
      ctx.fillRect(tw.tx + tw.w / 2 - 1.5, wy, 3, 6);
    }
  });

  // Layer 1 City Wall (Upper / Inner Ring Wall + Bastion Towers)
  const wall1Y = -88;
  ctx.fillStyle = p.wallFront;
  ctx.fillRect(-155, wall1Y, 325, 88);
  ctx.strokeStyle = p.trim;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(-155, wall1Y, 325, 88);
  for (let cx = -155; cx <= 165; cx += 9) {
    ctx.fillStyle = p.wallFront;
    ctx.fillRect(cx, wall1Y - 5, 5, 5);
  }
  [-155, -102, -45, 22, 85, 148].forEach((bx, bIdx) => {
    const bh = 106 + (bIdx % 2) * 10;
    ctx.fillStyle = p.wallFront;
    ctx.fillRect(bx - 9, -bh, 18, bh);
    ctx.strokeRect(bx - 9, -bh, 18, bh);
    ctx.fillStyle = p.roof;
    ctx.beginPath();
    ctx.moveTo(bx - 11, -bh);
    ctx.lineTo(bx, -bh - 16);
    ctx.lineTo(bx + 11, -bh);
    ctx.closePath();
    ctx.fill();
  });

  // Layer 2 City Wall (Lower / Outer Megacity Curtain Wall + Twin Gatehouse)
  const wall2Y = -52;
  ctx.fillStyle = p.wallBack;
  ctx.fillRect(-205, wall2Y, 425, 52);
  ctx.strokeStyle = p.trim;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(-205, wall2Y, 425, 52);
  ctx.fillStyle = p.trim;
  ctx.fillRect(-205, wall2Y + 6, 425, 4);
  for (let cx = -205; cx <= 215; cx += 8) {
    ctx.fillStyle = p.wallFront;
    ctx.fillRect(cx, wall2Y - 5, 4.5, 5);
  }
  [-205, -142, -78, 72, 138, 202].forEach(ox => {
    ctx.fillStyle = p.wallFront;
    ctx.fillRect(ox - 8, -68, 16, 68);
    ctx.strokeRect(ox - 8, -68, 16, 68);
    ctx.fillStyle = p.roof;
    ctx.beginPath();
    ctx.moveTo(ox - 10, -68);
    ctx.lineTo(ox, -81);
    ctx.lineTo(ox + 10, -68);
    ctx.closePath();
    ctx.fill();
  });

  ctx.fillStyle = p.wallFront;
  ctx.fillRect(-26, -74, 16, 74);
  ctx.fillRect(10, -74, 16, 74);
  ctx.strokeRect(-26, -74, 16, 74);
  ctx.strokeRect(10, -74, 16, 74);
  ctx.fillStyle = p.gate;
  ctx.beginPath();
  ctx.arc(0, -24, 11, Math.PI, 0);
  ctx.lineTo(11, 0);
  ctx.lineTo(-11, 0);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawOakTree(x, baseY, h, pal) {
  ctx.fillStyle = pal.trunk;
  ctx.beginPath();
  ctx.moveTo(x - 9, baseY);
  ctx.lineTo(x - 5, baseY - h * 0.45);
  ctx.lineTo(x + 5, baseY - h * 0.45);
  ctx.lineTo(x + 9, baseY);
  ctx.closePath();
  ctx.fill();

  const cy = baseY - h * 0.62;
  const r = h * 0.34;
  ctx.fillStyle = pal.t1;
  ctx.beginPath();
  ctx.arc(x - r * 0.68, cy + 6, r * 0.72, 0, Math.PI * 2);
  ctx.arc(x + r * 0.68, cy + 6, r * 0.72, 0, Math.PI * 2);
  ctx.arc(x, cy - 6, r * 0.92, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = pal.h3;
  ctx.beginPath();
  ctx.arc(x - r * 0.25, cy - 10, r * 0.55, 0, Math.PI * 2);
  ctx.fill();
}

function drawCypressTree(x, baseY, h, pal) {
  ctx.fillStyle = pal.trunk;
  ctx.fillRect(x - 4, baseY - 18, 8, 18);
  ctx.fillStyle = pal.t1;
  ctx.beginPath();
  ctx.moveTo(x, baseY - h * 1.15);
  ctx.quadraticCurveTo(x - 20, baseY - h * 0.45, x - 12, baseY - 14);
  ctx.lineTo(x + 12, baseY - 14);
  ctx.quadraticCurveTo(x + 20, baseY - h * 0.45, x, baseY - h * 1.15);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = pal.h2;
  ctx.beginPath();
  ctx.moveTo(x, baseY - h * 1.12);
  ctx.quadraticCurveTo(x - 11, baseY - h * 0.45, x - 5, baseY - 16);
  ctx.lineTo(x, baseY - 16);
  ctx.closePath();
  ctx.fill();
}

function drawForestSpeciesTree(species, x, baseY, h, pal) {
  // All woodland species EXCEPT birch (oak, pine, cypress)
  if (species === 'oak') drawOakTree(x, baseY, h, pal);
  else if (species === 'cypress') drawCypressTree(x, baseY, h, pal);
  else drawTexturedTree(x, baseY, h, pal);
}

function drawRoadsideBoulder(x, groundY, styleId) {
  ctx.save();
  ctx.translate(x, groundY + 3);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 22, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  if (styleId === 1) {
    // #01 Mossy River Boulders
    ctx.fillStyle = '#64748b';
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-18, 1);
    ctx.quadraticCurveTo(-20, -16, -4, -18);
    ctx.quadraticCurveTo(14, -19, 17, 1);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.moveTo(-14, -9);
    ctx.quadraticCurveTo(-4, -19, 11, -11);
    ctx.quadraticCurveTo(3, -7, -14, -9);
    ctx.fill();

    ctx.fillStyle = '#475569';
    ctx.beginPath();
    ctx.ellipse(17, 0, 7, 5, 0, Math.PI, 0);
    ctx.fill(); ctx.stroke();
  } else if (styleId === 2) {
    // #02 Craggy Granite Outcrops
    ctx.fillStyle = '#57534e';
    ctx.strokeStyle = '#1c1917';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-20, 1); ctx.lineTo(-14, -18); ctx.lineTo(-2, -24);
    ctx.lineTo(12, -16); ctx.lineTo(19, 1);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#a8a29e';
    ctx.beginPath();
    ctx.moveTo(-14, -18); ctx.lineTo(-2, -24); ctx.lineTo(-4, -6); ctx.lineTo(-17, -4);
    ctx.closePath();
    ctx.fill();
  } else {
    // #03 Ancient Carved Waystones
    ctx.fillStyle = '#78716c';
    ctx.strokeStyle = '#292524';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-12, 1); ctx.lineTo(-9, -24); ctx.quadraticCurveTo(0, -30, 9, -24); ctx.lineTo(12, 1);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, -13, 4.5, 0, Math.PI * 1.65);
    ctx.stroke();
  }
  ctx.restore();
}

function drawDoubleArmRoadSign(x, groundY) {
  // #02 Double-Arm Crossroads Sign
  ctx.save();
  ctx.translate(x, groundY + 3);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 13, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#78350f';
  ctx.strokeStyle = '#291205';
  ctx.lineWidth = 1.5;
  ctx.fillRect(-3, -44, 6, 45);
  ctx.strokeRect(-3, -44, 6, 45);

  ctx.fillStyle = '#b45309';
  ctx.beginPath();
  ctx.moveTo(-10, -41); ctx.lineTo(14, -41); ctx.lineTo(20, -36); ctx.lineTo(14, -31); ctx.lineTo(-10, -31);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#92400e';
  ctx.beginPath();
  ctx.moveTo(10, -29); ctx.lineTo(-14, -29); ctx.lineTo(-20, -24); ctx.lineTo(-14, -19); ctx.lineTo(10, -19);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}

function drawBackgroundLayers(r) {
  const groundY = H - 38;

  if (r.prop === 'forest') {
    // 1. Drifting soft clouds
    drawDriftingClouds('rgba(255, 255, 255, 0.32)', 0.20);

    // 2. Further background layer: distant rolling foothills
    ctx.fillStyle = '#4ade80';
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    for (let hx = 0; hx <= W + 40; hx += 40) {
      const wx = hx + tick * 0.05;
      ctx.lineTo(hx, groundY - 74 - Math.sin(wx * 0.008) * 16 - Math.cos(wx * 0.019) * 8);
    }
    ctx.lineTo(W, groundY);
    ctx.closePath();
    ctx.fill();

    // 3. Deep unmoving Royal White-Stone Megacity Citadel on hero's side (left)
    drawMegacityCastle(ctx, W * 0.22, groundY - 20, 0.85);

    // 4. Closer rolling meadow hills
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    for (let mx = 0; mx <= W + 32; mx += 32) {
      const wx = mx + tick * 0.09;
      ctx.lineTo(mx, groundY - 38 - Math.sin(wx * 0.012 + 1.2) * 11);
    }
    ctx.lineTo(W, groundY);
    ctx.closePath();
    ctx.fill();

    // 5. Distant bird silhouettes
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.55)';
    ctx.lineWidth = 1.5;
    for (let bd = 0; bd < 5; bd++) {
      const bx = (((bd * 165 + tick * 0.35) % (W + 100)) + (W + 100)) % (W + 100) - 50;
      const by = 36 + (bd % 3) * 18 + Math.sin(tick * 0.05 + bd) * 5;
      const flap = Math.sin(tick * 0.16 + bd) * 4;
      ctx.beginPath();
      ctx.moveTo(bx - 7, by - flap); ctx.quadraticCurveTo(bx - 3, by - 4, bx, by);
      ctx.quadraticCurveTo(bx + 3, by - 4, bx + 7, by - flap);
      ctx.stroke();
    }

    // 6. Four parallax layers of trees (all woodland species EXCEPT birch: oak, pine, cypress)
    const treeLayers = [
      {
        count: 14, speed: 0.09, yOff: -12, hBase: 54, hVar: 9,
        species: ['oak', 'cypress', 'pine'],
        pal: { trunk: '#3f2305', bark: '#5c2d16', t1: '#15803d', h1: '#4ade80', t2: '#16a34a', h2: '#86efac', t3: '#22c55e', h3: '#bbf7d0' }
      },
      {
        count: 12, speed: 0.13, yOff: -7, hBase: 68, hVar: 11,
        species: ['pine', 'oak', 'cypress', 'oak'],
        pal: { trunk: '#3f2305', bark: '#78350f', t1: '#166534', h1: '#22c55e', t2: '#15803d', h2: '#4ade80', t3: '#16a34a', h3: '#86efac' }
      },
      {
        count: 10, speed: 0.18, yOff: -2, hBase: 86, hVar: 14,
        species: ['oak', 'pine', 'cypress'],
        pal: { trunk: '#451a03', bark: '#78350f', t1: '#14532d', h1: '#22c55e', t2: '#166534', h2: '#4ade80', t3: '#15803d', h3: '#86efac' }
      },
      {
        count: 8, speed: 0.24, yOff: 2, hBase: 104, hVar: 16,
        species: ['pine', 'oak', 'pine', 'cypress'],
        pal: { trunk: '#451a03', bark: '#92400e', t1: '#064e3b', h1: '#16a34a', t2: '#14532d', h2: '#22c55e', t3: '#166534', h3: '#4ade80' }
      }
    ];

    treeLayers.forEach((lyr, lIdx) => {
      const span = W + 280;
      for (let i = 0; i < lyr.count; i++) {
        const tx = (((i * (span / lyr.count) + lIdx * 37 - tick * lyr.speed) % span) + span) % span - 140;
        const sp = lyr.species[(i + lIdx) % lyr.species.length];
        drawForestSpeciesTree(sp, tx, groundY + lyr.yOff, lyr.hBase + (i % 3) * lyr.hVar, lyr.pal);
      }
    });

    // 7. Occasional roadside boulders (#01 mossy, #02 granite, #03 waystone) & double-arm crossroad signs
    const propSpan = W + 620;
    [1, 2, 3].forEach((bStyle, idx) => {
      const bx = (((idx * (propSpan / 3) + 110 - tick * 0.25) % propSpan) + propSpan) % propSpan - 310;
      drawRoadsideBoulder(bx, groundY, bStyle);
    });
    for (let s = 0; s < 2; s++) {
      const sx = (((s * (propSpan / 2) + 290 - tick * 0.25) % propSpan) + propSpan) % propSpan - 310;
      drawDoubleArmRoadSign(sx, groundY);
    }

    // Ray-traced-esque slanted daylight shadows on ground
    ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
    ctx.beginPath();
    ctx.moveTo(W * 0.18, groundY); ctx.lineTo(W * 0.32, groundY); ctx.lineTo(W * 0.38, H); ctx.lineTo(W * 0.22, H);
    ctx.closePath(); ctx.fill();
    drawWindStreams('rgba(255, 255, 255, 0.25)', 1.0);
  } else if (r.prop === 'swamp') {
    // Dark swamp ambient (no sun glow — light comes from fireflies)
    ctx.fillStyle = 'rgba(7, 15, 18, 0.55)';
    ctx.fillRect(0, 0, W, groundY);

    // Swamp water strip along base
    ctx.fillStyle = '#0f3b2e';
    ctx.fillRect(0, groundY - 12, W, 14);
    ctx.strokeStyle = 'rgba(134, 239, 172, 0.25)';
    ctx.lineWidth = 1.4;
    for (let wv = 0; wv < 9; wv++) {
      const wx = (((wv * 95 + tick * 0.35) % (W + 80)) + (W + 80)) % (W + 80) - 40;
      ctx.beginPath(); ctx.moveTo(wx, groundY - 6); ctx.lineTo(wx + 28, groundY - 6); ctx.stroke();
    }

    // Rare Witch Huts perched on stilts in the murky swamp background!
    const hutSpan = (W + 420) * 2.6;
    const hutX = (((W * 0.68 - tick * 0.14) % hutSpan) + hutSpan) % hutSpan - 210;
    const hutY = groundY - 26;
    ctx.save();
    // Wooden stilts into swamp water
    ctx.strokeStyle = '#291509'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(hutX - 18, hutY); ctx.lineTo(hutX - 21, groundY + 4);
    ctx.moveTo(hutX + 18, hutY); ctx.lineTo(hutX + 21, groundY + 4);
    ctx.moveTo(hutX, hutY);      ctx.lineTo(hutX, groundY + 4);
    ctx.stroke();
    // Porch deck & crooked timber cabin
    ctx.fillStyle = '#451a03';
    ctx.fillRect(hutX - 25, hutY - 3, 50, 4);
    ctx.fillStyle = '#3b1d0e';
    ctx.strokeStyle = '#1c0a00'; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hutX - 20, hutY - 3); ctx.lineTo(hutX - 22, hutY - 30);
    ctx.lineTo(hutX + 22, hutY - 28); ctx.lineTo(hutX + 20, hutY - 3);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Crooked witch-hat shingled roof & smoking chimney
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath();
    ctx.moveTo(hutX - 28, hutY - 28);
    ctx.quadraticCurveTo(hutX - 6, hutY - 46, hutX + 4, hutY - 56);
    ctx.quadraticCurveTo(hutX + 12, hutY - 40, hutX + 28, hutY - 27);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Warm glowing eerie window
    ctx.fillStyle = '#facc15';
    ctx.fillRect(hutX - 8, hutY - 20, 7, 7);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(hutX - 6, hutY - 18, 3, 3);
    // Wispy chimney smoke
    for (let sm = 0; sm < 3; sm++) {
      const age = (tick * 0.35 + sm * 16) % 48;
      ctx.fillStyle = `rgba(148, 163, 184, ${(0.35 * (1 - age / 48)).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(hutX + 12 + Math.sin(tick * 0.03 + sm) * 4, hutY - 44 - age, 2.5 + age * 0.08, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Denser mangrove trees with sporadic branches & roots extending well below
    const span = W + 220;
    for (let i = 0; i < 14; i++) {
      const isBack = i % 2 === 0;
      const speed = isBack ? 0.12 : 0.22;
      const sx = (((i * (span / 14) - tick * speed) % span) + span) % span - 110;
      const treeH = isBack ? 68 + (i % 4) * 14 : 92 + (i % 4) * 18;
      const rustle = Math.sin(tick * 0.14 + i * 1.9) * (Math.sin(tick * 0.03 + i) > 0.65 ? 4.5 : 1.0);

      // Roots extending well below groundY into swamp water/mud
      ctx.strokeStyle = isBack ? '#090d16' : '#1c1917';
      ctx.lineWidth = isBack ? 2.5 : 4;
      [-22, -12, -4, 4, 12, 22].forEach(rx => {
        ctx.beginPath();
        ctx.moveTo(sx, groundY - treeH * 0.32);
        ctx.quadraticCurveTo(sx + rx * 0.85, groundY - 4, sx + rx * 1.1, groundY + 14);
        ctx.stroke();
      });

      // Trunk & sporadic branches
      ctx.fillStyle = isBack ? '#090d16' : '#1c1917';
      ctx.fillRect(sx - 5, groundY - treeH, 10, treeH * 0.78);
      ctx.strokeStyle = isBack ? '#090d16' : '#292524';
      ctx.lineWidth = 3;
      if (i % 2 === 0) {
        ctx.beginPath(); ctx.moveTo(sx, groundY - treeH * 0.65); ctx.lineTo(sx - 24, groundY - treeH * 0.82); ctx.stroke();
      }
      if (i % 3 === 0) {
        ctx.beginPath(); ctx.moveTo(sx, groundY - treeH * 0.52); ctx.lineTo(sx + 25, groundY - treeH * 0.70); ctx.stroke();
      }

      ctx.fillStyle = isBack ? '#14532d' : '#166534';
      ctx.beginPath();
      ctx.ellipse(sx + rustle, groundY - treeH - 8, isBack ? 30 : 42, isBack ? 17 : 23, 0, 0, Math.PI * 2);
      ctx.fill();

      // Peeking eyes: ~90% less frequent, ~2x longer duration when visible
      const eyeWave = Math.sin(tick * 0.008 + i * 4.1);
      if (eyeWave > 0.90) {
        ctx.fillStyle = '#fde047';
        ctx.fillRect(sx - 5 + rustle, groundY - treeH - 8, 2.4, 2.4);
        ctx.fillRect(sx + 2 + rustle, groundY - treeH - 8, 2.4, 2.4);
      }
    }

    // Denser cattails with random height variance
    for (let ct = 0; ct < 30; ct++) {
      const cx = (((ct * (span / 30) + 18 - tick * 0.28) % span) + span) % span - 110;
      const catH = 18 + ((ct * 17) % 24);
      const sway = Math.sin(tick * 0.06 + ct) * 3;
      ctx.strokeStyle = '#365314';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, groundY + 2); ctx.lineTo(cx + sway, groundY - catH); ctx.stroke();
      ctx.fillStyle = '#451a03';
      ctx.beginPath(); ctx.roundRect(cx + sway - 2.2, groundY - catH + 2, 4.4, Math.min(11, catH * 0.42), 2); ctx.fill();
    }

    // Lighting coming from fireflies themselves
    for (let ff = 0; ff < 16; ff++) {
      const fx = (ff * 67 + Math.sin(tick * 0.025 + ff) * 32 + W) % W;
      const fy = groundY - 22 - ((ff * 29) % 130) + Math.cos(tick * 0.04 + ff) * 10;
      // 3x slower cycle (3x interval) with a wider lit window (~3x duration)
      const phase = ((tick * 0.011 + ff * 0.37) % 1 + 1) % 1;
      const pulse = phase < 0.36 ? Math.sin((phase / 0.36) * Math.PI) : 0.06;
      ctx.save();
      ctx.globalAlpha = pulse;
      const glow = ctx.createRadialGradient(fx, fy, 1, fx, fy, 26);
      glow.addColorStop(0, 'rgba(253, 224, 71, 0.65)');
      glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(fx, fy, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(fx, fy, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    ctx.fillStyle = '#090d16';
    for (let fl = 0; fl < 10; fl++) {
      const bx = (fl * 83 + Math.cos(tick * 0.18 + fl * 2) * 14 + W) % W;
      const by = groundY - 18 - ((fl * 23) % 90) + Math.sin(tick * 0.25 + fl) * 9;
      ctx.fillRect(bx, by, 2.2, 2.2);
    }
    drawWindStreams('rgba(163, 230, 53, 0.14)', 0.8);
  } else if (r.prop === 'peaks') {
    const span = W + 340;
    // 1. Connected multi-peak mountain chains (no lonely single peaks)
    const peakRanges = [
      { off: 0.16, subPeaks: [{ dx: -64, w: 72, h: 125, s: 0.34 }, { dx: -8, w: 96, h: 185, s: 0.44 }, { dx: 52, w: 76, h: 148, s: 0.38 }] },
      { off: 0.56, subPeaks: [{ dx: -72, w: 78, h: 135, s: 0.36 }, { dx: -14, w: 104, h: 198, s: 0.46 }, { dx: 42, w: 88, h: 162, s: 0.40 }, { dx: 92, w: 64, h: 115, s: 0.30 }] },
      { off: 0.92, subPeaks: [{ dx: -54, w: 68, h: 120, s: 0.32 }, { dx: 6, w: 92, h: 172, s: 0.42 }, { dx: 58, w: 66, h: 112, s: 0.28 }] }
    ];
    peakRanges.forEach(rng => {
      const baseX = (((W * rng.off - tick * 0.10) % span) + span) % span - 170;
      rng.subPeaks.forEach(sp => {
        drawDetailedMountain(baseX + sp.dx, groundY + 2, sp.w, sp.h, sp.s, false);
      });
    });
    // 2. Multi-layered rolling & rocky hills + gold mines
    const hillLayers = [
      { speed: 0.18, baseH: 52, amp: 14, col: '#3f6212' },
      { speed: 0.28, baseH: 32, amp: 10, col: '#4d7c0f' }
    ];
    hillLayers.forEach((hl, hIdx) => {
      ctx.fillStyle = hl.col;
      ctx.beginPath();
      ctx.moveTo(0, groundY + 2);
      for (let hx = 0; hx <= W + 20; hx += 24) {
        const wx = hx + tick * hl.speed + hIdx * 120;
        ctx.lineTo(hx, groundY - hl.baseH - Math.sin(wx * 0.015) * hl.amp);
      }
      ctx.lineTo(W, groundY + 2);
      ctx.closePath();
      ctx.fill();
    });
    // Unified world-scroll loop where wide 2-layer wheat fields & clumped burning towns are strictly separated!
    const villageSpan = Math.max(1280, W + 620);

    // 1. Wide 2-Layer Golden Wheat Fields (placed at offsets 0.25 and 0.78, far away from towns at 0.04, 0.50, 0.96!)
    const wheatFields = [
      { centerFrac: 0.26, width: 195, burning: true },
      { centerFrac: 0.75, width: 210, burning: true }
    ];
    wheatFields.forEach((fld, wf) => {
      const fx0 = (((villageSpan * fld.centerFrac - fld.width * 0.5 - tick * 0.20) % villageSpan) + villageSpan) % villageSpan - 180;
      const fw = fld.width;
      const backY = groundY - 31;
      const frontY = groundY - 23;

      // Back Layer of Wheat Field (darker warm gold, slightly higher on slope for depth)
      ctx.fillStyle = '#5c2d16';
      ctx.fillRect(fx0 + 6, backY - 2, fw - 12, 5);
      for (let st = 6; st < fw - 6; st += 4.2) {
        const sx = fx0 + st;
        const sway = Math.sin(tick * 0.07 + sx * 0.08) * 2.6;
        const stalkH = 11 + ((Math.round(st) * 5) % 5);
        const onFire = fld.burning && (st > fw * 0.30 && st < fw * 0.72);
        ctx.strokeStyle = onFire ? '#92400e' : '#ca8a04';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(sx, backY); ctx.quadraticCurveTo(sx + sway * 0.5, backY - stalkH * 0.6, sx + sway, backY - stalkH); ctx.stroke();
        ctx.fillStyle = onFire ? '#78350f' : '#fde047';
        ctx.beginPath(); ctx.ellipse(sx + sway, backY - stalkH, 1.3, 2.7, 0.2, 0, Math.PI * 2); ctx.fill();
      }

      // Front Layer of Wheat Field (bright golden stalks + catching fire!)
      ctx.fillStyle = '#713f12';
      ctx.fillRect(fx0, frontY - 2, fw, 6);
      for (let st = 0; st < fw; st += 3.5) {
        const sx = fx0 + st;
        const sway = Math.sin(tick * 0.085 + sx * 0.09 + 1.1) * 3.4;
        const stalkH = 13 + ((Math.round(st) * 7) % 6);
        const onFire = fld.burning && (st > fw * 0.28 && st < fw * 0.74);
        ctx.strokeStyle = onFire ? '#b45309' : '#eab308';
        ctx.lineWidth = 1.7;
        ctx.beginPath(); ctx.moveTo(sx, frontY); ctx.quadraticCurveTo(sx + sway * 0.5, frontY - stalkH * 0.6, sx + sway, frontY - stalkH); ctx.stroke();
        ctx.fillStyle = onFire ? '#78350f' : '#fef08a';
        ctx.beginPath(); ctx.ellipse(sx + sway, frontY - stalkH, 1.5, 3.2, 0.2, 0, Math.PI * 2); ctx.fill();

        if (onFire && Math.round(st) % 8 === 0) {
          const flH = 11 + Math.sin(tick * 0.25 + st) * 4;
          ctx.fillStyle = '#f97316';
          ctx.beginPath(); ctx.moveTo(sx - 4.5, frontY); ctx.quadraticCurveTo(sx, frontY - flH - 5, sx + 4.5, frontY); ctx.fill();
          ctx.fillStyle = '#fde047';
          ctx.beginPath(); ctx.moveTo(sx - 2.2, frontY); ctx.quadraticCurveTo(sx, frontY - flH * 0.65, sx + 2.2, frontY); ctx.fill();
        }
      }
    });

    // 2. Clumped village clusters (more common: 3 clusters at 0.03, 0.50, 0.96, strictly separated from the fields!)
    const villageClusters = [
      {
        cx: 0.04,
        houses: [
          { dx: -26, w: 22, h: 16, roofH: 11, wall: '#5c2d16', roof: '#92400e', burning: true },
          { dx: -6,  w: 30, h: 28, roofH: 16, wall: '#451a03', roof: '#78350f', burning: true },
          { dx: 20,  w: 18, h: 14, roofH: 10, wall: '#713f12', roof: '#9a3412', burning: false },
          { dx: 36,  w: 14, h: 34, roofH: 14, wall: '#57534e', roof: '#1e3a8a', burning: true }
        ]
      },
      {
        cx: 0.50,
        houses: [
          { dx: -32, w: 34, h: 20, roofH: 13, wall: '#78350f', roof: '#991b1b', burning: true },
          { dx: -4,  w: 20, h: 24, roofH: 14, wall: '#5c2d16', roof: '#713f12', burning: true },
          { dx: 16,  w: 24, h: 15, roofH: 11, wall: '#451a03', roof: '#92400e', burning: false },
          { dx: 36,  w: 19, h: 21, roofH: 13, wall: '#5c2d16', roof: '#78350f', burning: true }
        ]
      },
      {
        cx: 0.95,
        houses: [
          { dx: -24, w: 26, h: 22, roofH: 14, wall: '#451a03', roof: '#78350f', burning: true },
          { dx: 2,   w: 18, h: 30, roofH: 15, wall: '#57534e', roof: '#991b1b', burning: true },
          { dx: 24,  w: 24, h: 16, roofH: 11, wall: '#713f12', roof: '#92400e', burning: false }
        ]
      }
    ];

    villageClusters.forEach((cl, cIdx) => {
      const baseClX = (((villageSpan * cl.cx - tick * 0.20) % villageSpan) + villageSpan) % villageSpan - 180;
      const vy = groundY - 28;

      cl.houses.forEach((hs, hIdx) => {
        const hx = baseClX + hs.dx;
        ctx.fillStyle = hs.wall;
        ctx.fillRect(hx - hs.w / 2, vy - hs.h, hs.w, hs.h + 2);
        // Glowing cottage windows
        ctx.fillStyle = hs.burning ? '#fb923c' : '#fde047';
        ctx.fillRect(hx - hs.w * 0.28, vy - hs.h * 0.65, 4, 4);
        if (hs.w > 22) ctx.fillRect(hx + hs.w * 0.12, vy - hs.h * 0.65, 4, 4);

        // Pitched roof
        ctx.fillStyle = hs.roof;
        ctx.beginPath();
        ctx.moveTo(hx - hs.w / 2 - 3, vy - hs.h);
        ctx.lineTo(hx, vy - hs.h - hs.roofH);
        ctx.lineTo(hx + hs.w / 2 + 3, vy - hs.h);
        ctx.closePath(); ctx.fill();

        if (hs.burning) {
          const fPulse = Math.sin(tick * 0.22 + hIdx * 1.7 + cIdx) * 3.5;
          ctx.fillStyle = '#f97316';
          ctx.beginPath();
          ctx.moveTo(hx - hs.w * 0.42, vy - hs.h);
          ctx.quadraticCurveTo(hx - 4, vy - hs.h - hs.roofH - 12 - fPulse, hx + 1, vy - hs.h - 4);
          ctx.quadraticCurveTo(hx + 6, vy - hs.h - hs.roofH - 15 + fPulse, hx + hs.w * 0.42, vy - hs.h);
          ctx.closePath(); ctx.fill();

          ctx.fillStyle = '#fde047';
          ctx.beginPath();
          ctx.moveTo(hx - hs.w * 0.22, vy - hs.h);
          ctx.quadraticCurveTo(hx, vy - hs.h - hs.roofH - 6 + fPulse, hx + hs.w * 0.22, vy - hs.h);
          ctx.closePath(); ctx.fill();

          // Rising smoke plumes
          for (let sm = 0; sm < 3; sm++) {
            const smAge = ((tick * 0.45 + hIdx * 19 + sm * 18) % 56);
            const smX = hx + Math.sin(tick * 0.04 + sm + hIdx) * 9 + smAge * 0.24;
            const smY = vy - hs.h - hs.roofH - smAge;
            ctx.fillStyle = `rgba(30, 41, 59, ${(0.58 * (1 - smAge / 56)).toFixed(2)})`;
            ctx.beginPath(); ctx.arc(smX, smY, 5 + smAge * 0.17, 0, Math.PI * 2); ctx.fill();
          }
        }
      });

      // Multiple pairs of Dwarves & Goblins clashing in front of each clumped village!
      [-18, 18].forEach((pairOff, pIdx) => {
        const clash = Math.sin(tick * 0.17 + cIdx * 2.1 + pIdx * 1.4);
        const dwX = baseClX + pairOff - 9 + clash * 3.5;
        const gbX = baseClX + pairOff + 9 - clash * 3.5;

        // Dwarf
        ctx.fillStyle = pIdx === 0 ? '#1d4ed8' : '#b45309';
        ctx.fillRect(dwX - 4, vy - 10, 8, 11);
        ctx.fillStyle = '#fed7aa';
        ctx.beginPath(); ctx.arc(dwX, vy - 14, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(dwX - 4, vy - 13, 8, 5);
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath(); ctx.arc(dwX, vy - 16, 4.5, Math.PI, 0); ctx.fill();
        ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(dwX + 3, vy - 8); ctx.lineTo(dwX + 11, vy - 15 + clash * 5); ctx.stroke();

        // Goblin
        ctx.fillStyle = '#4d7c0f';
        ctx.fillRect(gbX - 3.5, vy - 9, 7, 10);
        ctx.beginPath(); ctx.arc(gbX, vy - 13, 3.8, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(gbX - 3, vy - 14); ctx.lineTo(gbX - 8, vy - 16); ctx.lineTo(gbX - 3, vy - 12);
        ctx.moveTo(gbX + 3, vy - 14); ctx.lineTo(gbX + 8, vy - 16); ctx.lineTo(gbX + 3, vy - 12);
        ctx.fill();
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(gbX - 2, vy - 14, 1.5, 1.5); ctx.fillRect(gbX + 0.5, vy - 14, 1.5, 1.5);
        ctx.strokeStyle = '#78350f'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(gbX - 3, vy - 7); ctx.lineTo(gbX - 11, vy - 14 - clash * 5); ctx.stroke();

        if (clash > 0.65) {
          ctx.fillStyle = '#fde047';
          ctx.beginPath(); ctx.arc((dwX + gbX) * 0.5, vy - 12, 3.2, 0, Math.PI * 2); ctx.fill();
        }
      });
    });
    // Realm 3 War Mammoth Boss Fight: Nighttime burning-village glow & background arrow rain!
    const curR3En = (typeof getEnemyForWave === 'function') ? getEnemyForWave(state.activeRealm, state.encounterIdx) : null;
    const isMammothBossFight = Boolean(curR3En && curR3En.isBoss && state.enemyHp > 0);
    if (isMammothBossFight) {
      // Twinkling stars in the dark night sky
      for (let st = 0; st < 42; st++) {
        const sx = ((st * 197 + 31) % Math.max(20, W));
        const sy = 8 + ((st * 89 + 17) % Math.max(20, Math.round(groundY * 0.42)));
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(tick * 0.05 + st));
        ctx.fillStyle = `rgba(248, 250, 252, ${tw.toFixed(2)})`;
        ctx.fillRect(sx, sy, st % 4 === 0 ? 2 : 1.3, st % 4 === 0 ? 2 : 1.3);
      }

      // Warm firelight halos radiating from the burning villages & wheat fields
      [0.04, 0.26, 0.50, 0.75, 0.95].forEach((frac, fIdx) => {
        const gx = (((villageSpan * frac - tick * 0.20) % villageSpan) + villageSpan) % villageSpan - 180;
        const gy = groundY - 34;
        const flick = Math.sin(tick * 0.2 + fIdx * 1.7) * 10;
        const fireGlow = ctx.createRadialGradient(gx, gy, 6, gx, gy, 118 + flick);
        fireGlow.addColorStop(0, 'rgba(254, 240, 138, 0.48)');
        fireGlow.addColorStop(0.45, 'rgba(249, 115, 22, 0.26)');
        fireGlow.addColorStop(1, 'rgba(249, 115, 22, 0)');
        ctx.fillStyle = fireGlow;
        ctx.beginPath();
        ctx.arc(gx, gy, 118 + flick, 0, Math.PI * 2);
        ctx.fill();
      });

      // Background arrows raining down across the night sky (right-to-left, organic scattered positions)
      ctx.save();
      for (let ba = 0; ba < 26; ba++) {
        const h1 = ((ba * 2654435761) >>> 0);
        const h2 = ((ba * 2246822519) >>> 0);
        const speedMult = 0.78 + ((h1 % 100) / 100) * 0.52;
        const vx = -(2.2 + ((h2 % 100) / 100) * 1.1) * speedMult;
        const vy = (6.6 + ((h1 % 100) / 100) * 2.2) * speedMult;
        const spanW = W + 220;
        const spanH = groundY + 40;
        const startX = ((h1 % 10000) / 10000) * spanW;
        const startY = ((h2 % 10000) / 10000) * spanH;
        const ax = (((startX + tick * vx) % spanW) + spanW) % spanW - 110;
        const ay = (((startY + tick * vy) % spanH) + spanH) % spanH - 20;
        const ang = Math.atan2(vy, vx);
        ctx.save();
        ctx.translate(ax, ay);
        ctx.rotate(ang);
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.65)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-11, 0);
        ctx.lineTo(7, 0);
        ctx.stroke();
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.moveTo(10, 0);
        ctx.lineTo(5, -2.2);
        ctx.lineTo(5, 2.2);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    } else {
      drawWindStreams('rgba(224, 242, 254, 0.24)', 1.25);
    }
  } else if (r.prop === 'icy_peaks') {
    const span = W + 380;

    // 1. Far background parallax mountains
    for (let bp = 0; bp < 5; bp++) {
      const bx = (((bp * (span / 5) - tick * 0.07) % span) + span) % span - 190;
      drawDetailedMountain(bx, groundY, 130, 145, 0.45, false);
      drawDetailedMountain(bx + 78, groundY, 95, 112, 0.40, false);
    }

    // 2. Foreground multi-peak mountain chains (far fewer single peaks)
    const chains = [
      { off: 0.14, peaks: [{ dx: -52, w: 72, h: 125 }, { dx: 0, w: 92, h: 185 }, { dx: 54, w: 68, h: 118 }], cavePeakIdx: 1, hasSnowTrail: true },
      { off: 0.56, peaks: [{ dx: -64, w: 80, h: 140 }, { dx: -8, w: 105, h: 205 }, { dx: 48, w: 84, h: 155 }, { dx: 96, w: 62, h: 105 }], cavePeakIdx: -1 },
      { off: 0.92, peaks: [{ dx: -46, w: 68, h: 130 }, { dx: 6, w: 88, h: 170 }], cavePeakIdx: -1 }
    ];
    chains.forEach(ch => {
      const baseX = (((W * ch.off - tick * 0.16) % span) + span) % span - 190;
      ch.peaks.forEach((pk, pIdx) => {
        const mx = baseX + pk.dx;
        drawDetailedMountain(mx, groundY, pk.w, pk.h, 0.65, true);

        // Tiny footsteps (2 offset rows of dots) ONLY over the white snow cap, and 3x rarer!
        if (pIdx === 1 && ch.hasSnowTrail) {
          const rareSpan = span * 3;
          const rareMx = (((W * ch.off + pk.dx - tick * 0.16) % rareSpan) + rareSpan) % rareSpan - 190;
          if (Math.abs(rareMx - mx) < 12) {
            const snowLine = 0.65;
            const sy = groundY - pk.h * (1 - snowLine);
            const sw = pk.w * snowLine;

            ctx.save();
            // Clip strictly to the white snow cap polygon so dots NEVER appear on grey rock!
            ctx.beginPath();
            ctx.moveTo(mx, groundY - pk.h);
            ctx.lineTo(mx - sw, sy);
            ctx.lineTo(mx - sw * 0.45, sy + 9);
            ctx.lineTo(mx, sy - 4);
            ctx.lineTo(mx + sw * 0.45, sy + 10);
            ctx.lineTo(mx + sw, sy);
            ctx.closePath();
            ctx.clip();

            const trailPts = [
              [mx - sw * 0.42, sy - 2],
              [mx + sw * 0.24, groundY - pk.h * 0.52],
              [mx - sw * 0.18, groundY - pk.h * 0.68],
              [mx + sw * 0.08, groundY - pk.h * 0.82],
              [mx - sw * 0.03, groundY - pk.h * 0.91]
            ];
            ctx.fillStyle = '#334155';
            for (let seg = 0; seg < trailPts.length - 1; seg++) {
              const [x1, y1] = trailPts[seg];
              const [x2, y2] = trailPts[seg + 1];
              const segLen = Math.hypot(x2 - x1, y2 - y1);
              const nx = -(y2 - y1) / segLen;
              const ny = (x2 - x1) / segLen;
              const steps = Math.floor(segLen / 5.0);
              for (let st = 1; st < steps; st++) {
                const f = st / steps;
                const side = (st % 2 === 0) ? 1.6 : -1.6;
                const fx = x1 + (x2 - x1) * f + nx * side;
                const fy = y1 + (y2 - y1) * f + ny * side;
                ctx.beginPath();
                ctx.arc(fx, fy, 1.15, 0, Math.PI * 2);
                ctx.fill();
              }
            }
            ctx.restore();
          }
        }

        // Rare distant campfire & rising smoke plume on the snowy slope (exactly as rare as the ice-caves: 1 per chain set!)
        if (pIdx === 2 && ch.cavePeakIdx === 1) {
          const fireX = mx - 4;
          const fireY = groundY - pk.h * 0.34;
          const flick = Math.sin(tick * 0.25) * 2.2;
          // Warm firelight halo on the snow
          const fGlow = ctx.createRadialGradient(fireX, fireY - 3, 1, fireX, fireY - 3, 18);
          fGlow.addColorStop(0, 'rgba(251, 146, 60, 0.55)');
          fGlow.addColorStop(1, 'rgba(251, 146, 60, 0)');
          ctx.fillStyle = fGlow;
          ctx.beginPath(); ctx.arc(fireX, fireY - 3, 18, 0, Math.PI * 2); ctx.fill();

          ctx.fillStyle = '#f97316';
          ctx.beginPath();
          ctx.moveTo(fireX - 4.5, fireY);
          ctx.lineTo(fireX, fireY - 9 - flick);
          ctx.lineTo(fireX + 4.5, fireY);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#fde047';
          ctx.beginPath();
          ctx.moveTo(fireX - 2.2, fireY);
          ctx.lineTo(fireX, fireY - 5.5 + flick * 0.5);
          ctx.lineTo(fireX + 2.2, fireY);
          ctx.closePath(); ctx.fill();

          // Wispy smoke column rising high above the snowy peak
          for (let sm = 0; sm < 5; sm++) {
            const age = (tick * 0.38 + sm * 13) % 64;
            ctx.fillStyle = `rgba(226, 232, 240, ${(0.55 * (1 - age / 64)).toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(fireX + Math.sin(tick * 0.03 + sm) * 5 + age * 0.16, fireY - 9 - age, 2.8 + age * 0.09, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Rare, small cave in the snowy upper slope with icicles clipped cleanly to the arch roof
        if (pIdx === ch.cavePeakIdx) {
          const rad = 6.5;
          const caveX = mx - 4;
          const caveY = groundY - pk.h * 0.44;
          ctx.save();
          ctx.beginPath();
          ctx.arc(caveX, caveY, rad, Math.PI, 0);
          ctx.closePath();
          ctx.fillStyle = '#0f172a';
          ctx.fill();
          ctx.clip();

          // Small icicles inside/along upper cliff roof, clipped to the semicircle roof
          ctx.fillStyle = '#bae6fd';
          for (let ic = -4.5; ic <= 4.5; ic += 3) {
            const roofYAtX = caveY - Math.sqrt(Math.max(0, rad * rad - ic * ic));
            ctx.beginPath();
            ctx.moveTo(caveX + ic - 1.1, roofYAtX);
            ctx.lineTo(caveX + ic, roofYAtX + 4.2);
            ctx.lineTo(caveX + ic + 1.1, roofYAtX);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        }
      });
    });



    // 4. Clear diagonal snow trajectory + occasional swirling motion
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.lineWidth = 1.6;
    for (let s = 0; s < 42; s++) {
      const seedX = (s * 97 + ((s * 31) % 29)) % (W + 120);
      const seedY = (s * 53 + ((s * 19) % 23)) % (groundY + 20);
      const swirl = (s % 7 === 0) ? Math.sin(tick * 0.09 + s) * 14 : Math.sin(tick * 0.03 + s) * 2.5;
      const sx = (((seedX + tick * 2.4 + swirl) % (W + 120)) + (W + 120)) % (W + 120) - 60;
      const sy = (((seedY + tick * 1.45) % (groundY + 20)) + (groundY + 20)) % (groundY + 20) - 10;

      // Clear diagonal streak
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx - 7, sy - 4.2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sx, sy, 1.5 + (s % 2) * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
    drawWindStreams('rgba(186, 230, 253, 0.25)', 1.55);
  } else if (r.prop === 'vale') {
    const dawnGlow = ctx.createRadialGradient(W * 0.5, groundY - 85, 12, W * 0.5, groundY - 85, 210);
    dawnGlow.addColorStop(0, 'rgba(253, 224, 71, 0.45)');
    dawnGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = dawnGlow;
    ctx.fillRect(0, 0, W, H);

    drawDriftingClouds('rgba(254, 243, 199, 0.24)', 0.24);

    // 1. Back continuous multi-peak mountain range (100% across width)
    const backSpan = W + 360;
    for (let m = -1; m <= 6; m++) {
      const mx = (((m * 135 - tick * 0.08) % backSpan) + backSpan) % backSpan - 180;
      const mh = 135 + Math.abs(Math.sin(m * 1.7)) * 68;
      drawDetailedMountain(mx, groundY, 95 + (m % 3) * 20, mh, 0.16, false);
    }

    // 2. Castle positioned between the back mountain layer and the closer mountain ridge
    drawEyrieCastle(W * 0.50, groundY - 12);

    // 3. Closer continuous multi-peak ridge behind the castle's lower base
    ctx.fillStyle = '#3f3f46';
    ctx.beginPath();
    ctx.moveTo(0, groundY + 2);
    for (let rx = 0; rx <= W + 32; rx += 32) {
      const wx = rx + tick * 0.14;
      const ridgeH = 44 + Math.abs(Math.sin(wx * 0.014)) * 28 + Math.cos(wx * 0.031) * 10;
      ctx.lineTo(rx, groundY - ridgeH);
    }
    ctx.lineTo(W, groundY + 2);
    ctx.closePath();
    ctx.fill();
    drawWindStreams('rgba(254, 240, 138, 0.24)', 1.2);
  } else if (r.prop === 'dockside') {
    drawDriftingClouds('rgba(255, 255, 255, 0.28)', 0.22);
    drawDocksideScene(groundY);
    drawWindStreams('rgba(224, 242, 254, 0.22)', 1.1);
  } else if (r.prop === 'lava') {
    // 1. Deep volcanic twilight-night upper sky with twinkling stars & shooting stars
    const nightGrad = ctx.createLinearGradient(0, 0, 0, groundY);
    nightGrad.addColorStop(0, '#05030a');
    nightGrad.addColorStop(0.55, '#1f0708');
    nightGrad.addColorStop(1, '#7c2d12');
    ctx.fillStyle = nightGrad;
    ctx.fillRect(0, 0, W, groundY);

    for (let st = 0; st < 48; st++) {
      const h1 = (((st + 11) * 2654435761) ^ ((st + 3) * 374761393)) >>> 0;
      const h2 = (((st + 29) * 2246822519) ^ ((st + 7) * 668265263)) >>> 0;
      const sx = ((h1 % 10000) / 10000) * Math.max(20, W);
      const sy = 8 + ((h2 % 10000) / 10000) * Math.max(30, Math.round(groundY * 0.55));
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(tick * 0.05 + (h1 % 628) * 0.01));
      ctx.fillStyle = `rgba(254, 249, 195, ${tw.toFixed(2)})`;
      ctx.fillRect(sx, sy, st % 4 === 0 ? 2 : 1.3, st % 4 === 0 ? 2 : 1.3);
    }

    // Shooting stars across the starry upper sky
    for (let ss = 0; ss < 2; ss++) {
      const cycle = (tick * 1.9 + ss * 230) % 420;
      if (cycle < 75) {
        const prog = cycle / 75;
        const sx = W * (0.18 + ss * 0.45) + prog * 170;
        const sy = 18 + ss * 22 + prog * 68;
        const grad = ctx.createLinearGradient(sx, sy, sx - 36, sy - 14);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        grad.addColorStop(1, 'rgba(253, 224, 71, 0)');
        ctx.strokeStyle = grad; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - 36, sy - 14); ctx.stroke();
      }
    }

    // 2. Blazing Meteors streaking down through the sky!
    for (let mt = 0; mt < 3; mt++) {
      const mCycle = (tick * 1.35 + mt * 155) % 360;
      if (mCycle < 140) {
        const p = mCycle / 140;
        const mx = W * (0.15 + mt * 0.32) + p * 145;
        const my = -10 + p * (groundY * 0.72);
        const tailGrad = ctx.createLinearGradient(mx, my, mx - 48, my - 42);
        tailGrad.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
        tailGrad.addColorStop(0.45, 'rgba(249, 115, 22, 0.65)');
        tailGrad.addColorStop(1, 'rgba(220, 38, 38, 0)');
        ctx.strokeStyle = tailGrad; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx - 48, my - 42); ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(mx, my, 4.2, 0, Math.PI * 2); ctx.fill();
      }
    }

    // 3. Multiple Erupting Volcanoes with glowing magma craters & lava streams
    const volcanoes = [
      { vx: W * 0.20, w: 125, h: 142, speed: 0.08 },
      { vx: W * 0.54, w: 155, h: 175, speed: 0.11 },
      { vx: W * 0.84, w: 118, h: 132, speed: 0.09 }
    ];
    const vSpan = W + 260;
    volcanoes.forEach((vl, idx) => {
      const cx = (((vl.vx - tick * vl.speed) % vSpan) + vSpan) % vSpan - 130;
      const topY = groundY - vl.h;

      // Smoke plume above crater
      for (let sm = 0; sm < 3; sm++) {
        const age = (tick * 0.4 + idx * 19 + sm * 20) % 60;
        ctx.fillStyle = `rgba(41, 37, 36, ${(0.55 * (1 - age / 60)).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(cx + Math.sin(tick * 0.03 + sm) * 10, topY - 8 - age, 10 + age * 0.25, 0, Math.PI * 2);
        ctx.fill();
      }

      // Volcano cone
      ctx.fillStyle = idx === 1 ? '#1c1917' : '#0c0a09';
      ctx.beginPath();
      ctx.moveTo(cx - vl.w, groundY);
      ctx.lineTo(cx - 22, topY);
      ctx.lineTo(cx + 22, topY);
      ctx.lineTo(cx + vl.w, groundY);
      ctx.closePath(); ctx.fill();

      // Glowing magma rim & flowing lava veins down the volcano slope
      ctx.fillStyle = '#f97316';
      ctx.beginPath(); ctx.ellipse(cx, topY, 22, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.ellipse(cx, topY, 14, 3, 0, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - 6, topY + 2);
      ctx.quadraticCurveTo(cx - 24, topY + vl.h * 0.45, cx - 42, groundY);
      ctx.moveTo(cx + 8, topY + 2);
      ctx.quadraticCurveTo(cx + 28, topY + vl.h * 0.5, cx + 48, groundY);
      ctx.stroke();
    });

    // 4. Jagged obsidian ridges in midground
    ctx.fillStyle = '#18181b';
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    for (let rx = 0; rx <= W + 40; rx += 40) {
      const wx = rx + tick * 0.18;
      ctx.lineTo(rx, groundY - 26 - Math.abs(Math.sin(wx * 0.02)) * 22);
    }
    ctx.lineTo(W, groundY); ctx.closePath(); ctx.fill();

    // 5. Bubbling molten lava river along base
    const lavaGrad = ctx.createLinearGradient(0, groundY - 6, 0, groundY + 14);
    lavaGrad.addColorStop(0, '#facc15');
    lavaGrad.addColorStop(0.5, '#f97316');
    lavaGrad.addColorStop(1, '#b91c1c');
    ctx.fillStyle = lavaGrad;
    ctx.fillRect(0, groundY - 4, W, 14);

    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 2;
    for (let lv = 0; lv < 8; lv++) {
      const lx = ((lv * 110 + tick * 1.4) % (W + 80)) - 40;
      ctx.beginPath();
      ctx.moveTo(lx, groundY + 2);
      ctx.quadraticCurveTo(lx + 20, groundY - 2, lx + 40, groundY + 2);
      ctx.stroke();
    }

    // 6. Rising glowing embers
    for (let em = 0; em < 34; em++) {
      const seedX = ((em * 197 + ((em * 89) % 73)) % Math.max(20, W - 10)) + 5;
      const driftX = Math.sin(tick * 0.03 + em * 2.7) * 28 + Math.cos(tick * 0.017 + em) * 14;
      const ex = (((seedX + driftX) % W) + W) % W;
      const riseSpeed = 0.65 + (em % 5) * 0.22;
      const ey = groundY - 6 - (((tick * riseSpeed + em * 131) % Math.max(30, groundY - 14)));
      ctx.fillStyle = em % 3 === 0 ? '#fef08a' : (em % 2 === 0 ? '#fb923c' : '#ef4444');
      ctx.beginPath();
      ctx.arc(ex, ey, 1.5 + (em % 3) * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
    drawWindStreams('rgba(253, 186, 116, 0.2)', 1.15);
  } else if (r.prop === 'cavern') {
    // Pitch-black terrifying cavern:
    // 1) Very back rock wall with MORE COMMON wall torches (strictly between cave entrances!)
    // 2) Varied cave entrance holes
    // 3) Environmental storytelling (slumped skeletons & discarded unlit torches)
    // 4) Lots of hanging bats (barely visible without torchlight) that occasionally fly off in groups
    // 5) Stalactites & stalagmites with gemstones embedded ON them
    const gemColors = ['#38bdf8', '#f472b6', '#34d399', '#fde047', '#c084fc'];
    const span = Math.max(960, W + 320);

    // Solid pitch-black deep cavern rock wall
    ctx.fillStyle = '#030609';
    ctx.fillRect(0, 0, W, groundY);

    // Subtle textured back rock wall striations
    ctx.fillStyle = '#060c10';
    for (let rw = 0; rw < 14; rw++) {
      const rx = (((rw * (span / 14) - tick * 0.08) % span) + span) % span - 160;
      ctx.beginPath();
      ctx.moveTo(rx - 36, 0);
      ctx.lineTo(rx + 12, groundY * 0.45);
      ctx.lineTo(rx - 22, groundY);
      ctx.lineTo(rx - 52, groundY);
      ctx.closePath();
      ctx.fill();
    }

    // VERY BACK LAYER: Wall torches mounted strictly on solid rock wall pillars (NEVER on cave entrances!), 3x rarer!
    // Cave entrances sit at fractions [0.14, 0.34, 0.56, 0.76, 0.92]; wall torches sit cleanly between them over a 3x wider span!
    const torchFracs = [0.04, 0.24, 0.45, 0.66, 0.84];
    const torchSpan = span * 3;
    state._cavernTorches = [];
    torchFracs.forEach((tf, tIdx) => {
      const tx = (((torchSpan * tf - tick * 0.12) % torchSpan) + torchSpan) % torchSpan - 160;
      const ty = groundY - 56 - (tIdx % 2) * 10;
      const flick = Math.sin(tick * 0.28 + tIdx * 1.9) * 3;
      state._cavernTorches.push({ x: tx, y: ty - 8, flick });

      // Iron wall bracket + wooden torch shaft
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(tx - 4, ty + 2, 8, 3);
      ctx.fillStyle = '#451a03';
      ctx.fillRect(tx - 2, ty - 5, 4, 17);

      // Flickering flame
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(tx - 5.5, ty - 5);
      ctx.quadraticCurveTo(tx, ty - 20 - flick, tx + 5.5, ty - 5);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(tx - 2.6, ty - 5);
      ctx.quadraticCurveTo(tx, ty - 13 + flick * 0.5, tx + 2.6, ty - 5);
      ctx.closePath(); ctx.fill();
    });

    // Layer 0: Deep distant dark cavern pillars (slowest parallax)
    for (let d = 0; d < 7; d++) {
      const dx = (((d * (span / 7) - tick * 0.05) % span) + span) % span - 160;
      const dTop = 64 + (d % 3) * 24;
      const dBot = 48 + ((d + 2) % 3) * 20;
      ctx.fillStyle = '#050b0e';
      ctx.beginPath(); ctx.moveTo(dx - 28, 0); ctx.lineTo(dx, dTop); ctx.lineTo(dx + 28, 0); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(dx - 30, groundY); ctx.lineTo(dx, groundY - dBot); ctx.lineTo(dx + 30, groundY); ctx.closePath(); ctx.fill();
    }

    // 2. Varied Cave Entrance Holes (placed strictly at [0.14, 0.34, 0.56, 0.76, 0.92], never overlapping wall torches!)
    const caveEntrances = [
      { frac: 0.14, kind: 'tall_jagged', w: 34, h: 96, eyes: true,  eyeCol: '#ef4444' },
      { frac: 0.34, kind: 'wide_low',    w: 58, h: 54, eyes: false, eyeCol: '#fde047' },
      { frac: 0.56, kind: 'crooked_arch',w: 44, h: 84, eyes: true,  eyeCol: '#fde047' },
      { frac: 0.76, kind: 'split_crack', w: 26, h: 108,eyes: false, eyeCol: '#ef4444' },
      { frac: 0.92, kind: 'boulder_mouth',w: 52, h: 68, eyes: true,  eyeCol: '#38bdf8' }
    ];
    caveEntrances.forEach((ce, idx) => {
      const cx = (((span * ce.frac - tick * 0.12) % span) + span) % span - 160;
      ctx.fillStyle = '#000000';
      ctx.strokeStyle = '#0a1418';
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (ce.kind === 'tall_jagged') {
        ctx.moveTo(cx - ce.w, groundY);
        ctx.lineTo(cx - ce.w * 0.85, groundY - ce.h * 0.55);
        ctx.lineTo(cx - ce.w * 0.25, groundY - ce.h * 0.92);
        ctx.lineTo(cx + ce.w * 0.10, groundY - ce.h);
        ctx.lineTo(cx + ce.w * 0.75, groundY - ce.h * 0.62);
        ctx.lineTo(cx + ce.w, groundY);
      } else if (ce.kind === 'wide_low') {
        ctx.moveTo(cx - ce.w, groundY);
        ctx.quadraticCurveTo(cx - ce.w * 0.7, groundY - ce.h, cx, groundY - ce.h * 0.92);
        ctx.quadraticCurveTo(cx + ce.w * 0.75, groundY - ce.h * 1.05, cx + ce.w, groundY);
      } else if (ce.kind === 'crooked_arch') {
        ctx.moveTo(cx - ce.w, groundY);
        ctx.lineTo(cx - ce.w * 0.9, groundY - ce.h * 0.52);
        ctx.quadraticCurveTo(cx - ce.w * 0.2, groundY - ce.h * 1.08, cx + ce.w * 0.65, groundY - ce.h * 0.78);
        ctx.lineTo(cx + ce.w, groundY);
      } else if (ce.kind === 'split_crack') {
        ctx.moveTo(cx - ce.w, groundY);
        ctx.lineTo(cx - ce.w * 0.5, groundY - ce.h * 0.48);
        ctx.lineTo(cx - ce.w * 0.8, groundY - ce.h * 0.78);
        ctx.lineTo(cx, groundY - ce.h);
        ctx.lineTo(cx + ce.w * 0.65, groundY - ce.h * 0.65);
        ctx.lineTo(cx + ce.w, groundY);
      } else {
        ctx.arc(cx, groundY - ce.h * 0.45, ce.w * 0.85, Math.PI, 0);
        ctx.lineTo(cx + ce.w, groundY);
        ctx.lineTo(cx - ce.w, groundY);
      }
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      if (ce.eyes) {
        const blink = Math.sin(tick * 0.016 + idx * 2.3);
        if (blink > 0.25) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, (blink - 0.25) * 3.0);
          ctx.fillStyle = ce.eyeCol;
          const ey = groundY - ce.h * 0.42;
          ctx.beginPath();
          ctx.ellipse(cx - 7, ey, 2.8, 1.8, 0, 0, Math.PI * 2);
          ctx.ellipse(cx + 7, ey, 2.8, 1.8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    });

    // 3. Environmental Storytelling: Fallen Adventurer Skeletons & Discarded Unlit Torches along the cavern floor!
    const relicSpots = [0.19, 0.48, 0.79];
    relicSpots.forEach((rf, rIdx) => {
      const rx = (((span * rf - tick * 0.14) % span) + span) % span - 160;
      const ry = groundY - 2;

      // Slumped skeleton skull, ribcage & scattered bones
      ctx.fillStyle = '#cbd5e1';
      ctx.strokeStyle = '#090d16';
      ctx.lineWidth = 1.2;
      // Skull tilted on ground
      ctx.beginPath(); ctx.arc(rx - 8, ry - 5, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#090d16';
      ctx.fillRect(rx - 10, ry - 6, 1.8, 1.8);
      ctx.fillRect(rx - 6.5, ry - 6, 1.8, 1.8);
      // Ribcage & limb bones
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(rx - 2, ry - 3); ctx.lineTo(rx + 12, ry - 2);
      ctx.moveTo(rx + 1, ry - 6); ctx.lineTo(rx + 3, ry - 1);
      ctx.moveTo(rx + 5, ry - 6); ctx.lineTo(rx + 7, ry - 1);
      ctx.moveTo(rx + 10, ry - 2); ctx.lineTo(rx + 20, ry - 5);
      ctx.stroke();

      // Discarded burnt-out wooden torch lying beside the skeleton!
      ctx.save();
      ctx.translate(rx + 16 + (rIdx % 2) * 8, ry - 2);
      ctx.rotate(0.22);
      ctx.fillStyle = '#451a03';
      ctx.fillRect(-9, -1.5, 16, 3);
      ctx.fillStyle = '#1c1917'; // Charred unlit torch head
      ctx.beginPath(); ctx.roundRect(6, -2.5, 5, 5, 1.5); ctx.fill();
      ctx.restore();
    });

    // 4. Detailed dark stalactites & stalagmites with gemstones embedded ON them!
    for (let i = 0; i < 8; i++) {
      const sx = (((i * (span / 8) - tick * 0.16) % span) + span) % span - 160;
      const topH = 56 + (i % 3) * 22;
      const botH = 46 + ((i + 1) % 3) * 18;

      ctx.fillStyle = '#0c1f21';
      ctx.beginPath();
      ctx.moveTo(sx - 20, 0); ctx.lineTo(sx, topH); ctx.lineTo(sx, 0);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#050e10';
      ctx.beginPath();
      ctx.moveTo(sx, 0); ctx.lineTo(sx, topH); ctx.lineTo(sx + 20, 0);
      ctx.closePath(); ctx.fill();

      ctx.fillStyle = '#0e2426';
      ctx.beginPath();
      ctx.moveTo(sx - 20, groundY); ctx.lineTo(sx, groundY - botH); ctx.lineTo(sx, groundY);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#050e10';
      ctx.beginPath();
      ctx.moveTo(sx, groundY); ctx.lineTo(sx, groundY - botH); ctx.lineTo(sx + 20, groundY);
      ctx.closePath(); ctx.fill();

      // Gemstone embedded directly ON stalactite
      const frac1 = 0.35 + ((i * 7) % 3) * 0.12;
      const maxHalfW1 = 15 * (1 - frac1);
      const g1x = sx + (((i % 2 === 0) ? -1 : 1) * maxHalfW1 * 0.45);
      const g1y = topH * frac1;
      ctx.save();
      ctx.globalAlpha = 0.72;
      ctx.fillStyle = gemColors[i % gemColors.length];
      ctx.beginPath();
      ctx.moveTo(g1x, g1y - 3.4); ctx.lineTo(g1x + 3.0, g1y);
      ctx.lineTo(g1x, g1y + 3.4); ctx.lineTo(g1x - 3.0, g1y);
      ctx.closePath(); ctx.fill();
      ctx.restore();

      // Gemstone embedded directly ON stalagmite
      if (i % 2 === 0) {
        const frac2 = 0.38;
        const maxHalfW2 = 15 * (1 - frac2);
        const g2x = sx + (i % 4 === 0 ? -maxHalfW2 * 0.45 : maxHalfW2 * 0.45);
        const g2y = groundY - botH * frac2;
        ctx.save();
        ctx.globalAlpha = 0.65;
        ctx.fillStyle = gemColors[(i + 2) % gemColors.length];
        ctx.beginPath();
        ctx.moveTo(g2x, g2y - 3.5); ctx.lineTo(g2x + 3.0, g2y);
        ctx.lineTo(g2x, g2y + 3.5); ctx.lineTo(g2x - 3.0, g2y);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      }

      // Water drips falling from hanging stalactite tips
      const dropCycle = (tick * 0.75 + i * 47) % (groundY - topH);
      const dropY = topH + dropCycle;
      ctx.fillStyle = 'rgba(125, 211, 252, 0.55)';
      ctx.beginPath();
      ctx.arc(sx, dropY, 1.8, 0, Math.PI * 2);
      ctx.moveTo(sx - 1.8, dropY);
      ctx.lineTo(sx, dropY - 4.8);
      ctx.lineTo(sx + 1.8, dropY);
      ctx.fill();
    }

    // 5. Lots of Hanging Bats on the ceiling & stalactites (barely visible without torchlight!) that occasionally fly off in groups!
    const batGroupCycle = tick % 380;
    const groupFlying = batGroupCycle > 220;
    const flyProg = groupFlying ? (batGroupCycle - 220) / 160 : 0;

    for (let bt = 0; bt < 22; bt++) {
      const isFlyerGroup = bt < 8;
      const baseBx = (((bt * (span / 22) + 18 - tick * 0.14) % span) + span) % span - 160;
      const baseBy = 12 + ((bt * 19) % 28);

      if (isFlyerGroup && groupFlying) {
        // Swooping flock flying off together across the upper cavern!
        const fx = baseBx - flyProg * (W * 0.85) + Math.sin(tick * 0.15 + bt) * 14;
        const fy = baseBy + Math.sin(flyProg * Math.PI) * 34 + Math.cos(tick * 0.22 + bt * 1.4) * 8;
        const flap = Math.sin(tick * 0.45 + bt * 1.3) * 5;
        ctx.fillStyle = '#111827';
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.lineTo(fx - 7, fy - 4 + flap);
        ctx.lineTo(fx - 3, fy + 2);
        ctx.lineTo(fx + 3, fy + 2);
        ctx.lineTo(fx + 7, fy - 4 + flap);
        ctx.closePath();
        ctx.fill();
        // Tiny glinting bat eyes
        ctx.fillStyle = 'rgba(248, 113, 113, 0.65)';
        ctx.fillRect(fx - 2, fy - 1, 1.2, 1.2);
        ctx.fillRect(fx + 1, fy - 1, 1.2, 1.2);
      } else {
        // Hanging upside-down from ceiling/stalactites with folded wings (revealed when passing torchlight hits them!)
        const sway = Math.sin(tick * 0.05 + bt * 1.7) * 1.5;
        ctx.save();
        ctx.translate(baseBx + sway, baseBy);
        // Little clawed feet gripping ceiling
        ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(-2, -4); ctx.lineTo(-1, 0); ctx.moveTo(2, -4); ctx.lineTo(1, 0); ctx.stroke();
        // Folded dark bat body & pointed ears
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.ellipse(0, 5, 3.6, 6.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-2.5, 9); ctx.lineTo(-3.5, 13); ctx.lineTo(-0.5, 10);
        ctx.moveTo(2.5, 9);  ctx.lineTo(3.5, 13);  ctx.lineTo(0.5, 10);
        ctx.fill();
        // Subtle glinting eyes
        ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
        ctx.fillRect(-1.8, 8, 1.1, 1.1);
        ctx.fillRect(0.8, 8, 1.1, 1.1);
        ctx.restore();
      }
    }
  } else if (r.prop === 'fae') {
    // Darker woodland base so light from the canopy stands out
    ctx.fillStyle = 'rgba(7, 3, 16, 0.82)';
    ctx.fillRect(0, 0, W, groundY + 2);

    const span = W + 280;

    // 1. Backdrop river & cascading waterfall
    const rivX = (((W * 0.48 - tick * 0.10) % span) + span) % span - 140;
    ctx.fillStyle = '#0e7490';
    ctx.beginPath();
    ctx.moveTo(rivX - 26, groundY - 56);
    ctx.lineTo(rivX + 26, groundY - 56);
    ctx.lineTo(rivX + 46, groundY + 2);
    ctx.lineTo(rivX - 42, groundY + 2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.75)';
    ctx.lineWidth = 2;
    for (let wf = -14; wf <= 14; wf += 7) {
      const flowY = ((tick * 2.2 + Math.abs(wf) * 9) % 52);
      ctx.beginPath();
      ctx.moveTo(rivX + wf, groundY - 54 + flowY);
      ctx.lineTo(rivX + wf * 1.2, groundY - 40 + flowY);
      ctx.stroke();
    }

    // 2. Rising twisting vines & woody foliage across the backdrop
    for (let tv = 0; tv < 12; tv++) {
      const tvX = (((tv * (span / 12) - tick * 0.13) % span) + span) % span - 140;
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      for (let yStep = 0; yStep <= groundY; yStep += 14) {
        const drawY = groundY - yStep;
        const twistX = tvX + Math.sin(yStep * 0.065 + tick * 0.03 + tv) * 12;
        if (yStep === 0) ctx.moveTo(twistX, drawY);
        else ctx.lineTo(twistX, drawY);
      }
      ctx.stroke();

      // Woody foliage sprigs along the rising vine
      ctx.fillStyle = '#5c260a';
      for (let br = 24; br < groundY - 12; br += 36) {
        const dir = (tv + br) % 2 === 0 ? 1 : -1;
        const anchorX = tvX + Math.sin(br * 0.065 + tick * 0.03 + tv) * 12;
        const anchorY = groundY - br;
        ctx.beginPath();
        ctx.moveTo(anchorX, anchorY);
        ctx.lineTo(anchorX + dir * 14, anchorY - 8);
        ctx.lineTo(anchorX + dir * 8, anchorY - 1);
        ctx.closePath();
        ctx.fill();
      }
    }

    // 3. Semicircle canopy shapes scattered throughout all height levels covering most of the background
    const semiCols = ['#3b0764', '#581c87', '#701a75', '#312e81', '#4c1d95'];
    for (let sc = 0; sc < 28; sc++) {
      const layerSpeed = 0.09 + (sc % 3) * 0.05;
      const sx = (((sc * (span / 28) + ((sc * 29) % 23) - tick * layerSpeed) % span) + span) % span - 140;
      const sy = 14 + ((sc * 37 + ((sc * 13) % 19)) % Math.max(40, groundY - 22));
      const radX = 34 + (sc % 4) * 16;
      const radY = 16 + (sc % 3) * 7;
      ctx.fillStyle = semiCols[sc % semiCols.length];
      ctx.beginPath();
      ctx.ellipse(sx, sy, radX, radY, (sc % 5 - 2) * 0.06, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Ever-changing canopy gaps & light rays (primary light source)
    for (let lr = 0; lr < 5; lr++) {
      const shiftGap = Math.sin(tick * 0.015 + lr * 2.1) * 34;
      const rx = (((lr * (span / 5) + 60 + shiftGap - tick * 0.12) % span) + span) % span - 130;
      const rayGrad = ctx.createLinearGradient(rx, 0, rx + 26, groundY);
      const rayAlpha = 0.22 + 0.12 * Math.sin(tick * 0.03 + lr * 1.7);
      rayGrad.addColorStop(0, `rgba(253, 244, 215, ${rayAlpha.toFixed(3)})`);
      rayGrad.addColorStop(0.65, `rgba(192, 132, 252, ${(rayAlpha * 0.45).toFixed(3)})`);
      rayGrad.addColorStop(1, 'rgba(192, 132, 252, 0)');
      ctx.fillStyle = rayGrad;
      ctx.beginPath();
      ctx.moveTo(rx - 14, 0);
      ctx.lineTo(rx + 18, 0);
      ctx.lineTo(rx + 56, groundY);
      ctx.lineTo(rx - 6, groundY);
      ctx.closePath();
      ctx.fill();
    }

    // 2b. Dense background leaves & shelf mushrooms on boughs/trunks
    const leafCols = ['#a855f7', '#ec4899', '#14b8a6', '#84cc16', '#f472b6'];
    for (let lf = 0; lf < 64; lf++) {
      const lx = (((lf * 36 - tick * 0.16) % span) + span) % span - 130;
      const ly = 16 + ((lf * 23) % Math.max(40, groundY - 24));
      ctx.fillStyle = leafCols[lf % leafCols.length];
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(Math.sin(tick * 0.04 + lf) * 0.35 + (lf % 5) * 0.25);
      ctx.beginPath();
      ctx.ellipse(0, 0, 6.5, 2.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Shelf mushrooms jutting from boughs/trunks
    for (let sh = 0; sh < 18; sh++) {
      const shX = (((sh * 78 - tick * 0.14) % span) + span) % span - 130;
      const shY = 34 + ((sh * 37) % Math.max(45, groundY - 42));
      const side = sh % 2 === 0 ? 1 : -1;
      ctx.fillStyle = sh % 3 === 0 ? '#f472b6' : '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(shX, shY);
      ctx.quadraticCurveTo(shX + side * 12, shY - 4, shX + side * 15, shY + 3);
      ctx.lineTo(shX, shY + 4);
      ctx.closePath();
      ctx.fill();
    }

    // 4. Far more mushrooms: standard, upturned/curving cups, and tree-tall mushrooms
    const mushCaps = ['#e879f9', '#f43f5e', '#38bdf8', '#facc15', '#c084fc', '#34d399'];
    for (let m = 0; m < 36; m++) {
      const mx = (((m * (span / 36) - tick * 0.20) % span) + span) % span - 130;
      const isTreeTall = m % 7 === 0;
      const isCurvedUp = !isTreeTall && m % 3 === 1;
      const stemH = isTreeTall ? 128 + (m % 3) * 22 : (11 + (m % 5) * 7);
      const capRx = isTreeTall ? 32 : (8 + (m % 3) * 3);
      const capRy = isTreeTall ? 13 : (4.5 + (m % 2) * 1.5);
      const capCol = mushCaps[m % mushCaps.length];
      const topY = groundY + 2 - stemH;

      // Stem (slightly curved for upturned mushrooms)
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = isTreeTall ? 7 : 3;
      ctx.beginPath();
      ctx.moveTo(mx, groundY + 2);
      ctx.quadraticCurveTo(mx + (isCurvedUp ? 6 : -3), groundY - stemH * 0.5, mx + (isCurvedUp ? 4 : 0), topY);
      ctx.stroke();

      ctx.fillStyle = capCol;
      ctx.beginPath();
      if (isCurvedUp) {
        // Upturned / bowl-like mushroom curving upward at the edges
        ctx.moveTo(mx - capRx, topY - capRy * 0.8);
        ctx.quadraticCurveTo(mx, topY + capRy * 0.9, mx + capRx, topY - capRy * 0.8);
        ctx.quadraticCurveTo(mx, topY - capRy * 0.1, mx - capRx, topY - capRy * 0.8);
      } else {
        ctx.ellipse(mx, topY, capRx, capRy, 0, Math.PI, 0);
      }
      ctx.closePath();
      ctx.fill();

      if (!isCurvedUp) {
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.beginPath();
        ctx.arc(mx - capRx * 0.35, topY - capRy * 0.45, isTreeTall ? 2.6 : 1.1, 0, Math.PI * 2);
        ctx.arc(mx + capRx * 0.25, topY - capRy * 0.55, isTreeTall ? 2.2 : 1.0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Mostly-still poison dart frogs along the ground (tiny occasional twitch)
    const dartCols = ['#38bdf8', '#f97316', '#facc15', '#a855f7'];
    for (let df = 0; df < 7; df++) {
      const dfX = (((df * 145 + 35 - tick * 0.20) % span) + span) % span - 130;
      const twitch = (tick % 360 < 16 && df % 2 === 0) ? Math.sin(tick * 0.8) * 1.5 : 0;
      const dfY = groundY + 1 + twitch;
      ctx.fillStyle = dartCols[df % dartCols.length];
      ctx.beginPath();
      ctx.ellipse(dfX, dfY - 2, 5.5, 3.5, 0, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#090d16';
      ctx.beginPath(); ctx.arc(dfX + 1.5, dfY - 3.5, 1.1, 0, Math.PI * 2); ctx.fill();
    }

    // Floating glowing spores
    for (let sp = 0; sp < 28; sp++) {
      const sx = (((sp * 47 - tick * 0.18 + Math.sin(tick * 0.04 + sp) * 16) % (W + 80)) + (W + 80)) % (W + 80) - 40;
      const sy = 22 + ((sp * 29 + tick * 0.22) % Math.max(36, groundY - 28));
      const litByRay = 0.35 + 0.65 * Math.abs(Math.sin(tick * 0.05 + sp * 1.3));
      ctx.save();
      ctx.globalAlpha = litByRay;
      ctx.fillStyle = sp % 2 === 0 ? '#fde047' : '#f0abfc';
      ctx.beginPath(); ctx.arc(sx, sy, 1.8 + (sp % 2), 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Parallax scrolling pixies
    for (let pxIdx = 0; pxIdx < 10; pxIdx++) {
      const pSpeed = 0.16 + (pxIdx % 3) * 0.07;
      const pxX = (((pxIdx * 105 - tick * pSpeed + Math.sin(tick * 0.04 + pxIdx) * 12) % (W + 100)) + (W + 100)) % (W + 100) - 50;
      const pxY = 52 + ((pxIdx * 37) % Math.max(40, groundY - 58)) + Math.cos(tick * 0.07 + pxIdx) * 9;
      const wing = Math.sin(tick * 0.35 + pxIdx) * 4;
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.ellipse(pxX - 3, pxY - 1, 3.2, 1.6 + Math.abs(wing) * 0.2, -0.4, 0, Math.PI * 2);
      ctx.ellipse(pxX + 3, pxY - 1, 3.2, 1.6 + Math.abs(wing) * 0.2, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.arc(pxX, pxY, 2.0, 0, Math.PI * 2); ctx.fill();
    }
  } else if (r.prop === 'jungle') {
    ctx.fillStyle = 'rgba(4, 24, 14, 0.62)';
    ctx.fillRect(0, 0, W, groundY + 2);

    const jSpan = W + 260;

    // Backdrop green-tinted river & waterfall
    const jRivX = (((W * 0.52 - tick * 0.10) % jSpan) + jSpan) % jSpan - 130;
    ctx.fillStyle = '#0d9488';
    ctx.beginPath();
    ctx.moveTo(jRivX - 24, groundY - 54);
    ctx.lineTo(jRivX + 24, groundY - 54);
    ctx.lineTo(jRivX + 42, groundY + 2);
    ctx.lineTo(jRivX - 38, groundY + 2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(167, 243, 208, 0.72)';
    ctx.lineWidth = 2;
    for (let wf = -12; wf <= 12; wf += 6) {
      const flowY = ((tick * 2.1 + Math.abs(wf) * 8) % 50);
      ctx.beginPath();
      ctx.moveTo(jRivX + wf, groundY - 52 + flowY);
      ctx.lineTo(jRivX + wf * 1.15, groundY - 38 + flowY);
      ctx.stroke();
    }

    // Small stretched-out snakes slithering at ~5x slower wiggle with varied Y behind grass
    for (let sn = 0; sn < 4; sn++) {
      const baseSnX = (((sn * 195 + tick * 0.36) % (W + 140)) + (W + 140)) % (W + 140) - 70;
      const snY = groundY - 4 + (sn % 3) * 5;
      ctx.strokeStyle = sn % 2 === 0 ? '#22c55e' : '#a3e635';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let k = 0; k <= 20; k += 2) {
        const sx = baseSnX - k * 2.8;
        const sy = snY - Math.abs(Math.sin(tick * 0.036 + k * 0.32 + sn * 1.4)) * 3.5;
        if (k === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
    }

    // Dense jungle boughs & emerald canopy
    const jCanopyCols = ['#14532d', '#15803d', '#065f46', '#166534'];
    for (let jb = 0; jb < 10; jb++) {
      const bx = (((jb * (jSpan / 10) - tick * 0.14) % jSpan) + jSpan) % jSpan - 130;
      ctx.strokeStyle = '#3f2305';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(bx, groundY + 2);
      ctx.quadraticCurveTo(bx + Math.cos(tick * 0.02 + jb) * 12, groundY - 70, bx + 14, 10);
      ctx.stroke();

      ctx.fillStyle = jCanopyCols[jb % jCanopyCols.length];
      ctx.beginPath();
      ctx.ellipse(bx, 15 + (jb % 3) * 8, 72, 20, (jb % 2 === 0 ? -0.07 : 0.07), 0, Math.PI * 2);
      ctx.fill();
    }

    // Shifting sunlight rays through jungle canopy
    for (let lr = 0; lr < 5; lr++) {
      const shiftGap = Math.sin(tick * 0.016 + lr * 2.0) * 32;
      const rx = (((lr * (jSpan / 5) + 55 + shiftGap - tick * 0.12) % jSpan) + jSpan) % jSpan - 130;
      const rayGrad = ctx.createLinearGradient(rx, 0, rx + 24, groundY);
      const rayAlpha = 0.20 + 0.12 * Math.sin(tick * 0.03 + lr * 1.6);
      rayGrad.addColorStop(0, `rgba(220, 252, 231, ${rayAlpha.toFixed(3)})`);
      rayGrad.addColorStop(0.7, `rgba(74, 222, 128, ${(rayAlpha * 0.35).toFixed(3)})`);
      rayGrad.addColorStop(1, 'rgba(74, 222, 128, 0)');
      ctx.fillStyle = rayGrad;
      ctx.beginPath();
      ctx.moveTo(rx - 14, 0);
      ctx.lineTo(rx + 18, 0);
      ctx.lineTo(rx + 52, groundY);
      ctx.lineTo(rx - 8, groundY);
      ctx.closePath();
      ctx.fill();
    }

    // Jungle mushrooms & glowing spores
    const jMushCols = ['#4ade80', '#a3e635', '#34d399', '#84cc16'];
    for (let m = 0; m < 15; m++) {
      const mx = (((m * (jSpan / 15) - tick * 0.20) % jSpan) + jSpan) % jSpan - 130;
      const isGiant = m % 4 === 0;
      const stemH = isGiant ? 44 + (m % 3) * 12 : 13 + (m % 3) * 5;
      const capRx = isGiant ? 22 : 8.5;
      const capRy = isGiant ? 11 : 4.5;
      ctx.fillStyle = '#d9f99d';
      ctx.fillRect(mx - (isGiant ? 3 : 1.5), groundY + 2 - stemH, isGiant ? 6 : 3, stemH);
      ctx.fillStyle = jMushCols[m % jMushCols.length];
      ctx.beginPath();
      ctx.ellipse(mx, groundY + 2 - stemH, capRx, capRy, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
    }

    // Long hanging vines anchored from the upper jungle canopy with pendulum angular motion + monkeys swinging ON them!
    const vineCount = 7;
    const vineAnchors = [];
    for (let vn = 0; vn < vineCount; vn++) {
      const anchorX = (((vn * (jSpan / vineCount) + 45 - tick * 0.14) % jSpan) + jSpan) % jSpan - 130;
      const vineLen = 92 + (vn % 3) * 26;
      const theta = Math.sin(tick * 0.055 + vn * 1.35) * 0.42; // Pendulum angular motion (radians)
      const tipX = anchorX + Math.sin(theta) * vineLen;
      const tipY = Math.cos(theta) * vineLen;
      vineAnchors.push({ anchorX, vineLen, theta, tipX, tipY });

      // Draw long hanging vine with leafy nodes
      ctx.strokeStyle = '#365314';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(anchorX, 0);
      ctx.quadraticCurveTo(
        anchorX + Math.sin(theta * 0.7) * (vineLen * 0.52),
        Math.cos(theta * 0.7) * (vineLen * 0.52),
        tipX,
        tipY
      );
      ctx.stroke();

      // Small leaves along the hanging vine
      ctx.fillStyle = '#22c55e';
      [0.35, 0.68].forEach((frac, lIdx) => {
        const lx = anchorX + Math.sin(theta * frac) * (vineLen * frac);
        const ly = Math.cos(theta * frac) * (vineLen * frac);
        ctx.beginPath();
        ctx.ellipse(lx + (lIdx === 0 ? 4 : -4), ly, 4.5, 2.0, theta + (lIdx === 0 ? 0.5 : -0.5), 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Group rushes of monkeys swinging directly on those hanging vines with angular momentum!
    const rushCycle = tick % 440;
    if (rushCycle < 300) {
      const rushProg = rushCycle / 300;
      for (let mk = 0; mk < 6; mk++) {
        const groupX = -60 + rushProg * (W + 220) - mk * 44;
        // Find the nearest hanging vine and cling to it, or leap mid-air between vines!
        let bestVine = null;
        let bestDist = 999;
        for (const v of vineAnchors) {
          const d = Math.abs(v.tipX - groupX);
          if (d < bestDist) { bestDist = d; bestVine = v; }
        }

        let mx = groupX;
        let my = 76 + (mk % 3) * 14 - Math.abs(Math.sin(groupX * 0.045)) * 22;
        let bodyRot = 0.35;

        if (bestVine && bestDist < 38) {
          const gripFrac = 0.72 + (mk % 3) * 0.11;
          mx = bestVine.anchorX + Math.sin(bestVine.theta) * (bestVine.vineLen * gripFrac);
          my = Math.cos(bestVine.theta) * (bestVine.vineLen * gripFrac) + 8;
          bodyRot = -bestVine.theta * 1.15;
        }

        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(bodyRot);

        // Raised arm gripping the hanging vine
        ctx.strokeStyle = '#5c2d16'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(2, -13); ctx.stroke();

        // Monkey body, head, face & curling tail
        ctx.fillStyle = '#5c2d16';
        ctx.beginPath(); ctx.ellipse(0, 1, 5.2, 6.8, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(2, -7, 4.3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fed7aa';
        ctx.beginPath(); ctx.arc(3.5, -6.5, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#5c2d16'; ctx.lineWidth = 1.9;
        ctx.beginPath(); ctx.moveTo(-4, 5); ctx.quadraticCurveTo(-13, 3, -11, -5); ctx.stroke();

        ctx.restore();
      }
    }

    // Bats flying across the upper jungle canopy
    for (let bt = 0; bt < 5; bt++) {
      const bx = (((bt * 190 - tick * 1.15) % (W + 140)) + (W + 140)) % (W + 140) - 70;
      const by = 28 + (bt % 3) * 20 + Math.sin(tick * 0.12 + bt * 2) * 7;
      const flap = Math.sin(tick * 0.35 + bt) * 5;
      ctx.fillStyle = '#1e1b4b';
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx - 8, by - 4 + flap);
      ctx.lineTo(bx - 4, by + 2);
      ctx.lineTo(bx + 4, by + 2);
      ctx.lineTo(bx + 8, by - 4 + flap);
      ctx.closePath();
      ctx.fill();
    }

    // Dense random floating bioluminescent jungle spores across all heights
    for (let sp = 0; sp < 58; sp++) {
      const h1 = ((sp * 2654435761) >>> 0);
      const h2 = ((sp * 2246822519) >>> 0);
      const sx = ((((h1 % 10000) / 10000) * (W + 80) - tick * (0.14 + (sp % 4) * 0.05) + Math.sin(tick * 0.04 + sp) * 16) % (W + 80) + (W + 80)) % (W + 80) - 40;
      const sy = 14 + (((h2 % 10000) / 10000) * Math.max(36, groundY - 20) + tick * 0.18) % Math.max(36, groundY - 20);
      const pulse = 0.4 + 0.6 * Math.abs(Math.sin(tick * 0.06 + sp));
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.fillStyle = sp % 3 === 0 ? '#bef264' : sp % 3 === 1 ? '#fde047' : '#34d399';
      ctx.beginPath(); ctx.arc(sx, sy, 1.5 + (sp % 3) * 0.6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  } else if (r.prop === 'graveyard') {
    // Deep pitch-black night sky with diagonal Milky Way star-band, twinkling stars & shooting stars!
    ctx.fillStyle = '#020308';
    ctx.fillRect(0, 0, W, groundY);

    // Diagonal Milky Way galactic nebula band
    ctx.save();
    ctx.translate(W * 0.5, groundY * 0.42);
    ctx.rotate(-0.32);
    const mwGrad = ctx.createLinearGradient(0, -46, 0, 46);
    mwGrad.addColorStop(0, 'rgba(99, 102, 241, 0)');
    mwGrad.addColorStop(0.35, 'rgba(129, 140, 248, 0.14)');
    mwGrad.addColorStop(0.5, 'rgba(224, 231, 255, 0.24)');
    mwGrad.addColorStop(0.65, 'rgba(168, 85, 247, 0.14)');
    mwGrad.addColorStop(1, 'rgba(99, 102, 241, 0)');
    ctx.fillStyle = mwGrad;
    ctx.fillRect(-W * 0.8, -46, W * 1.6, 92);

    // Dense organic Milky Way star dust (decorrelated hash so zero grid lines form)
    for (let mw = 0; mw < 120; mw++) {
      const mh1 = (((mw + 5) * 2654435761) ^ ((mw + 17) * 374761393)) >>> 0;
      const mh2 = (((mw + 13) * 2246822519) ^ ((mw + 31) * 668265263)) >>> 0;
      const mx = (((mh1 % 10000) / 10000) * Math.max(40, Math.round(W * 1.4))) - W * 0.7;
      const my = (((mh2 % 10000) / 10000) - 0.5) * 56;
      ctx.fillStyle = mw % 3 === 0 ? 'rgba(224, 242, 254, 0.75)' : 'rgba(255, 255, 255, 0.55)';
      ctx.fillRect(mx, my, 1.3, 1.3);
    }
    ctx.restore();

    // Organic twinkling stars across the entire night sky (decorrelated hash)
    for (let st = 0; st < 85; st++) {
      const sh1 = (((st + 7) * 2654435761) ^ ((st + 19) * 374761393)) >>> 0;
      const sh2 = (((st + 23) * 2246822519) ^ ((st + 41) * 668265263)) >>> 0;
      const sx = ((sh1 % 10000) / 10000) * Math.max(20, W);
      const sy = 6 + ((sh2 % 10000) / 10000) * Math.max(25, groundY - 22);
      const tw = 0.3 + 0.7 * Math.abs(Math.sin(tick * 0.045 + (sh1 % 628) * 0.01));
      ctx.fillStyle = `rgba(248, 250, 252, ${tw.toFixed(2)})`;
      const sz = st % 6 === 0 ? 2.1 : 1.3;
      ctx.fillRect(sx, sy, sz, sz);
    }

    // Glowing Full Moon
    const moonX = W * 0.82, moonY = 44;
    const moonGlow = ctx.createRadialGradient(moonX, moonY, 6, moonX, moonY, 46);
    moonGlow.addColorStop(0, 'rgba(254, 249, 195, 0.45)');
    moonGlow.addColorStop(1, 'rgba(254, 249, 195, 0)');
    ctx.fillStyle = moonGlow;
    ctx.beginPath(); ctx.arc(moonX, moonY, 46, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fef9c3';
    ctx.beginPath(); ctx.arc(moonX, moonY, 16, 0, Math.PI * 2); ctx.fill();

    // Shooting stars streaking across the black night sky
    for (let ss = 0; ss < 3; ss++) {
      const cycle = (tick * 1.8 + ss * 150) % 390;
      if (cycle < 70) {
        const p = cycle / 70;
        const sx = W * (0.12 + ss * 0.28) + p * 185;
        const sy = 14 + ss * 24 + p * 74;
        const sGrad = ctx.createLinearGradient(sx, sy, sx - 42, sy - 17);
        sGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        sGrad.addColorStop(1, 'rgba(186, 230, 253, 0)');
        ctx.strokeStyle = sGrad; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - 42, sy - 17); ctx.stroke();
      }
    }

    const span = W + 320;
    const drawTombstoneShape = (tx, ty, kind, sc, shade) => {
      ctx.save();
      ctx.translate(tx, ty);
      ctx.scale(sc, sc);
      ctx.fillStyle = shade;
      ctx.strokeStyle = '#090d16';
      ctx.lineWidth = 1.6;

      if (kind === 0) {
        ctx.beginPath();
        ctx.roundRect(-11, -34, 22, 34, [10, 10, 2, 2]);
        ctx.fill(); ctx.stroke();
      } else if (kind === 1) {
        ctx.beginPath();
        ctx.rect(-4.5, -40, 9, 40);
        ctx.rect(-13, -30, 26, 8);
        ctx.fill(); ctx.stroke();
      } else if (kind === 2) {
        ctx.beginPath();
        ctx.moveTo(-11, 0); ctx.lineTo(-7, -38); ctx.lineTo(0, -48); ctx.lineTo(7, -38); ctx.lineTo(11, 0);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (kind === 3) {
        ctx.beginPath();
        ctx.roundRect(-20, -20, 40, 20, 4);
        ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(-14, 0); ctx.lineTo(-10, -24); ctx.lineTo(0, -30); ctx.lineTo(11, -22); ctx.lineTo(14, 0);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    };

    // Far background layer of larger tombstones
    for (let i = 0; i < 12; i++) {
      const tx = (((i * (span / 12) - tick * 0.10) % span) + span) % span - 160;
      drawTombstoneShape(tx, groundY - 12, i % 5, 1.15, '#334155');
    }

    // Distant wandering ghosts floating between the far and mid graves
    for (let gh = 0; gh < 4; gh++) {
      const dir = gh % 2 === 0 ? 1 : -1;
      const gx = (((gh * 240 + tick * 0.34 * dir) % (W + 180)) + (W + 180)) % (W + 180) - 90;
      const gy = groundY - 38 - (gh % 3) * 14 + Math.sin(tick * 0.05 + gh * 1.8) * 6;
      ctx.save();
      ctx.translate(gx, gy);
      ctx.scale(dir * 0.68, 0.68);
      ctx.globalAlpha = 0.45;
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.arc(0, -8, 12, Math.PI, 0);
      ctx.lineTo(12, 12); ctx.lineTo(5, 8); ctx.lineTo(0, 13); ctx.lineTo(-5, 8); ctx.lineTo(-12, 12);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#090d16';
      ctx.beginPath(); ctx.arc(3, -9, 2, 0, Math.PI * 2); ctx.arc(8, -9, 2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Distant wandering skeletons walking among the headstones
    for (let sk = 0; sk < 4; sk++) {
      const dir = sk % 2 === 0 ? -1 : 1;
      const sx = (((sk * 265 + 90 + tick * 0.28 * dir) % (W + 200)) + (W + 200)) % (W + 200) - 100;
      const sy = groundY - 18;
      const step = Math.sin(tick * 0.11 + sk * 2.1) * 4;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(dir * 0.62, 0.62);
      ctx.globalAlpha = 0.65;
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, -10); ctx.lineTo(0, 8);
      ctx.moveTo(0, 8); ctx.lineTo(-5 + step, 20);
      ctx.moveTo(0, 8); ctx.lineTo(5 - step, 20);
      ctx.moveTo(-7, -4); ctx.lineTo(8, -2 - step * 0.4);
      ctx.stroke();
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath(); ctx.arc(0, -16, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Dark dirt earth-mound strip directly beneath the 2nd tombstone layer
    ctx.fillStyle = '#291d14';
    ctx.beginPath();
    ctx.moveTo(0, groundY + 2);
    for (let dx = 0; dx <= W + 32; dx += 32) {
      const wx = dx + tick * 0.18;
      ctx.lineTo(dx, groundY - 8 - Math.abs(Math.sin(wx * 0.03)) * 5);
    }
    ctx.lineTo(W, groundY + 2);
    ctx.closePath();
    ctx.fill();

    // Midground layer of large tombstones standing on the dark dirt layer
    for (let j = 0; j < 10; j++) {
      const jx = (((j * (span / 10) + 48 - tick * 0.18) % span) + span) % span - 160;
      drawTombstoneShape(jx, groundY - 4, (j + 2) % 5, 1.42, '#475569');
    }

    // Rare spawn: a grave being actively dug out!
    const digSpan = W + 640;
    const digX = (((W * 0.62 - tick * 0.18) % digSpan) + digSpan) % digSpan - 320;
    const digY = groundY - 3;
    // Headstone behind the open grave
    drawTombstoneShape(digX - 24, digY, 0, 1.25, '#64748b');
    // Rectangular dug-out grave pit
    ctx.fillStyle = '#090705';
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(digX - 14, digY - 3, 28, 7, 2);
    ctx.fill(); ctx.stroke();
    // Growing mound of fresh dark dirt beside the pit
    ctx.fillStyle = '#3f2305';
    ctx.beginPath();
    ctx.moveTo(digX + 12, digY + 2);
    ctx.quadraticCurveTo(digX + 26, digY - 14, digX + 40, digY + 2);
    ctx.closePath();
    ctx.fill();
    // Silhouetted gravedigger actively shoveling dirt out!
    const digSwing = Math.sin(tick * 0.16);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(digX - 4, digY - 15, 7, 13);
    ctx.beginPath(); ctx.arc(digX, digY - 19, 4.5, 0, Math.PI * 2); ctx.fill();
    // Shovel shaft & blade
    ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(digX - 2, digY - 11);
    ctx.lineTo(digX + 12, digY - 4 - digSwing * 6);
    ctx.stroke();
    // Tossed dirt clods flying onto the mound when shovel lifts!
    if (digSwing > 0.35) {
      ctx.fillStyle = '#5c2d16';
      ctx.beginPath();
      ctx.arc(digX + 18 + digSwing * 6, digY - 12 - digSwing * 8, 2.2, 0, Math.PI * 2);
      ctx.arc(digX + 23 + digSwing * 5, digY - 9 - digSwing * 6, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Foreground-edge monumental tombstones
    for (let k = 0; k < 6; k++) {
      const kx = (((k * (span / 6) + 82 - tick * 0.25) % span) + span) % span - 160;
      drawTombstoneShape(kx, groundY + 6, (k + 4) % 5, 1.62, '#64748b');
    }

    // Clear shining moonlight rays streaming down from the Full Moon across the graveyard
    const curWaveEn = (typeof getEnemyForWave === 'function') ? getEnemyForWave(state.activeRealm, state.encounterIdx) : null;
    const isNecroFight = Boolean(curWaveEn && curWaveEn.visualType === 'necromancer' && state.enemyHp > 0);
    ctx.save();
    const moonBeamBoost = isNecroFight ? 1.65 : 1.0;
    const moonTargets = [
      { tx: W * 0.18, spread: 58, alpha: 0.11 * moonBeamBoost },
      { tx: W * 0.44, spread: 74, alpha: 0.14 * moonBeamBoost },
      { tx: W * 0.72, spread: 66, alpha: 0.16 * moonBeamBoost }
    ];
    moonTargets.forEach((mt, mIdx) => {
      const sway = Math.sin(tick * 0.015 + mIdx * 1.7) * 14;
      const beamGrad = ctx.createLinearGradient(moonX, moonY, mt.tx + sway, groundY);
      beamGrad.addColorStop(0, `rgba(254, 249, 195, ${(mt.alpha * 1.4).toFixed(3)})`);
      beamGrad.addColorStop(0.55, `rgba(224, 242, 254, ${mt.alpha.toFixed(3)})`);
      beamGrad.addColorStop(1, 'rgba(224, 242, 254, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(moonX - 10, moonY);
      ctx.lineTo(moonX + 10, moonY);
      ctx.lineTo(mt.tx + mt.spread + sway, groundY);
      ctx.lineTo(mt.tx - mt.spread + sway, groundY);
      ctx.closePath();
      ctx.fill();
    });
    ctx.restore();

    // Drifting eerie fog across the graveyard (rolls in HEAVY during Necromancer fight!)
    const fogCount = isNecroFight ? 18 : 6;
    const fogAlpha = isNecroFight ? 0.36 : 0.22;
    const fogSpeedMult = isNecroFight ? 2.4 : 1.0;
    for (let fg = 0; fg < fogCount; fg++) {
      const spanW = W + 320;
      const fogX = (((fg * (spanW / fogCount) + tick * (0.34 + (fg % 3) * 0.16) * fogSpeedMult) % spanW) + spanW) % spanW - 160;
      const fogY = groundY - 14 - (fg % 4) * 16 + Math.sin(tick * 0.025 + fg) * 7;
      const radX = isNecroFight ? 115 : 76;
      const radY = isNecroFight ? 34 : 22;
      const fogGrad = ctx.createRadialGradient(fogX, fogY, 8, fogX, fogY, radX);
      fogGrad.addColorStop(0, `rgba(203, 213, 225, ${fogAlpha.toFixed(2)})`);
      fogGrad.addColorStop(0.6, `rgba(148, 163, 184, ${(fogAlpha * 0.55).toFixed(2)})`);
      fogGrad.addColorStop(1, 'rgba(148, 163, 184, 0)');
      ctx.fillStyle = fogGrad;
      ctx.beginPath();
      ctx.ellipse(fogX, fogY, radX, radY, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (r.prop === 'smaug_den') {
    drawSmaugsDenScene(groundY);
  } else {
    ctx.fillStyle = r.accent + '33';
    const span = W + 120;
    for (let i = 0; i < 6; i++) {
      const x = (((i * 150 - tick * 0.22) % span) + span) % span - 60;
      if (r.prop === 'planets' || r.prop === 'atoms') {
        ctx.beginPath(); ctx.arc(x, 115 + (i % 3) * 24, 14, 0, Math.PI * 2); ctx.fill();
      } else if (r.prop === 'waves') {
        ctx.beginPath(); ctx.arc(x, groundY - 1, 36, Math.PI, 0); ctx.fill();
      } else {
        ctx.fillRect(x, groundY - 78 - (i % 3) * 20, 22, 78 + (i % 3) * 20);
      }
    }
    drawWindStreams('rgba(255, 255, 255, 0.15)', 1.0);
  }
}

function drawBackgroundGrassLayer(r) {
  if (r.prop === 'vale') {
    drawRockyGravel(0.28);
  } else if (r.prop === 'forest') {
    drawGrassBlades('#22c55e', '#4ade80', 6.5, 48, 16, UNIFIED_GRASS_SPEED);
  } else if (r.prop === 'swamp') {
    drawGrassBlades('#14532d', '#365314', 4.5, 48, 15, UNIFIED_GRASS_SPEED);
  } else if (r.prop === 'peaks') {
    drawGrassBlades('#22c55e', '#86efac', 6, 44, 15, UNIFIED_GRASS_SPEED);
  } else if (r.prop === 'fae') {
    drawGrassBlades('#c084fc', '#f472b6', 5.5, 52, 17, UNIFIED_GRASS_SPEED);
  } else if (r.prop === 'icy_peaks') {
    // Visible boot/paw footsteps pressed into the snow ground!
    const fpSpan = W + 80;
    for (let fp = 0; fp < 26; fp++) {
      const fx = (((fp * 36 - tick * 0.28) % fpSpan) + fpSpan) % fpSpan - 40;
      const fy = H - 31 + (fp % 2) * 7 + ((fp * 5) % 6);
      ctx.fillStyle = 'rgba(71, 85, 105, 0.45)';
      ctx.beginPath();
      ctx.ellipse(fx, fy, 4.2, 2.0, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.beginPath();
      ctx.ellipse(fx, fy + 1.2, 3.8, 1.2, 0, 0, Math.PI);
      ctx.fill();
    }
  } else if (r.prop !== 'dockside' && r.prop !== 'lava' && r.prop !== 'cavern' && r.prop !== 'smaug_den') {
    drawGrassBlades(r.accent, '#94a3b8', 4.5, 40, 14, 0.25);
  }
}
	UNIFIED_GRASS_SPEED = 0.25
function drawForegroundLayer(r) {
  if (r.prop === 'forest') {
    drawForegroundGrass('#4ade80', '#86efac', 7.0, UNIFIED_GRASS_SPEED);
  } else if (r.prop === 'swamp') {
    drawForegroundGrass('#3f6212', '#65a30d', 5.0, UNIFIED_GRASS_SPEED);
  } else if (r.prop === 'peaks') {
    drawForegroundGrass('#4ade80', '#bbf7d0', 6.5, UNIFIED_GRASS_SPEED);
  } else if (r.prop === 'jungle') {
    // Stretched-out slow-wiggling snakes at varied Y positioned behind the foreground grass layer
    for (let fsn = 0; fsn < 4; fsn++) {
      const sxBase = (((fsn * 210 - tick * 0.34 + 70) % (W + 160)) + (W + 160)) % (W + 160) - 80;
      const syBase = H - 22 + (fsn % 3) * 5;
      ctx.strokeStyle = fsn % 2 === 0 ? '#16a34a' : '#bef264';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let k = 0; k <= 20; k += 2) {
        const xPt = sxBase + k * 2.8;
        const yPt = syBase - Math.abs(Math.sin(tick * 0.04 + k * 0.32 + fsn * 1.5)) * 3.5;
        if (k === 0) ctx.moveTo(xPt, yPt); else ctx.lineTo(xPt, yPt);
      }
      ctx.stroke();
    }
    drawForegroundGrass('#22c55e', '#4ade80', 6.5, UNIFIED_GRASS_SPEED);
  } else if (r.prop === 'fae') {
    drawForegroundGrass('#e879f9', '#f9a8d4', 6.0, UNIFIED_GRASS_SPEED);
    const petalCols = ['#fde047', '#38bdf8', '#f472b6', '#c084fc', '#fbcfe8'];
    const pSpan = W + 140;
    for (let fl = 0; fl < 48; fl++) {
      const h1 = ((fl * 2654435761) >>> 0);
      const h2 = ((fl * 2246822519) >>> 0);
      const speed = 0.16 + (h1 % 20) * 0.012;
      const drift = Math.sin(tick * 0.03 + (h2 % 100)) * 16;
      const fx = ((((h1 % 10000) / 10000) * pSpan - tick * speed + drift) % pSpan + pSpan) % pSpan - 70;
      const fy = 18 + ((h2 % 10000) / 10000) * (H - 24);
      const rot = tick * 0.035 * (fl % 2 === 0 ? 1 : -1) + (h1 % 628) * 0.01;
      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(rot);
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = petalCols[(h1 + h2) % petalCols.length];
      ctx.beginPath();
      ctx.ellipse(0, 0, 2.8 + (h2 % 2) * 0.9, 1.5 + (h1 % 2) * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}

function drawDefaultHero(targetCtx, x, y, t, opts) {
  const bob = Math.sin(t * 0.1) * 3;
  targetCtx.save();
  targetCtx.translate(x, y + bob);

  targetCtx.fillStyle = 'rgba(0,0,0,0.45)';
  targetCtx.beginPath(); targetCtx.ellipse(0, 31 - bob, 20, 5, 0, 0, Math.PI * 2); targetCtx.fill();

  targetCtx.fillStyle = '#1e293b';
  targetCtx.fillRect(-10, 14, 7, 16); targetCtx.fillRect(3, 14, 7, 16);

  targetCtx.fillStyle = opts.armor === 'aegis' ? '#f59e0b'
                       : opts.armor === 'titanium' ? '#38bdf8'
                       : opts.armor === 'leather' ? '#b45309'
                       : '#4f46e5';
  targetCtx.beginPath(); targetCtx.roundRect(-15, -12, 30, 28, 7); targetCtx.fill();
  targetCtx.strokeStyle = '#fff'; targetCtx.lineWidth = 2; targetCtx.stroke();

  targetCtx.fillStyle = '#fde68a';
  targetCtx.beginPath(); targetCtx.arc(0, -22, 11, 0, Math.PI * 2); targetCtx.fill();
  targetCtx.strokeStyle = '#92400e'; targetCtx.lineWidth = 1.5; targetCtx.stroke();

  targetCtx.fillStyle = '#0f172a';
  targetCtx.fillRect(3, -24, 3, 4); targetCtx.fillRect(8, -24, 3, 4);

  if (opts.cls === 'mage') {
    targetCtx.fillStyle = '#6366f1';
    targetCtx.beginPath(); targetCtx.moveTo(-13, -30); targetCtx.lineTo(13, -30); targetCtx.lineTo(0, -48); targetCtx.closePath(); targetCtx.fill();
    targetCtx.fillStyle = '#92400e'; targetCtx.fillRect(19, -24, 4, 36);
    targetCtx.fillStyle = '#38bdf8'; targetCtx.beginPath(); targetCtx.arc(21, -27, 6, 0, Math.PI * 2); targetCtx.fill();
  } else if (opts.cls === 'knight') {
    targetCtx.fillStyle = '#cbd5e1'; targetCtx.fillRect(-11, -33, 22, 6);
    targetCtx.fillStyle = '#e2e8f0'; targetCtx.fillRect(19, -28, 5, 36);
    targetCtx.fillStyle = '#f59e0b'; targetCtx.fillRect(14, -4, 15, 4);
  } else {
    targetCtx.fillStyle = '#1e293b'; targetCtx.beginPath(); targetCtx.arc(0, -24, 12, Math.PI, 0); targetCtx.fill();
    targetCtx.fillStyle = '#a855f7'; targetCtx.fillRect(18, -14, 14, 4);
  }
  targetCtx.restore();
}

function renderHeroEntity(targetCtx, x, y, scale = 1, customOpts = null) {
  targetCtx.save();
  targetCtx.translate(x, y);
  targetCtx.scale(scale, scale);

  if (state.levelUpAnim > 0 && targetCtx === ctx) {
    targetCtx.save();
    targetCtx.globalAlpha = state.levelUpAnim * 0.7;
    const beam = targetCtx.createLinearGradient(0, 32, 0, -140);
    beam.addColorStop(0, '#fde047'); beam.addColorStop(1, 'rgba(253, 224, 71, 0)');
    targetCtx.fillStyle = beam; targetCtx.fillRect(-26, -140, 52, 172);
    targetCtx.strokeStyle = '#fde047'; targetCtx.lineWidth = 3;
    targetCtx.beginPath(); targetCtx.arc(0, 0, 22 + (1 - state.levelUpAnim) * 58, 0, Math.PI * 2); targetCtx.stroke();
    targetCtx.restore();
  }

  const opts = customOpts || {
    pet: state.cosmetics.pet,
    petVariant: state.cosmetics.petVariant,
    petPattern: state.cosmetics.petPattern || 'solid',
    wardrobe: state.wardrobe
  };

  const activeWardrobe = opts.wardrobe || state.wardrobe;
  if (typeof drawWardrobeHero === 'function' && activeWardrobe) {
    const isAttacking = targetCtx === ctx && state.heroDash > 4;
    drawWardrobeHero(targetCtx, 0, 0, tick, activeWardrobe, isAttacking);
  }

  if (opts.pet && opts.pet !== 'none') {
    const petOffsetX = targetCtx === ctx ? -Math.min(36, Math.max(24, x - 28)) : -36;
    targetCtx.save();
    targetCtx.translate(petOffsetX, 20);
    if (targetCtx === ctx && typeof window.stepAndApplyPetFlip === 'function') {
      window.stepAndApplyPetFlip(targetCtx);
    }
    drawPetCompanion(targetCtx, 0, 0, opts.pet, opts.petVariant || 'classic', opts.petPattern || 'solid', tick);
    targetCtx.restore();
    const pStat = (state.petStats && state.petStats[opts.pet]) || { happiness: 0 };
    if (targetCtx === ctx && pStat.happiness >= 70 && (pStat.heartsRemainingRealms || 0) > 0) {
      drawCompanionRealmHearts(targetCtx, petOffsetX, 2, tick);
    }
  }

  const lvlPrefix = 'Lv.';
  targetCtx.font = 'bold 11px "JetBrains Mono", monospace';
  targetCtx.textAlign = 'center';
  targetCtx.fillStyle = state.levelUpAnim > 0 && targetCtx === ctx ? '#ffffff' : '#fde047';
  targetCtx.fillText(state.levelUpAnim > 0 && targetCtx === ctx ? `★ ${lvlPrefix.toUpperCase()}${state.level} ★` : `${lvlPrefix}${state.level}`, 0, -56);
  targetCtx.restore();
}

function resolvePetPalette(variantId, defPrimary, defSecondary, defEye, t) {
  const v = PET_VARIANTS.find(x => x.id === variantId) || PET_VARIANTS[0];
  if (!v || v.id === 'classic') return { p: defPrimary, s: defSecondary, e: defEye, id: 'classic' };
  const p = v.primary === 'RAINBOW' ? `hsl(${(t * 4) % 360}, 85%, 60%)` : (v.primary || defPrimary);
  return { p, s: v.secondary || defSecondary, e: v.eye || defEye, id: v.id };
}

function applyCoatPattern(targetCtx, patternId, bx, by, bw, bh, pal) {
  if (!patternId || patternId === 'solid') return;
  targetCtx.save();
  if (patternId === 'spots') {
    targetCtx.fillStyle = '#0f172a';
    targetCtx.beginPath();
    targetCtx.arc(bx + bw * 0.28, by + bh * 0.4, 1.9, 0, Math.PI * 2);
    targetCtx.arc(bx + bw * 0.62, by + bh * 0.35, 2.2, 0, Math.PI * 2);
    targetCtx.arc(bx + bw * 0.48, by + bh * 0.72, 1.7, 0, Math.PI * 2);
    targetCtx.fill();
  } else if (patternId === 'stripes') {
    targetCtx.fillStyle = 'rgba(15, 23, 42, 0.65)';
    targetCtx.fillRect(bx + bw * 0.22, by + 1, 2.2, bh * 0.65);
    targetCtx.fillRect(bx + bw * 0.48, by + 1, 2.2, bh * 0.7);
    targetCtx.fillRect(bx + bw * 0.72, by + 1, 2.2, bh * 0.6);
  } else if (patternId === 'tuxedo') {
    targetCtx.fillStyle = '#f8fafc';
    targetCtx.beginPath();
    targetCtx.ellipse(bx + bw * 0.78, by + bh * 0.6, 3.2, 3.8, 0, 0, Math.PI * 2);
    targetCtx.fill();
  } else if (patternId === 'calico') {
    targetCtx.fillStyle = '#ea580c';
    targetCtx.beginPath(); targetCtx.arc(bx + bw * 0.3, by + bh * 0.45, 3, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#0f172a';
    targetCtx.beginPath(); targetCtx.arc(bx + bw * 0.68, by + bh * 0.5, 2.8, 0, Math.PI * 2); targetCtx.fill();
  } else if (patternId === 'siamese') {
    targetCtx.fillStyle = '#3b1d0e';
    targetCtx.fillRect(bx + bw - 3, by + 2, 4, bh - 3);
  }
  targetCtx.restore();
}

function drawHedgehogPet(targetCtx, spineCol, faceCol, style, t) {
  const trot = Math.sin(t * 0.24) * 1.8;
  targetCtx.translate(0, Math.abs(trot) * -1.2);

  if (style === 'volt') {
    targetCtx.strokeStyle = '#fef08a'; targetCtx.lineWidth = 1.4;
    for (let sp = 0; sp < 4; sp++) {
      const ang = t * 0.16 + sp * 1.57;
      targetCtx.beginPath();
      targetCtx.moveTo(Math.cos(ang) * 10, -2 + Math.sin(ang) * 8);
      targetCtx.lineTo(Math.cos(ang + 0.3) * 15, -2 + Math.sin(ang + 0.3) * 12);
      targetCtx.stroke();
    }
  } else if (style === 'silver') {
    targetCtx.strokeStyle = 'rgba(34, 211, 238, 0.7)'; targetCtx.lineWidth = 1.5;
    targetCtx.beginPath(); targetCtx.arc(0, -1, 14 + Math.sin(t * 0.15) * 1.8, 0, Math.PI * 2); targetCtx.stroke();
  }

  // Four cute side-profile legs (matching the reference hedgehog silhouette)
  targetCtx.fillStyle = faceCol;
  targetCtx.fillRect(-7 + trot * 0.6, 5, 3.4, 5);
  targetCtx.fillRect(-1 - trot * 0.6, 5, 3.4, 5);
  targetCtx.fillRect(4 + trot * 0.6, 5, 3.4, 5);
  targetCtx.fillRect(9 - trot * 0.6, 5, 3.4, 5);

  // Tan/cream face snout, belly & round ear (facing right toward monster)
  targetCtx.fillStyle = faceCol;
  targetCtx.beginPath();
  targetCtx.moveTo(-8, 6);
  targetCtx.lineTo(12, 6);
  targetCtx.quadraticCurveTo(17, 6, 17, 2);
  targetCtx.quadraticCurveTo(17, -2, 11, -3);
  targetCtx.lineTo(8, -7);
  targetCtx.lineTo(-8, -4);
  targetCtx.closePath();
  targetCtx.fill();

  // Scalloped spiny dome back (matching reference image)
  targetCtx.fillStyle = spineCol;
  targetCtx.beginPath();
  targetCtx.moveTo(-11, 5);
  targetCtx.quadraticCurveTo(-15, 0, -12, -4);
  targetCtx.quadraticCurveTo(-13, -9, -8, -10);
  targetCtx.quadraticCurveTo(-6, -15, -1, -13);
  targetCtx.quadraticCurveTo(4, -15, 7, -10);
  targetCtx.quadraticCurveTo(11, -9, 10, -5);
  targetCtx.quadraticCurveTo(3, -5, 1, 2);
  targetCtx.quadraticCurveTo(-4, 6, -11, 5);
  targetCtx.closePath();
  targetCtx.fill();

  // Three little spine accent dashes on the back dome
  targetCtx.strokeStyle = style === 'dark' ? '#ef4444' : faceCol;
  targetCtx.lineWidth = 1.7;
  targetCtx.lineCap = 'round';
  targetCtx.beginPath();
  targetCtx.moveTo(-3, -10); targetCtx.lineTo(-3, -7.5);
  targetCtx.moveTo(-7, -7); targetCtx.lineTo(-9, -5.5);
  targetCtx.moveTo(-8, -2.5); targetCtx.lineTo(-10.5, -2);
  targetCtx.stroke();

  // Round side ear + inner ear
  targetCtx.fillStyle = faceCol;
  targetCtx.beginPath(); targetCtx.arc(4.5, -5.5, 3.2, 0, Math.PI * 2); targetCtx.fill();
  targetCtx.fillStyle = 'rgba(120, 53, 15, 0.35)';
  targetCtx.beginPath(); targetCtx.arc(4.5, -5.5, 1.7, 0, Math.PI * 2); targetCtx.fill();

  // Round black button nose at tip of snout & cute round eye
  targetCtx.fillStyle = '#0f172a';
  targetCtx.beginPath();
  targetCtx.arc(16.5, 1.5, 2.1, 0, Math.PI * 2);
  targetCtx.arc(10.5, 0.5, 1.7, 0, Math.PI * 2);
  targetCtx.fill();
}

function drawPonyPet(targetCtx, coatCol, hairCol, hasHorn, hasWings, t) {
  const prance = Math.abs(Math.sin(t * 0.17)) * -6;
  const hairWave = Math.sin(t * 0.15) * 2.5;
  targetCtx.translate(0, prance);

  // Long flowing pastel/royal tail
  targetCtx.fillStyle = hairCol;
  targetCtx.beginPath();
  targetCtx.moveTo(-9, 0);
  targetCtx.quadraticCurveTo(-18, -2 + hairWave, -16, 8);
  targetCtx.quadraticCurveTo(-12, 11, -8, 4);
  targetCtx.closePath();
  targetCtx.fill();

  // Pony body & four slender legs
  targetCtx.fillStyle = coatCol; targetCtx.strokeStyle = '#475569'; targetCtx.lineWidth = 1.3;
  targetCtx.fillRect(-7, 6, 3, 5); targetCtx.fillRect(-2, 6, 3, 5);
  targetCtx.fillRect(3, 6, 3, 5); targetCtx.fillRect(7, 6, 3, 5);
  targetCtx.beginPath(); targetCtx.roundRect(-9, -1, 18, 9, 4); targetCtx.fill(); targetCtx.stroke();

  // Optional feathered Pegasus/Alicorn wing
  if (hasWings) {
    targetCtx.fillStyle = '#ffffff';
    targetCtx.beginPath();
    targetCtx.ellipse(-1, 1, 5.5, 3, -0.35, 0, Math.PI * 2);
    targetCtx.fill(); targetCtx.stroke();
  }

  // Pony head & muzzle
  targetCtx.fillStyle = coatCol;
  targetCtx.beginPath(); targetCtx.arc(8, -7, 6.2, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
  targetCtx.beginPath(); targetCtx.ellipse(12, -5.5, 3.2, 2.4, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();

  // Long cascading mane down neck
  targetCtx.fillStyle = hairCol;
  targetCtx.beginPath();
  targetCtx.moveTo(6, -13);
  targetCtx.quadraticCurveTo(0, -11, -2, -1 + hairWave * 0.5);
  targetCtx.quadraticCurveTo(3, 1, 5, -7);
  targetCtx.quadraticCurveTo(10, -10, 11, -11);
  targetCtx.closePath();
  targetCtx.fill();

  // Optional Unicorn/Alicorn spiral horn
  if (hasHorn) {
    targetCtx.fillStyle = '#fde047';
    targetCtx.beginPath(); targetCtx.moveTo(9, -12); targetCtx.lineTo(13, -20); targetCtx.lineTo(12, -11); targetCtx.closePath(); targetCtx.fill();
  }

  // Big expressive pony eye
  targetCtx.fillStyle = '#0f172a';
  targetCtx.beginPath(); targetCtx.arc(10, -7.5, 1.7, 0, Math.PI * 2); targetCtx.fill();
  targetCtx.fillStyle = '#ffffff';
  targetCtx.beginPath(); targetCtx.arc(10.5, -8, 0.7, 0, Math.PI * 2); targetCtx.fill();
}

function drawCompanionRealmHearts(targetCtx, hx, hy, t) {
  for (let i = 0; i < 3; i++) {
    const cycle = ((t * 0.022 + i * 0.33) % 1);
    const alpha = Math.sin(cycle * Math.PI);
    const driftX = Math.sin(t * 0.07 + i * 2.1) * 6;
    const riseY = hy - cycle * 24;
    targetCtx.save();
    targetCtx.globalAlpha = Math.max(0, alpha);
    targetCtx.fillStyle = i % 2 === 0 ? '#fb7185' : '#f43f5e';
    targetCtx.translate(hx + driftX, riseY);
    targetCtx.scale(0.55, 0.55);
    targetCtx.beginPath();
    targetCtx.moveTo(0, 3);
    targetCtx.bezierCurveTo(-6, -3, -12, 2, 0, 11);
    targetCtx.bezierCurveTo(12, 2, 6, -3, 0, 3);
    targetCtx.fill();
    targetCtx.restore();
  }
}

function drawRobsonDog(targetCtx, variantId, t) {
  const pal = resolvePetPalette(variantId, '#ffffff', '#f8fafc', '#0f172a', t);
  const hop = Math.abs(Math.sin(t * 0.19)) * -7;
  const tailWag = Math.sin(t * 0.38) * 5;
  targetCtx.translate(0, hop);

  // Fluffy curled pure-white tail
  targetCtx.strokeStyle = pal.p;
  targetCtx.lineWidth = 3.4;
  targetCtx.lineCap = 'round';
  targetCtx.beginPath();
  targetCtx.moveTo(-9, 2);
  targetCtx.quadraticCurveTo(-15, -4, -12 + tailWag * 0.4, -9);
  targetCtx.stroke();

  // Pure-white torso & four stubby paws
  targetCtx.fillStyle = pal.p;
  targetCtx.strokeStyle = '#94a3b8';
  targetCtx.lineWidth = 1.3;
  targetCtx.beginPath();
  targetCtx.roundRect(-10, -2, 19, 11, 5.5);
  targetCtx.fill();
  targetCtx.stroke();
  targetCtx.fillRect(-7, 7, 4, 4.2);
  targetCtx.fillRect(3, 7, 4, 4.2);

  // Pink collar + gold tag
  targetCtx.fillStyle = '#ec4899';
  targetCtx.fillRect(4, -3, 5.5, 3);
  targetCtx.fillStyle = '#fde047';
  targetCtx.beginPath();
  targetCtx.arc(8.5, 0.5, 1.5, 0, Math.PI * 2);
  targetCtx.fill();

  // Big fluffy round pure-white head
  targetCtx.fillStyle = pal.p;
  targetCtx.beginPath();
  targetCtx.arc(7, -7, 8, 0, Math.PI * 2);
  targetCtx.fill();
  targetCtx.stroke();

  // Curly fluffy hair tufts on top of Robson's head
  targetCtx.fillStyle = pal.p;
  [
    [3.5, -14.2, 2.4],
    [6.5, -15.0, 2.7],
    [9.8, -14.0, 2.4],
    [5.0, -12.8, 2.2],
    [8.6, -12.6, 2.2]
  ].forEach(([cx, cy, r]) => {
    targetCtx.beginPath();
    targetCtx.arc(cx, cy, r, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.stroke();
  });

  // Floppy pure-white curly ears on both sides
  targetCtx.fillStyle = pal.p;
  targetCtx.beginPath();
  targetCtx.ellipse(0.8, -6, 3.2, 6.2, 0.25, 0, Math.PI * 2);
  targetCtx.ellipse(13.2, -6, 2.9, 5.8, -0.22, 0, Math.PI * 2);
  targetCtx.fill();
  targetCtx.stroke();

  // Curly scallop puffs along both white ears
  [
    [-0.5, -8.5, 1.7], [-0.8, -5.0, 1.8], [0.2, -1.5, 1.7],
    [14.4, -8.2, 1.7], [14.7, -4.8, 1.8], [13.8, -1.5, 1.7]
  ].forEach(([ex, ey, er]) => {
    targetCtx.beginPath();
    targetCtx.arc(ex, ey, er, 0, Math.PI * 2);
    targetCtx.fill();
  });

  // Pure-white round muzzle, button nose & glossy dark eyes
  targetCtx.fillStyle = '#ffffff';
  targetCtx.beginPath();
  targetCtx.ellipse(10.5, -5.2, 4.2, 3.1, 0, 0, Math.PI * 2);
  targetCtx.fill();

  targetCtx.fillStyle = pal.e;
  targetCtx.beginPath();
  targetCtx.arc(6.5, -8.2, 1.6, 0, Math.PI * 2);
  targetCtx.arc(11.8, -8.2, 1.6, 0, Math.PI * 2);
  targetCtx.arc(11.2, -5.6, 1.7, 0, Math.PI * 2);
  targetCtx.fill();

  // Eye shine dots
  targetCtx.fillStyle = '#ffffff';
  targetCtx.beginPath();
  targetCtx.arc(7.0, -8.7, 0.6, 0, Math.PI * 2);
  targetCtx.arc(12.3, -8.7, 0.6, 0, Math.PI * 2);
  targetCtx.fill();
}

function drawPetCompanion(targetCtx, px, py, petId, variantId, patternId, t) {
  targetCtx.save();
  targetCtx.translate(px, py);

  targetCtx.fillStyle = 'rgba(0,0,0,0.4)';
  targetCtx.beginPath();
  targetCtx.ellipse(0, 11, 12, 3, 0, 0, Math.PI * 2);
  targetCtx.fill();

  if (petId === 'robson') {
    drawRobsonDog(targetCtx, variantId, t);
  } else if (petId === 'puppy' || petId === 'weiner_dog' || petId === 'house_cat') {
    const isWeiner = petId === 'weiner_dog';
    const isCat = petId === 'house_cat';
    const pal = resolvePetPalette(variantId,
      isWeiner ? '#92400e' : isCat ? '#f59e0b' : '#d97706',
      isWeiner ? '#d97706' : isCat ? '#fef3c7' : '#78350f', '#0f172a', t);
    const hop = Math.abs(Math.sin(t * 0.18)) * (isWeiner ? -4 : -8);
    const tailWag = Math.sin(t * 0.32) * 4;
    const bodyLen = isWeiner ? 28 : 18;
    const bodyX = isWeiner ? -14 : -9;
    targetCtx.translate(0, hop);

    // Tail
    targetCtx.strokeStyle = pal.p; targetCtx.lineWidth = 2.8; targetCtx.lineCap = 'round';
    targetCtx.beginPath();
    if (isCat) {
      targetCtx.moveTo(bodyX, 3); targetCtx.quadraticCurveTo(bodyX - 7, -3, bodyX - 4 + tailWag * 0.4, -10);
    } else {
      targetCtx.moveTo(bodyX, 3); targetCtx.lineTo(bodyX - 5, -2 + tailWag);
    }
    targetCtx.stroke();

    // Body & paws
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#1c1917'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.roundRect(bodyX, isWeiner ? 1 : -1, bodyLen, isWeiner ? 8 : 10, 4); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillRect(bodyX + 2, 7, 3.8, 4); targetCtx.fillRect(bodyX + bodyLen - 6, 7, 3.8, 4);

    // Apply Coat Texture (Spots, Stripes, Tuxedo, Calico, Siamese)
    applyCoatPattern(targetCtx, patternId, bodyX, isWeiner ? 1 : -1, bodyLen, isWeiner ? 8 : 10, pal);

    // Head & ears
    const headX = bodyX + bodyLen - 2;
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.arc(headX, -5, 7, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    if (isCat) {
      targetCtx.beginPath();
      targetCtx.moveTo(headX - 5, -9); targetCtx.lineTo(headX - 6, -15); targetCtx.lineTo(headX - 1, -11);
      targetCtx.moveTo(headX + 4, -9); targetCtx.lineTo(headX + 6, -15); targetCtx.lineTo(headX + 1, -11);
      targetCtx.fill(); targetCtx.stroke();
    } else {
      if (isWeiner) {
        targetCtx.beginPath(); targetCtx.ellipse(headX + 6, -4, 4.5, 3, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
      }
      targetCtx.fillStyle = pal.s;
      targetCtx.beginPath(); targetCtx.ellipse(headX - 4, -4, 2.6, 5.5, 0.25, 0, Math.PI * 2); targetCtx.fill();
    }
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(headX + 2, -6, 1.4, 0, Math.PI * 2); targetCtx.arc(headX + (isWeiner ? 9 : 6), -4.5, 1.5, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'blue_hedgehog') {
    const pal = resolvePetPalette(variantId, '#2563eb', '#fed7aa', '#0f172a', t);
    drawHedgehogPet(targetCtx, pal.p, pal.s, 'cobalt', t);
  } else if (petId === 'dark_hedgehog') {
    const pal = resolvePetPalette(variantId, '#1e1b4b', '#fed7aa', '#0f172a', t);
    drawHedgehogPet(targetCtx, pal.p, pal.s, 'dark', t);
  } else if (petId === 'silver_hedgehog') {
    const pal = resolvePetPalette(variantId, '#cbd5e1', '#fed7aa', '#0f172a', t);
    drawHedgehogPet(targetCtx, pal.p, pal.s, 'silver', t);
  } else if (petId === 'volt_hedgehog') {
    const pal = resolvePetPalette(variantId, '#facc15', '#fed7aa', '#0f172a', t);
    drawHedgehogPet(targetCtx, pal.p, pal.s, 'volt', t);

  } else if (petId === 'pastel_pony') {
    const pal = resolvePetPalette(variantId, '#f9a8d4', '#38bdf8', '#0f172a', t);
    drawPonyPet(targetCtx, pal.p, pal.s, false, false, t);
  } else if (petId === 'baby_unicorn') {
    const pal = resolvePetPalette(variantId, '#f8fafc', '#f472b6', '#0f172a', t);
    drawPonyPet(targetCtx, pal.p, pal.s, true, false, t);
  } else if (petId === 'pegasus_pony') {
    const pal = resolvePetPalette(variantId, '#7dd3fc', '#fde047', '#0f172a', t);
    drawPonyPet(targetCtx, pal.p, pal.s, false, true, t);
  } else if (petId === 'royal_pony') {
    const pal = resolvePetPalette(variantId, '#c084fc', '#f43f5e', '#0f172a', t);
    drawPonyPet(targetCtx, pal.p, pal.s, true, true, t);

  } else if (petId === 'spark_mouse') {
    // Chubby vintage-style yellow electric mouse matching reference
    const pal = resolvePetPalette(variantId, '#facc15', '#ef4444', '#0f172a', t);
    const hop = Math.abs(Math.sin(t * 0.17)) * -5;
    targetCtx.translate(0, hop);

    // Jagged lightning bolt tail with brown base
    targetCtx.lineWidth = 1.4; targetCtx.strokeStyle = '#1c1917';
    targetCtx.fillStyle = '#78350f';
    targetCtx.beginPath();
    targetCtx.moveTo(-7, 5); targetCtx.lineTo(-13, 3); targetCtx.lineTo(-10, 0); targetCtx.lineTo(-6, 2);
    targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath();
    targetCtx.moveTo(-10, 0); targetCtx.lineTo(-17, -2); targetCtx.lineTo(-13, -7);
    targetCtx.lineTo(-20, -10); targetCtx.lineTo(-14, -14); targetCtx.lineTo(-8, -7); targetCtx.lineTo(-11, -3);
    targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();

    // Plump pear-shaped body & little feet/arms
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.ellipse(0, 1, 9.5, 10.5, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillRect(-6, 9, 4, 2.5); targetCtx.fillRect(3, 9, 4, 2.5);

    // Two brown back stripes
    targetCtx.fillStyle = '#78350f';
    targetCtx.fillRect(-9, -2, 4, 2); targetCtx.fillRect(-9, 2, 4, 2);

    // Long pointed ears with black tips
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.ellipse(-3, -13, 2.3, 6.5, -0.35, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.ellipse(5, -13, 2.3, 6.5, 0.35, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#0f172a';
    targetCtx.beginPath(); targetCtx.arc(-5.2, -17.5, 2.1, 0, Math.PI * 2); targetCtx.arc(7.2, -17.5, 2.1, 0, Math.PI * 2); targetCtx.fill();

    // Chubby cheeks, round eyes with shine, tiny nose & wavy mouth
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath(); targetCtx.arc(6.5, -3.5, 2.3, 0, Math.PI * 2); targetCtx.arc(-3.5, -3.5, 1.8, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(4.5, -6.5, 1.8, 0, Math.PI * 2); targetCtx.arc(-1, -6.5, 1.7, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#ffffff';
    targetCtx.beginPath(); targetCtx.arc(5, -7, 0.7, 0, Math.PI * 2); targetCtx.arc(-0.5, -7, 0.7, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'puffle') {
    // Spiky-tufted fuzz-ball with connected white eyes matching reference
    const pal = resolvePetPalette(variantId, '#38bdf8', '#ffffff', '#0f172a', t);
    const bounce = Math.abs(Math.sin(t * 0.17)) * -8;
    targetCtx.translate(0, bounce);
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#0f172a'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.arc(0, 1, 9.5, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    // Spiky hair tufts on top
    targetCtx.beginPath();
    targetCtx.moveTo(-7, -6); targetCtx.lineTo(-9, -12); targetCtx.lineTo(-3, -9);
    targetCtx.lineTo(-1, -15); targetCtx.lineTo(3, -9); targetCtx.lineTo(8, -13); targetCtx.lineTo(7, -6);
    targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    // Big connected white eyes & happy smile
    targetCtx.fillStyle = '#ffffff';
    targetCtx.beginPath(); targetCtx.arc(-2.5, 0, 3.6, 0, Math.PI * 2); targetCtx.arc(3, 0, 3.6, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(-2, 0, 1.5, 0, Math.PI * 2); targetCtx.arc(3.5, 0, 1.5, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.beginPath(); targetCtx.arc(0.5, 4.5, 3, 0.15, Math.PI - 0.15); targetCtx.stroke();

  } else if (petId === 'balerion') {
    // Clean Little Balerion (no outer ring)
    const pal = resolvePetPalette(variantId, '#090d16', '#f472b6', '#4ade80', t);
    const pounce = Math.abs(Math.sin(t * 0.15)) * -6;
    const tailSwish = Math.sin(t * 0.2) * 5;
    targetCtx.translate(0, pounce);
    targetCtx.strokeStyle = pal.p; targetCtx.lineWidth = 2.8; targetCtx.lineCap = 'round';
    targetCtx.beginPath(); targetCtx.moveTo(-9, 4); targetCtx.quadraticCurveTo(-16, -2, -13 + tailSwish * 0.5, -9); targetCtx.stroke();
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#475569'; targetCtx.lineWidth = 1.2;
    targetCtx.beginPath(); targetCtx.ellipse(0, 4, 9, 7, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillRect(-6, 8, 3.5, 4); targetCtx.fillRect(3, 8, 3.5, 4);
    targetCtx.beginPath(); targetCtx.arc(3, -6, 7.5, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath();
    targetCtx.moveTo(-3, -10); targetCtx.lineTo(-4, -17); targetCtx.lineTo(1, -12);
    targetCtx.moveTo(8, -10); targetCtx.lineTo(10, -17); targetCtx.lineTo(5, -12);
    targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(1, -6, 1.9, 0, Math.PI * 2); targetCtx.arc(7, -6, 1.9, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.s;
    targetCtx.fillRect(3.5, -4, 2, 1.5);
  } else if (petId === 'christmas_balerion') {
    const pal = resolvePetPalette(variantId, '#090d16', '#f472b6', '#4ade80', t);
    const pounce = Math.abs(Math.sin(t * 0.15)) * -6;
    const tailSwish = Math.sin(t * 0.2) * 5;
    targetCtx.translate(0, pounce);
    targetCtx.strokeStyle = pal.p; targetCtx.lineWidth = 2.8; targetCtx.lineCap = 'round';
    targetCtx.beginPath(); targetCtx.moveTo(-9, 4); targetCtx.quadraticCurveTo(-16, -2, -13 + tailSwish * 0.5, -9); targetCtx.stroke();
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#475569'; targetCtx.lineWidth = 1.2;
    targetCtx.beginPath(); targetCtx.ellipse(0, 4, 9, 7, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillRect(-6, 8, 3.5, 4); targetCtx.fillRect(3, 8, 3.5, 4);
    targetCtx.beginPath(); targetCtx.arc(3, -6, 7.5, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath();
    targetCtx.moveTo(-3, -10); targetCtx.lineTo(-4, -17); targetCtx.lineTo(1, -12);
    targetCtx.moveTo(8, -10); targetCtx.lineTo(10, -17); targetCtx.lineTo(5, -12);
    targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(1, -6, 1.9, 0, Math.PI * 2); targetCtx.arc(7, -6, 1.9, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.s;
    targetCtx.fillRect(3.5, -4, 2, 1.5);
    // Festive Santa hat perched atop Balerion's head!
    targetCtx.fillStyle = '#dc2626'; targetCtx.strokeStyle = '#090d16'; targetCtx.lineWidth = 1.2;
    targetCtx.beginPath();
    targetCtx.moveTo(-3, -12); targetCtx.quadraticCurveTo(2, -24, 12, -19); targetCtx.lineTo(9, -12);
    targetCtx.closePath();
    targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#ffffff';
    targetCtx.beginPath(); targetCtx.roundRect(-4, -13.5, 14, 3.2, 1.5); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.arc(13, -18, 2.4, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();

  } else if (petId === 'snowball_pet') {
    const hop = Math.abs(Math.sin(t * 0.18)) * -7;
    targetCtx.translate(0, hop);
    targetCtx.fillStyle = '#f8fafc'; targetCtx.strokeStyle = '#38bdf8'; targetCtx.lineWidth = 1.6;
    targetCtx.beginPath(); targetCtx.arc(0, 1, 9.5, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#bae6fd';
    targetCtx.beginPath(); targetCtx.arc(-3.5, -3, 2.3, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#fb7185';
    targetCtx.beginPath(); targetCtx.arc(0, 2.5, 1.7, 0, Math.PI * 2); targetCtx.arc(6.5, 2.5, 1.7, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#0f172a';
    targetCtx.beginPath(); targetCtx.arc(1.5, -0.5, 1.5, 0, Math.PI * 2); targetCtx.arc(5.5, -0.5, 1.5, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'snowman_pet') {
    const wobble = Math.sin(t * 0.14) * 0.10;
    targetCtx.rotate(wobble);
    targetCtx.fillStyle = '#f8fafc'; targetCtx.strokeStyle = '#64748b'; targetCtx.lineWidth = 1.4;
    // Bottom, middle & head snow spheres
    targetCtx.beginPath(); targetCtx.arc(0, 4, 7.5, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.arc(0, -4.5, 5.8, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.arc(0, -12, 4.5, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    // Red scarf & carrot nose
    targetCtx.fillStyle = '#dc2626';
    targetCtx.fillRect(-5, -8.5, 10, 2.4);
    targetCtx.fillStyle = '#f97316';
    targetCtx.beginPath(); targetCtx.moveTo(2, -12); targetCtx.lineTo(8.5, -11); targetCtx.lineTo(2, -10); targetCtx.closePath(); targetCtx.fill();
    // Black top hat & coal eyes/buttons
    targetCtx.fillStyle = '#0f172a';
    targetCtx.fillRect(-6, -16.5, 12, 2);
    targetCtx.fillRect(-3.8, -22, 7.6, 6);
    targetCtx.beginPath();
    targetCtx.arc(1.5, -13, 1.1, 0, Math.PI * 2);
    targetCtx.arc(0, -5.5, 1.1, 0, Math.PI * 2);
    targetCtx.arc(0, -2.5, 1.1, 0, Math.PI * 2);
    targetCtx.fill();

  } else if (petId === 'present_pet') {
    const hop = Math.abs(Math.sin(t * 0.18)) * -8;
    targetCtx.translate(0, hop);
    targetCtx.fillStyle = '#dc2626'; targetCtx.strokeStyle = '#7f1d1d'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.roundRect(-8.5, -6, 17, 15, 2.5); targetCtx.fill(); targetCtx.stroke();
    // Lid
    targetCtx.fillStyle = '#ef4444';
    targetCtx.beginPath(); targetCtx.roundRect(-9.5, -9, 19, 4, 2); targetCtx.fill(); targetCtx.stroke();
    // Golden ribbons & bow
    targetCtx.fillStyle = '#facc15';
    targetCtx.fillRect(-2, -9, 4, 18);
    targetCtx.fillRect(-8.5, 0, 17, 3.2);
    targetCtx.beginPath();
    targetCtx.ellipse(-3.5, -11, 3.5, 2, -0.35, 0, Math.PI * 2);
    targetCtx.ellipse(3.5, -11, 3.5, 2, 0.35, 0, Math.PI * 2);
    targetCtx.fill();
    // Cute eyes peeking above horizontal ribbon
    targetCtx.fillStyle = '#0f172a';
    targetCtx.beginPath(); targetCtx.arc(-3.5, -2.5, 1.3, 0, Math.PI * 2); targetCtx.arc(3.5, -2.5, 1.3, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'max_grinch_dog') {
    // Max from The Grinch: scruffy warm-brown pup with floppy ears, red ribbon & single tied-on reindeer antler!
    const hop = Math.abs(Math.sin(t * 0.18)) * -6;
    const tailWag = Math.sin(t * 0.34) * 5;
    targetCtx.translate(0, hop);
    targetCtx.strokeStyle = '#78350f'; targetCtx.lineWidth = 2.6; targetCtx.lineCap = 'round';
    targetCtx.beginPath(); targetCtx.moveTo(-9, 3); targetCtx.lineTo(-15, -2 + tailWag); targetCtx.stroke();
    targetCtx.fillStyle = '#92400e'; targetCtx.strokeStyle = '#451a03'; targetCtx.lineWidth = 1.3;
    targetCtx.beginPath(); targetCtx.roundRect(-9, -1, 18, 10, 4.5); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillRect(-7, 7, 3.8, 4); targetCtx.fillRect(4, 7, 3.8, 4);
    targetCtx.beginPath(); targetCtx.arc(7, -6, 7, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    // Floppy brown ear
    targetCtx.fillStyle = '#78350f';
    targetCtx.beginPath(); targetCtx.ellipse(2.5, -4.5, 2.5, 5.8, 0.25, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    // Bright red ribbon tied around head + single crooked reindeer antler!
    targetCtx.strokeStyle = '#dc2626'; targetCtx.lineWidth = 2.2;
    targetCtx.beginPath(); targetCtx.moveTo(2, -11); targetCtx.lineTo(11, -10); targetCtx.stroke();
    targetCtx.strokeStyle = '#d97706'; targetCtx.lineWidth = 2.4;
    targetCtx.beginPath();
    targetCtx.moveTo(6.5, -11); targetCtx.lineTo(7, -21);
    targetCtx.moveTo(6.8, -16); targetCtx.lineTo(11, -19);
    targetCtx.moveTo(6.8, -18); targetCtx.lineTo(3, -21);
    targetCtx.stroke();
    // Red nose & happy dark eyes
    targetCtx.fillStyle = '#0f172a';
    targetCtx.beginPath(); targetCtx.arc(8.5, -7, 1.5, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#dc2626';
    targetCtx.beginPath(); targetCtx.arc(13.5, -5.5, 1.8, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'crab') {
    const pal = resolvePetPalette(variantId, '#ef4444', '#fca5a5', '#0f172a', t);
    const scuttle = Math.sin(t * 0.25) * 3;
    targetCtx.translate(scuttle, 0);
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#7f1d1d'; targetCtx.lineWidth = 1.3;
    targetCtx.beginPath(); targetCtx.ellipse(0, 3, 9, 6, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.arc(-9, -3, 3.5, 0.3, Math.PI * 1.7); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.arc(9, -3, 3.5, 0.3, Math.PI * 1.7); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.e;
    targetCtx.fillRect(-3.5, -4, 2, 3); targetCtx.fillRect(2, -4, 2, 3);

  } else if (petId === 'cute_cow') {
    const pal = resolvePetPalette(variantId, '#f8fafc', '#fb7185', '#0f172a', t);
    const hop = Math.abs(Math.sin(t * 0.15)) * -4;
    targetCtx.translate(0, hop);
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#334155'; targetCtx.lineWidth = 1.3;
    targetCtx.beginPath(); targetCtx.roundRect(-9, -1, 18, 10, 4); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillRect(-7, 7, 3.5, 4); targetCtx.fillRect(4, 7, 3.5, 4);
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath(); targetCtx.arc(-3, 3, 2.6, 0, Math.PI * 2); targetCtx.arc(3, 5, 2.2, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.arc(7, -6, 6.5, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#fda4af';
    targetCtx.beginPath(); targetCtx.ellipse(9, -4, 4.5, 3, 0, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#fde047';
    targetCtx.beginPath(); targetCtx.moveTo(4, -12); targetCtx.lineTo(3, -16); targetCtx.lineTo(6, -12); targetCtx.fill();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(8, -7, 1.4, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'cute_fawn') {
    const pal = resolvePetPalette(variantId, '#d97706', '#fef3c7', '#0f172a', t);
    const prance = Math.abs(Math.sin(t * 0.17)) * -6;
    targetCtx.translate(0, prance);
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#78350f'; targetCtx.lineWidth = 1.3;
    targetCtx.beginPath(); targetCtx.roundRect(-8, -1, 16, 9, 4); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillRect(-6, 7, 3, 5); targetCtx.fillRect(4, 7, 3, 5);
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath(); targetCtx.arc(-3, 2, 1.4, 0, Math.PI * 2); targetCtx.arc(1, 3, 1.4, 0, Math.PI * 2); targetCtx.arc(-1, 5, 1.2, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.arc(7, -7, 6, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.ellipse(3, -12, 2, 4.5, -0.3, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(9, -7, 1.5, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'cute_bee') {
    const pal = resolvePetPalette(variantId, '#facc15', '#0f172a', '#0f172a', t);
    const hover = Math.sin(t * 0.16) * 4 - 5;
    const wingFlap = Math.sin(t * 0.6) * 3;
    targetCtx.translate(0, hover);
    targetCtx.fillStyle = 'rgba(224, 242, 254, 0.85)';
    targetCtx.beginPath(); targetCtx.ellipse(-2, -8 + wingFlap * 0.4, 4.5, 6, -0.3, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#0f172a'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.ellipse(0, 0, 9.5, 7.5, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.s;
    targetCtx.fillRect(-4, -6.5, 2.5, 13); targetCtx.fillRect(1, -6.5, 2.5, 13);
    targetCtx.fillStyle = '#ffffff';
    targetCtx.beginPath(); targetCtx.arc(6.5, -1.5, 2, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(7, -1.5, 1, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'cute_ladybug') {
    // #153 Ladybug emoji-style: glossy scarlet shell, black head + antennae, center seam & symmetrical black spots
    const pal = resolvePetPalette(variantId, '#ef4444', '#090d16', '#ffffff', t);
    const scuttle = Math.sin(t * 0.22) * 2;
    targetCtx.translate(scuttle, -1);
    targetCtx.strokeStyle = '#090d16'; targetCtx.lineWidth = 1.4;
    // Little legs
    [-5, 0, 5].forEach(lx => {
      targetCtx.beginPath(); targetCtx.moveTo(lx, 5); targetCtx.lineTo(lx - 1.5, 9); targetCtx.stroke();
    });
    // Black head & curved antennae
    targetCtx.fillStyle = '#090d16';
    targetCtx.beginPath(); targetCtx.arc(8.5, 0, 4.5, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.beginPath();
    targetCtx.moveTo(11, -3); targetCtx.quadraticCurveTo(14, -7, 16, -6);
    targetCtx.moveTo(11, 2);  targetCtx.quadraticCurveTo(14, 5, 16, 4);
    targetCtx.stroke();
    // Red oval shell + center seam + symmetrical spots
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.ellipse(-1, 0, 9.5, 8.2, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.moveTo(-10.5, 0); targetCtx.lineTo(7.5, 0); targetCtx.stroke();
    targetCtx.fillStyle = '#090d16';
    [[-5, -3.5, 1.8], [1.5, -4, 1.9], [-5, 3.5, 1.8], [1.5, 4, 1.9], [-2, -1.6, 1.3], [-2, 1.6, 1.3]].forEach(([sx, sy, sr]) => {
      targetCtx.beginPath(); targetCtx.arc(sx, sy, sr, 0, Math.PI * 2); targetCtx.fill();
    });

  } else if (petId === 'strawberry_ele') {
    const pal = resolvePetPalette(variantId, '#fb7185', '#4ade80', '#0f172a', t);
    const step = Math.sin(t * 0.15) * 2;
    targetCtx.translate(0, -Math.abs(step));
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#881337'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.ellipse(-2, 2, 10, 8, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillRect(-8, 6, 4, 4); targetCtx.fillRect(2, 6, 4, 4);
    targetCtx.beginPath(); targetCtx.arc(7, -3, 6.5, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.ellipse(3, -3, 3.5, 5.5, 0.2, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.strokeStyle = pal.p; targetCtx.lineWidth = 3.2; targetCtx.lineCap = 'round';
    targetCtx.beginPath(); targetCtx.moveTo(12, -2); targetCtx.quadraticCurveTo(17, -2, 16, -7); targetCtx.stroke();
    targetCtx.fillStyle = '#fef08a';
    targetCtx.fillRect(-4, 0, 1.5, 1.5); targetCtx.fillRect(0, 3, 1.5, 1.5); targetCtx.fillRect(-6, 4, 1.5, 1.5);
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath(); targetCtx.moveTo(3, -9); targetCtx.lineTo(7, -13); targetCtx.lineTo(11, -9); targetCtx.closePath(); targetCtx.fill();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(9, -4.5, 1.3, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'baby_slime') {
    const pal = resolvePetPalette(variantId, '#4ade80', '#bbf7d0', '#0f172a', t);
    const hop = Math.abs(Math.sin(t * 0.14)) * -8;
    const squish = Math.sin(t * 0.14) * 1.5;
    targetCtx.translate(0, hop);
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#0f172a'; targetCtx.lineWidth = 1.5;
    targetCtx.beginPath();
    targetCtx.moveTo(-11 - squish, 9);
    targetCtx.quadraticCurveTo(-11, -9 + squish, 0, -9 + squish);
    targetCtx.quadraticCurveTo(11, -9 + squish, 11 + squish, 9);
    targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath(); targetCtx.arc(-4, -3, 2, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.e;
    targetCtx.fillRect(-4, 1, 2.2, 2.5); targetCtx.fillRect(3, 1, 2.2, 2.5);

  } else if (petId === 'turtle') {
    const pal = resolvePetPalette(variantId, '#15803d', '#86efac', '#0f172a', t);
    targetCtx.fillStyle = pal.s; targetCtx.strokeStyle = '#052e16'; targetCtx.lineWidth = 1.4;
    targetCtx.fillRect(-8, 5, 4, 4); targetCtx.fillRect(4, 5, 4, 4);
    targetCtx.beginPath(); targetCtx.arc(11, 2, 4, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.arc(-1, 5, 10, Math.PI, 0); targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.e;
    targetCtx.fillRect(12, 0.5, 1.5, 1.5);

  } else if (petId === 'penguin') {
    const pal = resolvePetPalette(variantId, '#0f172a', '#f8fafc', '#0f172a', t);
    targetCtx.rotate(Math.sin(t * 0.18) * 0.14);
    targetCtx.fillStyle = '#f59e0b';
    targetCtx.fillRect(-6, 8, 4.5, 2.5); targetCtx.fillRect(1.5, 8, 4.5, 2.5);
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.ellipse(0, -1, 8.5, 11, 0, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath(); targetCtx.ellipse(1, 0, 5.5, 8, 0, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#f59e0b';
    targetCtx.beginPath(); targetCtx.moveTo(6, -5); targetCtx.lineTo(11, -3.5); targetCtx.lineTo(6, -2); targetCtx.closePath(); targetCtx.fill();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(3, -6, 1.4, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'spork_buddy') {
    targetCtx.rotate(Math.sin(t * 0.16) * 0.18);
    targetCtx.fillStyle = '#38bdf8';
    targetCtx.beginPath(); targetCtx.ellipse(0, 8, 8, 3.5, 0, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.strokeStyle = '#ef4444'; targetCtx.lineWidth = 2;
    targetCtx.beginPath(); targetCtx.moveTo(-10, -2); targetCtx.lineTo(10, -2); targetCtx.stroke();
    targetCtx.fillStyle = '#f8fafc'; targetCtx.strokeStyle = '#94a3b8'; targetCtx.lineWidth = 1.2;
    targetCtx.fillRect(-2, -4, 4, 11);
    targetCtx.beginPath();
    targetCtx.moveTo(-5, -15); targetCtx.lineTo(-3, -11); targetCtx.lineTo(-1, -15);
    targetCtx.lineTo(1, -11); targetCtx.lineTo(3, -15); targetCtx.lineTo(5, -11);
    targetCtx.lineTo(5, -4); targetCtx.lineTo(-5, -4);
    targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#ef4444'; targetCtx.fillRect(-4, -10.5, 8, 1.5);
    targetCtx.fillStyle = '#0f172a';
    targetCtx.beginPath(); targetCtx.arc(-2.2, -8, 1.5, 0, Math.PI * 2); targetCtx.arc(2.4, -7.5, 1.1, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'rubber_chicken') {
    const pal = resolvePetPalette(variantId, '#facc15', '#ef4444', '#0f172a', t);
    const squawk = Math.abs(Math.sin(t * 0.22));
    targetCtx.translate(0, -squawk * 5);
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#713f12'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.ellipse(0, 2, 6, 8, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillRect(-2, -10, 4, 7);
    targetCtx.beginPath(); targetCtx.arc(0, -12, 5, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath(); targetCtx.arc(0, -17.5, 2.5, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#f97316';
    targetCtx.beginPath(); targetCtx.ellipse(5, -11, 4, 2 + squawk * 2.2, 0, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#ffffff';
    targetCtx.beginPath(); targetCtx.arc(1.5, -13, 2.2, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(2, -13, 1, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'baby_golem') {
    const pal = resolvePetPalette(variantId, '#94a3b8', '#475569', '#f472b6', t);
    targetCtx.translate(0, Math.sin(t * 0.12) * 2);
    targetCtx.fillStyle = pal.s; targetCtx.strokeStyle = '#0f172a'; targetCtx.lineWidth = 1.5;
    targetCtx.fillRect(-7, 4, 5, 6); targetCtx.fillRect(2, 4, 5, 6);
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.roundRect(-9, -7, 18, 12, 3); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillRect(-13, -5, 4, 10); targetCtx.fillRect(9, -5, 4, 10);
    targetCtx.beginPath(); targetCtx.roundRect(-6, -15, 12, 8, 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.e;
    targetCtx.fillRect(-3.5, -12, 2.5, 2.5); targetCtx.fillRect(1, -12, 2.5, 2.5);

  } else if (petId === 'yellow_guy') {
    const pal = resolvePetPalette(variantId, '#facc15', '#2563eb', '#0f172a', t);
    targetCtx.translate(0, Math.abs(Math.sin(t * 0.18)) * -6);
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#422006'; targetCtx.lineWidth = 1.5;
    targetCtx.beginPath(); targetCtx.roundRect(-7, -11, 14, 19, 7); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath(); targetCtx.roundRect(-7, 0, 14, 8, [0, 0, 6, 6]); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#1e293b'; targetCtx.fillRect(-7, -6, 14, 2.5);
    targetCtx.fillStyle = '#cbd5e1';
    targetCtx.beginPath(); targetCtx.arc(0, -5, 4.5, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#ffffff';
    targetCtx.beginPath(); targetCtx.arc(0, -5, 3.2, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(0.5, -5, 1.4, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'skunk') {
    const pal = resolvePetPalette(variantId, '#090d16', '#ffffff', '#0f172a', t);
    const waddle = Math.abs(Math.sin(t * 0.16)) * -4;
    const tailSway = Math.sin(t * 0.14) * 3.5;
    targetCtx.translate(0, waddle);

    // Big fluffy arching skunk tail with thick white center plume
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#334155'; targetCtx.lineWidth = 1.3;
    targetCtx.beginPath();
    targetCtx.moveTo(-7, 4);
    targetCtx.bezierCurveTo(-18, 2, -20 + tailSway, -14, -10 + tailSway, -17);
    targetCtx.bezierCurveTo(-3 + tailSway, -18, -3, -5, -6, 2);
    targetCtx.closePath();
    targetCtx.fill(); targetCtx.stroke();

    // Thick white stripe running up the fluffy tail
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath();
    targetCtx.moveTo(-8, 1);
    targetCtx.bezierCurveTo(-15, -2, -16 + tailSway, -12, -10 + tailSway, -15);
    targetCtx.bezierCurveTo(-6 + tailSway, -14, -6, -4, -7, 1);
    targetCtx.closePath();
    targetCtx.fill();

    // Low-slung skunk body & stubby paws
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.roundRect(-9, -1, 18, 10, 5); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillRect(-7, 7, 3.5, 4); targetCtx.fillRect(4, 7, 3.5, 4);

    // White dorsal stripe along back
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath(); targetCtx.ellipse(-1, -1.2, 8.5, 2.2, -0.05, 0, Math.PI * 2); targetCtx.fill();

    // Pointed skunk head, white forehead blaze, rounded ears & pink nose
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath();
    targetCtx.arc(7, -5, 6.2, 0, Math.PI * 2);
    targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath();
    targetCtx.moveTo(10, -7); targetCtx.lineTo(15.5, -4.5); targetCtx.lineTo(10, -2);
    targetCtx.closePath(); targetCtx.fill();

    // White stripe from nose/forehead over crown
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath();
    targetCtx.moveTo(14.5, -5);
    targetCtx.quadraticCurveTo(9, -10.5, 3, -9.5);
    targetCtx.quadraticCurveTo(8, -7, 14.5, -5);
    targetCtx.closePath(); targetCtx.fill();

    // Cute ear, eye & pink nose tip
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.arc(4, -9.5, 2.4, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#ffffff';
    targetCtx.beginPath(); targetCtx.arc(9.5, -5.5, 1.5, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#f472b6';
    targetCtx.beginPath(); targetCtx.arc(15.5, -4.5, 1.4, 0, Math.PI * 2); targetCtx.fill();
    } else if (petId === 'scrat') {
    // Ice Age Scrat forever chasing a constantly rolling acorn right in front of him!
    const pal = resolvePetPalette(variantId, '#c27838', '#9a5b25', '#ffffff', t);
    const scramble = Math.sin(t * 0.42);
    const hop = Math.abs(Math.sin(t * 0.28)) * -4.5;
    const acornRoll = t * 0.26;
    const acornBob = Math.abs(Math.sin(t * 0.34)) * -2.2;

    // 1. Constantly rolling acorn just in front of Scrat (x = +19)
    targetCtx.save();
    targetCtx.translate(19 + Math.sin(t * 0.12) * 2.5, 4 + acornBob);
    targetCtx.rotate(acornRoll);
    // Acorn nut body
    targetCtx.fillStyle = '#d97706';
    targetCtx.strokeStyle = '#451a03';
    targetCtx.lineWidth = 1.2;
    targetCtx.beginPath();
    targetCtx.ellipse(0, 1, 5.2, 6.2, 0, 0, Math.PI * 2);
    targetCtx.fill(); targetCtx.stroke();
    // Textured acorn cap & stem
    targetCtx.fillStyle = '#78350f';
    targetCtx.beginPath();
    targetCtx.ellipse(0, -3.5, 5.8, 3.2, 0, Math.PI, 0);
    targetCtx.closePath();
    targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillRect(-1, -7.8, 2, 2.5);
    targetCtx.restore();

    // 2. Scrat scrambling after the acorn
    targetCtx.save();
    targetCtx.translate(-2, hop);

    // Huge bushy grey-brown squirrel tail curving up behind
    targetCtx.fillStyle = pal.s;
    targetCtx.strokeStyle = '#334155';
    targetCtx.lineWidth = 1.3;
    targetCtx.beginPath();
    targetCtx.moveTo(-7, 3);
    targetCtx.bezierCurveTo(-19, 2, -23, -15, -13, -20);
    targetCtx.bezierCurveTo(-6, -22, -5, -11, -10, -10);
    targetCtx.bezierCurveTo(-12, -5, -7, -1, -5, 2);
    targetCtx.closePath();
    targetCtx.fill(); targetCtx.stroke();

    // Scrambling hind & front legs
    targetCtx.strokeStyle = '#78350f';
    targetCtx.lineWidth = 2.4;
    targetCtx.lineCap = 'round';
    targetCtx.beginPath();
    targetCtx.moveTo(-4, 5); targetCtx.lineTo(-7 - scramble * 3.5, 11);
    targetCtx.moveTo(2, 5);  targetCtx.lineTo(5 + scramble * 3.5, 11);
    targetCtx.moveTo(5, 0);  targetCtx.lineTo(11 + scramble * 2.5, 2);
    targetCtx.stroke();

    // Lean golden-brown fur body & cream belly
    targetCtx.fillStyle = pal.p;
    targetCtx.strokeStyle = '#451a03';
    targetCtx.lineWidth = 1.3;
    targetCtx.beginPath();
    targetCtx.ellipse(-1, 2, 7.5, 5.2, -0.25, 0, Math.PI * 2);
    targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#fef3c7';
    targetCtx.beginPath();
    targetCtx.ellipse(0, 3.5, 5.2, 2.8, -0.2, 0, Math.PI * 2);
    targetCtx.fill();

    // Long pointed snout & dark button nose
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath();
    targetCtx.moveTo(3, -6);
    targetCtx.lineTo(15, -5);
    targetCtx.quadraticCurveTo(16.5, -3.5, 14.5, -2.2);
    targetCtx.lineTo(4, -1.5);
    targetCtx.closePath();
    targetCtx.fill(); targetCtx.stroke();

    targetCtx.fillStyle = '#1c1917';
    targetCtx.beginPath();
    targetCtx.arc(15.3, -4.3, 1.7, 0, Math.PI * 2);
    targetCtx.fill();

    // Twin prominent white saber-tooth fangs!
    targetCtx.fillStyle = '#ffffff';
    targetCtx.strokeStyle = '#334155';
    targetCtx.lineWidth = 0.9;
    targetCtx.beginPath();
    targetCtx.moveTo(10.5, -2.2); targetCtx.lineTo(11.3, 3.2); targetCtx.lineTo(12.6, -2.2);
    targetCtx.moveTo(12.8, -2.2); targetCtx.lineTo(13.6, 2.8); targetCtx.lineTo(14.6, -2.2);
    targetCtx.fill(); targetCtx.stroke();

    // Huge expressive bulging eyes!
    targetCtx.fillStyle = '#ffffff';
    targetCtx.strokeStyle = '#1c1917';
    targetCtx.lineWidth = 1.2;
    targetCtx.beginPath();
    targetCtx.arc(5.5, -6.5, 3.6, 0, Math.PI * 2);
    targetCtx.arc(9.2, -6.2, 3.3, 0, Math.PI * 2);
    targetCtx.fill(); targetCtx.stroke();

    targetCtx.fillStyle = '#78350f';
    targetCtx.beginPath();
    targetCtx.arc(6.6, -6.3, 1.5, 0, Math.PI * 2);
    targetCtx.arc(10.2, -6.0, 1.4, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.fillStyle = '#090d16';
    targetCtx.beginPath();
    targetCtx.arc(6.8, -6.3, 0.8, 0, Math.PI * 2);
    targetCtx.arc(10.4, -6.0, 0.8, 0, Math.PI * 2);
    targetCtx.fill();

    targetCtx.restore();
  } else if (petId === 'skull') {
    const pal = resolvePetPalette(variantId, '#f8fafc', '#334155', '#22d3ee', t);
    const hover = Math.sin(t * 0.1) * 4 - 6;
    const jawChatter = Math.abs(Math.sin(t * 0.25)) * 2;
    targetCtx.translate(0, hover);
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = pal.s; targetCtx.lineWidth = 1.5;
    targetCtx.beginPath(); targetCtx.arc(0, -4, 8.5, Math.PI * 0.85, Math.PI * 2.15); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillRect(-4.5, 2 + jawChatter, 9, 4);
    targetCtx.strokeRect(-4.5, 2 + jawChatter, 9, 4);
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(-3, -4, 2.2, 0, Math.PI * 2); targetCtx.arc(4, -4, 2.2, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'duckling') {
    // #145 Classic Yellow Rubber Duck
    const pal = resolvePetPalette(variantId, '#facc15', '#f97316', '#0f172a', t);
    const bob = Math.abs(Math.sin(t * 0.18)) * -5;
    targetCtx.translate(0, bob);
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#713f12'; targetCtx.lineWidth = 1.4;
    // Rounded rubber-duck body with upturned tail tip
    targetCtx.beginPath();
    targetCtx.moveTo(-11, 1);
    targetCtx.quadraticCurveTo(-13, 9, -2, 9);
    targetCtx.quadraticCurveTo(9, 9, 9, 2);
    targetCtx.quadraticCurveTo(9, -3, 2, -3);
    targetCtx.quadraticCurveTo(-7, -3, -11, 1);
    targetCtx.closePath();
    targetCtx.fill(); targetCtx.stroke();
    // Wing curve on side
    targetCtx.beginPath(); targetCtx.arc(-1, 3, 4.5, 0.2, Math.PI * 1.1); targetCtx.stroke();
    // Round duck head & bright orange duck bill
    targetCtx.beginPath(); targetCtx.arc(5, -6, 6.2, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath(); targetCtx.ellipse(11.5, -5, 4.2, 2.2, 0.1, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(7, -7.2, 1.5, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'frog') {
    // #147 Frog Emoji 🐸: wide green face with two big bulging eyes on top of head!
    const pal = resolvePetPalette(variantId, '#22c55e', '#bef264', '#0f172a', t);
    const hop = Math.abs(Math.sin(t * 0.17)) * -8;
    targetCtx.translate(0, hop);
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#14532d'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.ellipse(0, 3, 10, 7, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath(); targetCtx.ellipse(1, 4.5, 7, 4, 0, 0, Math.PI); targetCtx.fill();
    // Two big raised bulging eye domes on top of head
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.arc(-4.5, -5.5, 4.2, 0, Math.PI * 2); targetCtx.arc(4.5, -5.5, 4.2, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#ffffff';
    targetCtx.beginPath(); targetCtx.arc(-4.5, -5.5, 2.8, 0, Math.PI * 2); targetCtx.arc(4.5, -5.5, 2.8, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(-4.2, -5.5, 1.4, 0, Math.PI * 2); targetCtx.arc(4.8, -5.5, 1.4, 0, Math.PI * 2); targetCtx.fill();
    // Wide happy frog smile
    targetCtx.strokeStyle = '#14532d'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.arc(0.5, 1.5, 5.5, 0.12 * Math.PI, 0.88 * Math.PI); targetCtx.stroke();

  } else if (petId === 'otter') {
    // #155 Otter: sleek brown river otter with cream chest/muzzle & holding a smooth grey river pebble!
    const pal = resolvePetPalette(variantId, '#78350f', '#fef3c7', '#0f172a', t);
    const bob = Math.abs(Math.sin(t * 0.16)) * -4;
    targetCtx.translate(0, bob);
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#291205'; targetCtx.lineWidth = 1.4;
    // Thick tapered otter rudder tail
    targetCtx.beginPath();
    targetCtx.moveTo(-7, 5); targetCtx.quadraticCurveTo(-18, 4, -19, 9); targetCtx.quadraticCurveTo(-12, 11, -6, 8);
    targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    // Upright sleek otter torso & cream belly
    targetCtx.beginPath(); targetCtx.ellipse(0, 2, 7.5, 9, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath(); targetCtx.ellipse(1.5, 3, 4.8, 6.5, 0, 0, Math.PI * 2); targetCtx.fill();
    // Round otter head, small side ears & creamy muzzle
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.arc(1, -8, 6.5, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.arc(-4.5, -11, 2.0, 0, Math.PI * 2); targetCtx.arc(6.5, -11, 2.0, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath(); targetCtx.ellipse(2.5, -6.5, 4.2, 2.8, 0, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(-1, -9, 1.3, 0, Math.PI * 2); targetCtx.arc(4.5, -9, 1.3, 0, Math.PI * 2); targetCtx.arc(2.5, -7.2, 1.4, 0, Math.PI * 2); targetCtx.fill();
    // Smooth grey river pebble held in paws!
    targetCtx.fillStyle = '#94a3b8'; targetCtx.strokeStyle = '#334155'; targetCtx.lineWidth = 1.2;
    targetCtx.beginPath(); targetCtx.ellipse(4.5, 2.5, 3.6, 2.6, -0.2, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();

  } else if (petId === 'squirrel') {
    // #157 Squirrel Emoji 🐿️: upright woodland squirrel with huge curled fluffy tail holding a nut!
    const pal = resolvePetPalette(variantId, '#b45309', '#fde68a', '#0f172a', t);
    const hop = Math.abs(Math.sin(t * 0.18)) * -6;
    targetCtx.translate(0, hop);
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#451a03'; targetCtx.lineWidth = 1.4;
    // Huge curled S-shaped fluffy squirrel tail
    targetCtx.beginPath();
    targetCtx.moveTo(-5, 6);
    targetCtx.bezierCurveTo(-18, 7, -21, -13, -10, -16);
    targetCtx.bezierCurveTo(-3, -17, -3, -7, -8, -6);
    targetCtx.bezierCurveTo(-10, -2, -5, 1, -4, 5);
    targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    // Upright body, cream belly, head & pointed ear
    targetCtx.beginPath(); targetCtx.ellipse(1, 3, 6.2, 7.5, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath(); targetCtx.ellipse(3, 3.5, 3.4, 5.2, 0, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.arc(3, -6.5, 5.6, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.ellipse(0.5, -12, 2.0, 3.8, -0.2, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    // Tiny acorn held in paws
    targetCtx.fillStyle = '#d97706';
    targetCtx.beginPath(); targetCtx.arc(8, 2, 2.8, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(5, -7.2, 1.4, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'raccoon') {
    // #159 Raccoon: authentic silver-grey fur, black bandit mask with white trim & striped ringed tail!
    const pal = resolvePetPalette(variantId, '#64748b', '#0f172a', '#0f172a', t);
    const hop = Math.abs(Math.sin(t * 0.16)) * -5;
    targetCtx.translate(0, hop);
    // Ringed black-and-grey bushy tail
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#090d16'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.ellipse(-11, 0, 4.5, 8, -0.55, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.strokeStyle = '#090d16'; targetCtx.lineWidth = 2.4;
    targetCtx.beginPath(); targetCtx.moveTo(-14, -4); targetCtx.lineTo(-8, -2); targetCtx.moveTo(-15, 0); targetCtx.lineTo(-9, 2); targetCtx.stroke();
    // Grey torso & dark paws
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#090d16'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.roundRect(-8, -1, 16, 10, 5); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#090d16';
    targetCtx.fillRect(-6, 7, 3.5, 3.5); targetCtx.fillRect(3, 7, 3.5, 3.5);
    // Head + white-rimmed ears
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.arc(5, -6, 6.8, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.arc(1, -11.5, 2.4, 0, Math.PI * 2); targetCtx.arc(9, -11.5, 2.4, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    // White face trim + black bandit eye mask!
    targetCtx.fillStyle = '#f8fafc';
    targetCtx.beginPath(); targetCtx.ellipse(6, -5.5, 5.2, 3.6, 0, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#090d16';
    targetCtx.beginPath(); targetCtx.ellipse(6, -6.5, 4.8, 2.1, 0, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#ffffff';
    targetCtx.beginPath(); targetCtx.arc(4.2, -6.5, 1.1, 0, Math.PI * 2); targetCtx.arc(8.2, -6.5, 1.1, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'red_panda') {
    // #160 Red Panda: vibrant rust-orange fur, crisp white cheek/eyebrow/muzzle markings & ringed tail!
    const pal = resolvePetPalette(variantId, '#ea580c', '#7c2d12', '#0f172a', t);
    const hop = Math.abs(Math.sin(t * 0.17)) * -6;
    targetCtx.translate(0, hop);
    // Thick rust & dark-auburn ringed tail
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#431407'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.ellipse(-11, 1, 5, 8.5, -0.5, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.strokeStyle = pal.s; targetCtx.lineWidth = 2.4;
    targetCtx.beginPath(); targetCtx.moveTo(-14, -3); targetCtx.lineTo(-8, -1); targetCtx.moveTo(-15, 2); targetCtx.lineTo(-9, 4); targetCtx.stroke();
    // Rust torso & dark paws
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#431407'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.roundRect(-8, -1, 16, 10, 5); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#1c1917';
    targetCtx.fillRect(-6, 7, 3.5, 3.5); targetCtx.fillRect(3, 7, 3.5, 3.5);
    // Pointed white-rimmed ears & round head
    targetCtx.fillStyle = '#ffffff';
    targetCtx.beginPath(); targetCtx.arc(0.5, -11.5, 2.8, 0, Math.PI * 2); targetCtx.arc(9.5, -11.5, 2.8, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.arc(5, -6, 7, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    // Crisp white cheek patches, white eyebrows & white muzzle!
    targetCtx.fillStyle = '#ffffff';
    targetCtx.beginPath();
    targetCtx.arc(2, -4.5, 2.2, 0, Math.PI * 2);
    targetCtx.arc(8.5, -4.5, 2.2, 0, Math.PI * 2);
    targetCtx.ellipse(5.5, -3.8, 2.8, 2.0, 0, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.fillRect(2.5, -9, 2, 1.3); targetCtx.fillRect(6.5, -9, 2, 1.3);
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(3.5, -6.8, 1.3, 0, Math.PI * 2); targetCtx.arc(7.5, -6.8, 1.3, 0, Math.PI * 2); targetCtx.arc(5.5, -4.4, 1.3, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'axolotl') {
    // #161 Pink Axolotl with 3 prominent feathery external gill antennae on EACH side (6 total)!
    const pal = resolvePetPalette(variantId, '#f472b6', '#e11d48', '#0f172a', t);
    const hop = Math.abs(Math.sin(t * 0.16)) * -5;
    const gillWave = Math.sin(t * 0.18) * 1.4;
    targetCtx.translate(0, hop);
    // Finned aquatic tail
    targetCtx.fillStyle = '#fbcfe8'; targetCtx.strokeStyle = '#9d174d'; targetCtx.lineWidth = 1.3;
    targetCtx.beginPath(); targetCtx.ellipse(-10, 2, 6, 4.2, -0.2, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    // Body & head
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.roundRect(-8, -1, 16, 10, 5); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.arc(4, -6, 7, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    // 3 feathery gill stalks on left & 3 on right (6 total!)
    targetCtx.strokeStyle = pal.s; targetCtx.lineWidth = 2.2; targetCtx.lineCap = 'round';
    [-11, -8, -5].forEach((gy, idx) => {
      targetCtx.beginPath(); targetCtx.moveTo(-2, gy + 2); targetCtx.lineTo(-8 - idx * 0.5, gy - 1 + gillWave); targetCtx.stroke();
      targetCtx.beginPath(); targetCtx.moveTo(10, gy + 2); targetCtx.lineTo(16 + idx * 0.5, gy - 1 - gillWave); targetCtx.stroke();
    });
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(2.5, -6.5, 1.4, 0, Math.PI * 2); targetCtx.arc(7.5, -6.5, 1.4, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.strokeStyle = '#9d174d'; targetCtx.lineWidth = 1.3;
    targetCtx.beginPath(); targetCtx.arc(5, -4.5, 2.4, 0.1, Math.PI - 0.1); targetCtx.stroke();

  } else if (petId === 'sloth') {
    // #163 Sloth: shaggy brown fur, pale cream face disc, dark eye-patches & curved claws!
    const pal = resolvePetPalette(variantId, '#854d0e', '#fef3c7', '#0f172a', t);
    const sway = Math.sin(t * 0.10) * 2;
    targetCtx.translate(sway, 0);
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#422006'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.roundRect(-8, -2, 16, 11, 5); targetCtx.fill(); targetCtx.stroke();
    // Long curved sloth claws on paws
    targetCtx.strokeStyle = '#e2e8f0'; targetCtx.lineWidth = 1.5;
    targetCtx.beginPath(); targetCtx.arc(9, 4, 3, -0.5, 1.2); targetCtx.stroke();
    // Round head + pale cream face disc
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#422006'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.arc(3, -6, 7.2, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath(); targetCtx.ellipse(4, -5.5, 5.4, 4.6, 0, 0, Math.PI * 2); targetCtx.fill();
    // Signature dark brown sloth eye patches!
    targetCtx.fillStyle = '#451a03';
    targetCtx.beginPath();
    targetCtx.ellipse(1.5, -6.2, 2.2, 1.4, -0.35, 0, Math.PI * 2);
    targetCtx.ellipse(6.8, -6.2, 2.2, 1.4, 0.35, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.fillStyle = '#ffffff';
    targetCtx.beginPath(); targetCtx.arc(1.8, -6.2, 0.9, 0, Math.PI * 2); targetCtx.arc(6.5, -6.2, 0.9, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#0f172a';
    targetCtx.beginPath(); targetCtx.arc(4.2, -4.5, 1.3, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'barn_owl') {
    // #164 Snowy Barn Owl: proper perched bird silhouette with folded wings, talons, heart-shaped white facial disc & hooked beak!
    const pal = resolvePetPalette(variantId, '#f8fafc', '#cbd5e1', '#0f172a', t);
    const bob = Math.sin(t * 0.14) * 1.5;
    targetCtx.translate(0, bob);
    // Little orange bird talons
    targetCtx.strokeStyle = '#f59e0b'; targetCtx.lineWidth = 1.8;
    targetCtx.beginPath(); targetCtx.moveTo(-3, 8); targetCtx.lineTo(-3, 11); targetCtx.moveTo(3, 8); targetCtx.lineTo(3, 11); targetCtx.stroke();
    // Plump oval owl body & folded wings
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#475569'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.ellipse(0, 1, 8.5, 9.5, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath();
    targetCtx.ellipse(-7, 1, 3.2, 7.5, 0.18, 0, Math.PI * 2);
    targetCtx.ellipse(7, 1, 3.2, 7.5, -0.18, 0, Math.PI * 2);
    targetCtx.fill(); targetCtx.stroke();
    // Owl head & heart-shaped white facial disc
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.arc(0, -8, 7.2, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.strokeStyle = '#94a3b8'; targetCtx.lineWidth = 1.3;
    targetCtx.beginPath();
    targetCtx.arc(-2.6, -8, 3.2, 0.3, Math.PI * 1.6);
    targetCtx.arc(2.6, -8, 3.2, -Math.PI * 0.6, Math.PI - 0.3);
    targetCtx.stroke();
    // Dark owl eyes & hooked golden beak
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(-2.6, -8.2, 1.5, 0, Math.PI * 2); targetCtx.arc(2.6, -8.2, 1.5, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#f59e0b';
    targetCtx.beginPath(); targetCtx.moveTo(-1.5, -6.5); targetCtx.lineTo(1.5, -6.5); targetCtx.lineTo(0, -3.8); targetCtx.closePath(); targetCtx.fill();

  } else if (petId === 'shark_pup') {
    // #165 Shark Emoji 🦈: sleek slate-blue shark body, tall dorsal fin, tail fluke, white belly, gill slits & toothy grin!
    const pal = resolvePetPalette(variantId, '#38bdf8', '#f8fafc', '#0f172a', t);
    const swim = Math.sin(t * 0.18) * 3 - 2;
    targetCtx.translate(0, swim);
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#0c4a6e'; targetCtx.lineWidth = 1.4;
    // Tall dorsal fin on top
    targetCtx.beginPath(); targetCtx.moveTo(-2, -4); targetCtx.lineTo(-5, -13); targetCtx.lineTo(3, -4); targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    // Tail fluke
    targetCtx.beginPath(); targetCtx.moveTo(-10, 1); targetCtx.lineTo(-17, -6); targetCtx.lineTo(-14, 1); targetCtx.lineTo(-17, 7); targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    // Torpedo shark body + white underbelly
    targetCtx.beginPath(); targetCtx.ellipse(1, 1, 12.5, 6.2, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath(); targetCtx.ellipse(2, 3.2, 10, 3.2, 0, 0, Math.PI); targetCtx.fill();
    // Pectoral fin, gill slits, eye & toothy grin
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.moveTo(0, 3); targetCtx.lineTo(-4, 9); targetCtx.lineTo(3, 4); targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    targetCtx.strokeStyle = '#0c4a6e'; targetCtx.lineWidth = 1.1;
    [-2, 0].forEach(gx => { targetCtx.beginPath(); targetCtx.moveTo(gx, -1); targetCtx.lineTo(gx, 2.5); targetCtx.stroke(); });
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(8, -1.2, 1.4, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.strokeStyle = '#090d16'; targetCtx.beginPath(); targetCtx.moveTo(6, 2.5); targetCtx.lineTo(12, 1.8); targetCtx.stroke();

  } else if (petId === 'octopus') {
    // #166 Octopus Emoji 🐙: big round bulbous head dome, cute eyes & smile, and 6 splayed curling tentacles!
    const pal = resolvePetPalette(variantId, '#ec4899', '#fbcfe8', '#0f172a', t);
    const bob = Math.sin(t * 0.16) * 3 - 3;
    const wiggle = Math.sin(t * 0.22) * 1.8;
    targetCtx.translate(0, bob);
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#831843'; targetCtx.lineWidth = 1.4;
    // Splayed curling tentacles below head
    [-9, -5.5, -2, 2, 5.5, 9].forEach((tx, idx) => {
      const dir = tx < 0 ? -1 : 1;
      targetCtx.beginPath();
      targetCtx.moveTo(tx - 1.6, 3);
      targetCtx.quadraticCurveTo(tx + dir * 3, 8 + (idx % 2) * wiggle, tx + dir * 5, 11);
      targetCtx.lineTo(tx + dir * 2, 11.5);
      targetCtx.quadraticCurveTo(tx + dir * 1, 7, tx + 1.6, 3);
      targetCtx.closePath();
      targetCtx.fill(); targetCtx.stroke();
    });
    // Big round bulbous octopus head dome
    targetCtx.beginPath(); targetCtx.arc(0, -3, 9.2, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(-3.2, -3, 1.6, 0, Math.PI * 2); targetCtx.arc(3.2, -3, 1.6, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.strokeStyle = '#831843'; targetCtx.lineWidth = 1.3;
    targetCtx.beginPath(); targetCtx.arc(0, -0.5, 2.4, 0.1, Math.PI - 0.1); targetCtx.stroke();

  } else if (petId === 'mini_dragon') {
    // #184 Super Cute Chibi Baby Wyrmling (inspired by image_5.jpg!):
    // Big adorable head, glossy starry eyes, rosy cheeks, tiny curved horns, scalloped belly & cute bat wings!
    const pal = resolvePetPalette(variantId, '#6ee7b7', '#fbcfe8', '#0f172a', t);
    const hop = Math.abs(Math.sin(t * 0.16)) * -5;
    const wingFlap = Math.sin(t * 0.25) * 3;
    targetCtx.translate(0, hop);

    // Cute scalloped bat wings on both sides
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#065f46'; targetCtx.lineWidth = 1.3;
    targetCtx.beginPath();
    targetCtx.moveTo(-5, 0); targetCtx.quadraticCurveTo(-16, -7 + wingFlap, -18, 2 + wingFlap);
    targetCtx.quadraticCurveTo(-13, 1, -10, 4); targetCtx.quadraticCurveTo(-7, 2, -5, 4);
    targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath();
    targetCtx.moveTo(5, 0); targetCtx.quadraticCurveTo(16, -7 + wingFlap, 18, 2 + wingFlap);
    targetCtx.quadraticCurveTo(13, 1, 10, 4); targetCtx.quadraticCurveTo(7, 2, 5, 4);
    targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();

    // Chibi sitting dragon body, soft pink scalloped belly & stubby clawed paws
    targetCtx.beginPath(); targetCtx.roundRect(-6.5, -1, 13, 10, 5); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.s;
    targetCtx.beginPath(); targetCtx.ellipse(0, 4, 4.2, 4.8, 0, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.p;
    targetCtx.beginPath(); targetCtx.arc(-5.5, 8.5, 2.8, 0, Math.PI * 2); targetCtx.arc(5.5, 8.5, 2.8, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();

    // Big adorable chibi dragon head + pointy side ears + tiny curved cream horns!
    targetCtx.beginPath(); targetCtx.ellipse(0, -8, 8.5, 7.2, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    // Pointy dragon ears
    targetCtx.beginPath();
    targetCtx.moveTo(-7, -10); targetCtx.lineTo(-13, -12); targetCtx.lineTo(-8, -6);
    targetCtx.moveTo(7, -10);  targetCtx.lineTo(13, -12);  targetCtx.lineTo(8, -6);
    targetCtx.fill(); targetCtx.stroke();
    // Tiny curved cream horns
    targetCtx.fillStyle = '#fde68a';
    targetCtx.beginPath();
    targetCtx.moveTo(-4.5, -14); targetCtx.quadraticCurveTo(-6, -20, -2.5, -21); targetCtx.lineTo(-1.5, -14.5);
    targetCtx.moveTo(4.5, -14);  targetCtx.quadraticCurveTo(6, -20, 2.5, -21);   targetCtx.lineTo(1.5, -14.5);
    targetCtx.fill(); targetCtx.stroke();

    // Large glossy anime eyes, white eye shine, rosy blush & happy open mouth!
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(-3.5, -8.5, 2.1, 0, Math.PI * 2); targetCtx.arc(3.5, -8.5, 2.1, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#ffffff';
    targetCtx.beginPath(); targetCtx.arc(-4.1, -9.2, 0.85, 0, Math.PI * 2); targetCtx.arc(2.9, -9.2, 0.85, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = 'rgba(244, 114, 182, 0.55)';
    targetCtx.beginPath(); targetCtx.ellipse(-5.8, -6.2, 1.8, 1.0, 0, 0, Math.PI * 2); targetCtx.ellipse(5.8, -6.2, 1.8, 1.0, 0, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#fb7185';
    targetCtx.beginPath(); targetCtx.arc(0, -5.5, 2.0, 0, Math.PI); targetCtx.closePath(); targetCtx.fill();

  } else if (petId === 'ice_spiderling') {
    const pal = resolvePetPalette(variantId, '#bae6fd', '#38bdf8', '#0f172a', t);
    const hop = Math.abs(Math.sin(t * 0.18)) * -5;
    targetCtx.translate(0, hop);
    targetCtx.strokeStyle = pal.s; targetCtx.lineWidth = 2;
    [-1, 1].forEach(d => {
      [-4, 0, 4].forEach(lx => {
        targetCtx.beginPath(); targetCtx.moveTo(lx, 3); targetCtx.lineTo(lx + d * 8, -2); targetCtx.lineTo(lx + d * 11, 9); targetCtx.stroke();
      });
    });
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#0c4a6e'; targetCtx.lineWidth = 1.5;
    targetCtx.beginPath(); targetCtx.ellipse(0, 2, 10, 7.5, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(-3.5, 1, 1.8, 0, Math.PI * 2); targetCtx.arc(3.5, 1, 1.8, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#ffffff';
    targetCtx.beginPath(); targetCtx.arc(-3, 0.4, 0.7, 0, Math.PI * 2); targetCtx.arc(4, 0.4, 0.7, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'ember_gheist') {
    const pal = resolvePetPalette(variantId, '#292524', '#f97316', '#7f1d1d', t);
    const hover = Math.sin(t * 0.14) * 3 - 2;
    targetCtx.translate(0, hover);
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = pal.s; targetCtx.lineWidth = 1.5;
    targetCtx.beginPath();
    targetCtx.moveTo(0, -13); targetCtx.quadraticCurveTo(12, -4, 10, 9); targetCtx.lineTo(-10, 9); targetCtx.quadraticCurveTo(-12, -4, 0, -13);
    targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#fde047';
    targetCtx.beginPath(); targetCtx.arc(0, -3, 5.2, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(-2, -3.5, 1.2, 0, Math.PI * 2); targetCtx.arc(2, -3.5, 1.2, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'magma_salamander') {
    const pal = resolvePetPalette(variantId, '#1c1917', '#f97316', '#facc15', t);
    const hop = Math.abs(Math.sin(t * 0.16)) * -4;
    const wag = Math.sin(t * 0.25) * 4;
    targetCtx.translate(0, hop);
    targetCtx.strokeStyle = '#ea580c'; targetCtx.lineWidth = 3.5; targetCtx.lineCap = 'round';
    targetCtx.beginPath(); targetCtx.moveTo(-8, 4); targetCtx.quadraticCurveTo(-16, 2, -15, -4 + wag * 0.4); targetCtx.stroke();
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = pal.s; targetCtx.lineWidth = 1.5;
    targetCtx.beginPath(); targetCtx.roundRect(-9, -1, 18, 9, 4.5); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.arc(7, -4, 6, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(-3, 2, 1.6, 0, Math.PI * 2); targetCtx.arc(2, 3, 1.6, 0, Math.PI * 2); targetCtx.arc(9, -5, 1.4, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'honey_hornet') {
    const pal = resolvePetPalette(variantId, '#4ade80', '#090d16', '#090d16', t);
    const hover = Math.sin(t * 0.18) * 3 - 3;
    const wf = Math.sin(t * 0.8) * 3;
    targetCtx.translate(0, hover);
    targetCtx.fillStyle = 'rgba(220, 252, 231, 0.85)';
    targetCtx.beginPath(); targetCtx.ellipse(-2, -8 + wf * 0.3, 4.5, 6, -0.3, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#052e16'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.ellipse(0, 1, 9.5, 7, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.s;
    targetCtx.fillRect(-4, -5, 2.5, 12); targetCtx.fillRect(1, -5, 2.5, 12);
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(6.5, -1, 1.5, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'crystal_fox') {
    const pal = resolvePetPalette(variantId, '#e0f2fe', '#0284c7', '#0284c7', t);
    const hop = Math.abs(Math.sin(t * 0.17)) * -6;
    targetCtx.translate(0, hop);
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = pal.s; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.ellipse(-10, 1, 6, 4.5, -0.4, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.roundRect(-8, -1, 16, 9, 4.5); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.arc(6, -6, 6.2, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath();
    targetCtx.moveTo(2, -10); targetCtx.lineTo(1, -17); targetCtx.lineTo(6, -12);
    targetCtx.moveTo(7, -10); targetCtx.lineTo(10, -17); targetCtx.lineTo(11, -11);
    targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(8, -6.5, 1.5, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'frost_wisp') {
    const pal = resolvePetPalette(variantId, '#e0f2fe', '#38bdf8', '#0f172a', t);
    const hover = Math.sin(t * 0.14) * 3 - 2;
    const pulse = Math.sin(t * 0.15) * 2;
    targetCtx.translate(0, hover);
    targetCtx.fillStyle = 'rgba(56, 189, 248, 0.35)';
    targetCtx.beginPath(); targetCtx.arc(0, -1, 12 + pulse, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = pal.p; targetCtx.strokeStyle = '#0284c7'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.arc(0, -1, 8, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(-2.5, -1.5, 1.4, 0, Math.PI * 2); targetCtx.arc(2.5, -1.5, 1.4, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'amogus') {
    const hop = Math.abs(Math.sin(t * 0.22)) * -4.5;
    targetCtx.translate(0, hop);
    targetCtx.save();
    targetCtx.fillStyle = '#dcebfa'; targetCtx.strokeStyle = '#090d16'; targetCtx.lineWidth = 2.4;
    targetCtx.lineJoin = 'round'; targetCtx.lineCap = 'round';
    targetCtx.beginPath();
    targetCtx.moveTo(-15, 14); targetCtx.quadraticCurveTo(-18, 11, -13.5, 8.5); targetCtx.lineTo(-9, 8.5);
    targetCtx.lineTo(-7.5, -12); targetCtx.quadraticCurveTo(-4.5, -20, 4.5, -19.5); targetCtx.quadraticCurveTo(13, -18.5, 13, -6.5);
    targetCtx.lineTo(12, 9.5); targetCtx.quadraticCurveTo(15.5, 11.5, 14, 15); targetCtx.quadraticCurveTo(10.5, 17.5, 4.5, 16);
    targetCtx.lineTo(3.5, 7.5); targetCtx.quadraticCurveTo(0, 6, -3.5, 7.5); targetCtx.lineTo(-4.5, 15);
    targetCtx.quadraticCurveTo(-10.5, 16.5, -15, 14);
    targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#bae6fd'; targetCtx.beginPath(); targetCtx.ellipse(-2.2, -1.5, 2.8, 7.2, 0, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#6e7b85'; targetCtx.lineWidth = 2.0;
    targetCtx.beginPath(); targetCtx.ellipse(2.2, -9.5, 7.2, 4.4, -0.05, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#9dd2f5'; targetCtx.beginPath(); targetCtx.ellipse(2.6, -10.2, 5.9, 2.9, -0.05, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#f8fafc'; targetCtx.beginPath(); targetCtx.ellipse(4.2, -11.1, 2.8, 1.1, -0.1, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.restore();

  } else if (petId === 'amongus') {
    const bob = Math.sin(t * 0.14) * 2;
    targetCtx.translate(0, bob);
    targetCtx.save();
    targetCtx.lineJoin = 'round'; targetCtx.lineCap = 'round';
    targetCtx.fillStyle = '#d40000'; targetCtx.strokeStyle = '#090d16'; targetCtx.lineWidth = 2.4;
    targetCtx.beginPath();
    targetCtx.moveTo(-10, -9); targetCtx.quadraticCurveTo(-16, -7.5, -16, 2.5); targetCtx.lineTo(-16, 10);
    targetCtx.quadraticCurveTo(-16, 13.5, -10.5, 13.5); targetCtx.lineTo(-9, 13.5);
    targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#960000';
    targetCtx.beginPath(); targetCtx.moveTo(-14.8, 5); targetCtx.lineTo(-14.8, 10); targetCtx.quadraticCurveTo(-14.8, 12.2, -9.8, 12.2); targetCtx.lineTo(-9.5, 5); targetCtx.closePath(); targetCtx.fill();
    targetCtx.fillStyle = '#e80000'; targetCtx.strokeStyle = '#090d16'; targetCtx.lineWidth = 2.4;
    targetCtx.beginPath();
    targetCtx.moveTo(-10, 12.5); targetCtx.lineTo(-10, -6); targetCtx.quadraticCurveTo(-10, -19.5, 1.8, -19.5);
    targetCtx.quadraticCurveTo(13, -19.5, 13, -5); targetCtx.lineTo(13, 17.5); targetCtx.lineTo(4.5, 17.5);
    targetCtx.lineTo(4.5, 10.5); targetCtx.quadraticCurveTo(0, 9, -2.5, 10.5); targetCtx.lineTo(-2.5, 17.5); targetCtx.lineTo(-10, 17.5);
    targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#9e0000';
    targetCtx.beginPath();
    targetCtx.moveTo(-8.6, 5); targetCtx.quadraticCurveTo(3.5, 8.5, 11.8, 3.5); targetCtx.lineTo(11.8, 16.2);
    targetCtx.lineTo(5.8, 16.2); targetCtx.lineTo(5.8, 9.5); targetCtx.quadraticCurveTo(0, 7.8, -3.8, 9.5);
    targetCtx.lineTo(-3.8, 16.2); targetCtx.lineTo(-8.6, 16.2);
    targetCtx.closePath(); targetCtx.fill();
    targetCtx.fillStyle = '#182228'; targetCtx.strokeStyle = '#090d16'; targetCtx.lineWidth = 2.0;
    targetCtx.beginPath(); targetCtx.ellipse(4.8, -8, 9.0, 5.6, -0.05, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#5a7382'; targetCtx.beginPath(); targetCtx.ellipse(5.4, -7.4, 7.4, 4.2, -0.05, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#a4d6f5'; targetCtx.beginPath(); targetCtx.ellipse(5.6, -8.8, 7.2, 3.0, -0.05, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#ffffff'; targetCtx.beginPath(); targetCtx.ellipse(7.6, -9.8, 3.4, 1.3, -0.1, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.restore();

  } else if (petId === 'verity') {
    const bounce = Math.abs(Math.sin(t * 0.14)) * -3.5;
    targetCtx.translate(0, bounce);
    targetCtx.fillStyle = '#facc15'; targetCtx.strokeStyle = '#a16207'; targetCtx.lineWidth = 1.5;
    targetCtx.beginPath(); targetCtx.arc(0, -1, 11.5, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#090d16';
    targetCtx.beginPath(); targetCtx.ellipse(-3.8, -3.2, 1.6, 2.7, 0, 0, Math.PI * 2); targetCtx.ellipse(3.8, -3.2, 1.6, 2.7, 0, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.lineWidth = 1.8; targetCtx.lineCap = 'round';
    targetCtx.beginPath(); targetCtx.arc(0, -1.4, 7.2, 0.2 * Math.PI, 0.8 * Math.PI); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.moveTo(-6.8, 2.4); targetCtx.lineTo(-8.6, 1.2); targetCtx.moveTo(6.8, 2.4); targetCtx.lineTo(8.6, 1.2); targetCtx.stroke();

  } else if (petId === 'rav4_2027') {
    targetCtx.translate(0, Math.sin(t * 0.45) * 0.6);
    targetCtx.fillStyle = '#4a6278'; targetCtx.strokeStyle = '#090d16'; targetCtx.lineWidth = 1.4;
    targetCtx.beginPath(); targetCtx.moveTo(-17, 7); targetCtx.lineTo(-16, -2.5); targetCtx.lineTo(-9, -8.5); targetCtx.lineTo(7, -8.5); targetCtx.lineTo(13.5, -2.5); targetCtx.lineTo(17, 1); targetCtx.lineTo(17, 7); targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#18181b'; targetCtx.fillRect(-17, 5.2, 34, 2.5);
    targetCtx.fillStyle = '#64748b'; targetCtx.beginPath(); targetCtx.moveTo(-10.5, -3); targetCtx.lineTo(-7.5, -7.2); targetCtx.lineTo(5.8, -7.2); targetCtx.lineTo(10, -3); targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    [-10, 10].forEach(wx => {
      targetCtx.fillStyle = '#090d16'; targetCtx.beginPath(); targetCtx.arc(wx, 7.5, 4.5, 0, Math.PI * 2); targetCtx.fill();
      targetCtx.fillStyle = '#cbd5e1'; targetCtx.beginPath(); targetCtx.arc(wx, 7.5, 2.5, 0, Math.PI * 2); targetCtx.fill();
    });
    targetCtx.fillStyle = '#f97316'; targetCtx.fillRect(11, -1.2, 2.2, 1.6);

  } else if (petId === 'kei_truck') {
    targetCtx.translate(0, Math.sin(t * 0.5) * 0.7);
    targetCtx.fillStyle = '#93c5fd'; targetCtx.strokeStyle = '#1e3a8a'; targetCtx.lineWidth = 1.3;
    targetCtx.fillRect(-16, -1.5, 19, 8); targetCtx.strokeRect(-16, -1.5, 19, 8);
    targetCtx.beginPath(); targetCtx.moveTo(3, 6.5); targetCtx.lineTo(3, -10.5); targetCtx.lineTo(11.5, -10.5); targetCtx.lineTo(15, -3.5); targetCtx.lineTo(15, 6.5); targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#e0f2fe'; targetCtx.beginPath(); targetCtx.moveTo(6.5, -8.8); targetCtx.lineTo(10.5, -8.8); targetCtx.lineTo(12.8, -4); targetCtx.lineTo(6.5, -4); targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
    [-10, 9.5].forEach(wx => {
      targetCtx.fillStyle = '#090d16'; targetCtx.beginPath(); targetCtx.arc(wx, 7.5, 3.8, 0, Math.PI * 2); targetCtx.fill();
      targetCtx.fillStyle = '#e2e8f0'; targetCtx.beginPath(); targetCtx.arc(wx, 7.5, 1.9, 0, Math.PI * 2); targetCtx.fill();
    });

  } else if (petId === 'mei_mei') {
    targetCtx.fillStyle = '#c29b61'; targetCtx.strokeStyle = '#451a03'; targetCtx.lineWidth = 1.3;
    targetCtx.beginPath(); targetCtx.ellipse(0, 3.5, 9.5, 7.5, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#fef3c7'; targetCtx.beginPath(); targetCtx.ellipse(-2.8, 7.5, 3.4, 2.2, 0, 0, Math.PI * 2); targetCtx.ellipse(2.8, 7.5, 3.4, 2.2, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#c29b61'; targetCtx.beginPath(); targetCtx.ellipse(0, -6, 8.2, 6.8, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.moveTo(-6, -10); targetCtx.lineTo(-14, -12.5); targetCtx.lineTo(-7.8, -6); targetCtx.moveTo(6, -10); targetCtx.lineTo(14, -12.5); targetCtx.lineTo(7.8, -6); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#fef3c7'; targetCtx.beginPath(); targetCtx.ellipse(0, -3.5, 4.4, 2.2, 0, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#090d16'; targetCtx.beginPath(); targetCtx.arc(-3.2, -6.5, 1.9, 0, Math.PI * 2); targetCtx.arc(3.2, -6.5, 1.9, 0, Math.PI * 2); targetCtx.fill();
    targetCtx.fillStyle = '#7c2d12'; targetCtx.beginPath(); targetCtx.arc(0, -4.4, 1.2, 0, Math.PI * 2); targetCtx.fill();

  } else if (petId === 'minecraft_steve') {
    const sw = Math.sin(t * 0.22) * 0.35;
    targetCtx.save(); targetCtx.translate(-2.2, 2); targetCtx.rotate(sw); targetCtx.fillStyle = '#3730a3'; targetCtx.strokeStyle = '#090d16'; targetCtx.lineWidth = 1.2; targetCtx.fillRect(-2, 0, 4, 8.5); targetCtx.strokeRect(-2, 0, 4, 8.5); targetCtx.restore();
    targetCtx.save(); targetCtx.translate(2.2, 2); targetCtx.rotate(-sw); targetCtx.fillStyle = '#312e81'; targetCtx.strokeStyle = '#090d16'; targetCtx.lineWidth = 1.2; targetCtx.fillRect(-2, 0, 4, 8.5); targetCtx.strokeRect(-2, 0, 4, 8.5); targetCtx.restore();
    targetCtx.fillStyle = '#06b6d4'; targetCtx.strokeStyle = '#090d16'; targetCtx.lineWidth = 1.2; targetCtx.fillRect(-4.5, -7, 9, 9); targetCtx.strokeRect(-4.5, -7, 9, 9);
    targetCtx.fillStyle = '#c68642'; targetCtx.fillRect(-4.8, -16.5, 9.6, 9.5); targetCtx.strokeRect(-4.8, -16.5, 9.6, 9.5);
    targetCtx.fillStyle = '#451a03'; targetCtx.fillRect(-4.8, -16.5, 9.6, 2.8);
    targetCtx.fillStyle = '#ffffff'; targetCtx.fillRect(-3.2, -11.5, 2, 1.4); targetCtx.fillRect(1.2, -11.5, 2, 1.4);
    targetCtx.fillStyle = '#4f46e5'; targetCtx.fillRect(-2.2, -11.5, 1, 1.4); targetCtx.fillRect(1.2, -11.5, 1, 1.4);

  } else if (petId === 'goku') {
    targetCtx.translate(0, Math.sin(t * 0.15) * 2.5 - 3);
    targetCtx.fillStyle = '#f97316'; targetCtx.strokeStyle = '#090d16'; targetCtx.lineWidth = 1.2;
    targetCtx.fillRect(-5, 3, 4, 5.5); targetCtx.strokeRect(-5, 3, 4, 5.5); targetCtx.fillRect(1, 3, 4, 5.5); targetCtx.strokeRect(1, 3, 4, 5.5);
    targetCtx.fillStyle = '#1d4ed8'; targetCtx.fillRect(-5.5, 7, 5, 2); targetCtx.fillRect(0.5, 7, 5, 2);
    targetCtx.fillStyle = '#f97316'; targetCtx.beginPath(); targetCtx.roundRect(-6, -5, 12, 8.5, 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#1d4ed8'; targetCtx.fillRect(-6, 0.5, 12, 2.2);
    targetCtx.fillStyle = '#fed7aa'; targetCtx.beginPath(); targetCtx.arc(0, -9.5, 5, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#090d16';
    targetCtx.beginPath(); targetCtx.moveTo(-5.5, -11); targetCtx.lineTo(-12.5, -13.5); targetCtx.lineTo(-6, -14.5); targetCtx.lineTo(-10, -20); targetCtx.lineTo(-2.5, -16); targetCtx.lineTo(0, -22); targetCtx.lineTo(2.5, -16); targetCtx.lineTo(10, -20); targetCtx.lineTo(6, -14.5); targetCtx.lineTo(12.5, -13.5); targetCtx.lineTo(5.5, -11); targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();

  } else if (petId === 'star_platinum' || petId === 'the_world') {
    const isTW = petId === 'the_world';
    const ora = Math.sin(t * 0.5) * 4;
    targetCtx.translate(0, Math.sin(t * 0.12) * 3 - 6);
    targetCtx.fillStyle = isTW ? '#facc15' : '#9333ea'; targetCtx.strokeStyle = '#090d16'; targetCtx.lineWidth = 1.3;
    targetCtx.fillRect(-5.5, 3, 4.5, 7); targetCtx.strokeRect(-5.5, 3, 4.5, 7); targetCtx.fillRect(1, 3, 4.5, 7); targetCtx.strokeRect(1, 3, 4.5, 7);
    targetCtx.beginPath(); targetCtx.roundRect(-8.5, -8, 17, 12, 3); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = isTW ? '#fef08a' : '#c084fc';
    targetCtx.beginPath(); targetCtx.arc(10.5 + ora, -2.5, 3.4, 0, Math.PI * 2); targetCtx.arc(8.5 - ora, 2.2, 3.0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = isTW ? '#fde047' : '#a855f7';
    targetCtx.beginPath(); targetCtx.arc(0, -13.5, 5.8, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#090d16'; targetCtx.fillRect(-3.2, -14.5, 2, 1.6); targetCtx.fillRect(1.2, -14.5, 2, 1.6);
  } else {
    try {
      const speciesDefaults = {
        bunny: ['#f8fafc', '#fbcfe8'],
        koala: ['#94a3b8', '#f8fafc']
      };
      const def = speciesDefaults[petId] || ['#38bdf8', '#f8fafc'];
      const pal = resolvePetPalette(variantId, def[0], def[1], '#0f172a', t);
      const hop = Math.abs(Math.sin(t * 0.16)) * -6;
      targetCtx.translate(0, hop);

      targetCtx.fillStyle = pal.p;
      targetCtx.strokeStyle = '#0f172a';
      targetCtx.lineWidth = 1.3;
      targetCtx.beginPath();
      targetCtx.ellipse(-9, 2, 3.5, 4.5, -0.4, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.stroke();

      targetCtx.beginPath();
      targetCtx.roundRect(-8, -2, 16, 11, 5);
      targetCtx.fill();
      targetCtx.stroke();

      targetCtx.beginPath();
      targetCtx.arc(4, -6, 6.8, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.stroke();

      if (petId === 'bunny') {
        targetCtx.beginPath();
        targetCtx.ellipse(1, -15, 2, 5.5, -0.2, 0, Math.PI * 2);
        targetCtx.ellipse(6, -15, 2, 5.5, 0.2, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.stroke();
      } else if (petId === 'koala') {
        targetCtx.beginPath();
        targetCtx.arc(-2, -10, 3.2, 0, Math.PI * 2);
        targetCtx.arc(9, -10, 3.2, 0, Math.PI * 2);
        targetCtx.fill();
      }

      targetCtx.fillStyle = pal.e;
      targetCtx.beginPath();
      targetCtx.arc(6.5, -6.5, 1.6, 0, Math.PI * 2);
      targetCtx.fill();
    } catch (err) {
      console.warn('Pet fallback draw error:', err);
    }
  }
    targetCtx.fillStyle = pal.e;
    targetCtx.beginPath(); targetCtx.arc(6.5, -6.5, 1.6, 0, Math.PI * 2); targetCtx.fill();
  }
  targetCtx.restore();
}

function drawBlockyGolem(palette) {
  ctx.fillStyle = palette.tissue;
  ctx.beginPath();
  ctx.roundRect(-24, -22, 48, 44, 10);
  ctx.fill();

  // Segmented legs (thigh + shin)
  ctx.fillStyle = palette.rockDark;
  ctx.strokeStyle = palette.crack;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(-19, 10, 13, 9, 3);
  ctx.roundRect(-19, 20, 13, 9, 3);
  ctx.roundRect(6, 10, 13, 9, 3);
  ctx.roundRect(6, 20, 13, 9, 3);
  ctx.fill(); ctx.stroke();

  // Clear pectoral plates + abdominal plate
  ctx.fillStyle = palette.rock;
  ctx.strokeStyle = palette.crack;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-22, -17, 20, 14, 4);
  ctx.roundRect(2, -17, 20, 14, 4);
  ctx.roundRect(-16, -1, 32, 10, 3);
  ctx.fill(); ctx.stroke();

  // Segmented arms (shoulder/bicep + forearm)
  ctx.fillStyle = palette.rockLight;
  ctx.beginPath();
  ctx.roundRect(-35, -18, 13, 13, 4);
  ctx.roundRect(-36, -3, 14, 14, 4);
  ctx.roundRect(22, -18, 13, 13, 4);
  ctx.roundRect(22, -3, 14, 14, 4);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = palette.rock;
  ctx.beginPath();
  ctx.roundRect(-14, -34, 28, 20, 4);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = palette.eye;
  ctx.fillRect(-9, -28, 6, 4);
  ctx.fillRect(3, -28, 6, 4);

  ctx.fillStyle = palette.tissue;
  ctx.fillRect(-9, -21, 18, 5);
  ctx.fillStyle = palette.eye;
  ctx.fillRect(-7, -21, 3, 2);
  ctx.fillRect(-1, -18, 3, 2);
  ctx.fillRect(5, -21, 3, 2);
}

const GOLEM_VARIANTS = {
  golem: { outline: '#1e1b18', hi: '#cab39e', mid: '#b0967f', sh: '#8c725b', eye: '#f6a3f6' },
  ice:   { outline: '#082f49', hi: '#e0f2fe', mid: '#7dd3fc', sh: '#0284c7', eye: '#fef08a' },
  lava:  { outline: '#1c0a00', hi: '#fde047', mid: '#f97316', sh: '#9a3412', eye: '#fef9c3' }
};

function drawShapeGolem(variantKey = 'golem') {
  const pal = GOLEM_VARIANTS[variantKey] || GOLEM_VARIANTS.golem;
  const legBob = Math.sin(tick * 0.08 + 3.0) * 2.5;
  const torsoBob = Math.sin(tick * 0.08 + 0.4) * 3.5;
  const leftArmBob = Math.sin(tick * 0.08 + 1.0) * 5.0;
  const rightArmBob = Math.sin(tick * 0.08 + 2.2) * 5.0;
  const headBob = Math.sin(tick * 0.08) * 4.5;

  ctx.save();
  ctx.scale(1.45, 1.45);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = pal.outline;

  // Legs (grounded at y = 28)
  ctx.fillStyle = pal.sh;
  ctx.beginPath();
  ctx.roundRect(-18, 6 + legBob, 13, 22 - legBob, 4);
  ctx.roundRect(5, 6 + legBob, 13, 22 - legBob, 4);
  ctx.fill(); ctx.stroke();

  // Torso + connected shoulders & clavicle bridge (no seam gap)
  ctx.fillStyle = pal.mid;
  ctx.beginPath();
  ctx.roundRect(-24, -18 + torsoBob, 48, 28, 7);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = pal.hi;
  ctx.beginPath();
  ctx.roundRect(-21, -16 + torsoBob, 22, 11, 4);
  ctx.fill();

  // Left & right arms
  ctx.fillStyle = pal.mid;
  ctx.beginPath();
  ctx.roundRect(-34, -14 + leftArmBob, 11, 26, 5);
  ctx.roundRect(23, -14 + rightArmBob, 11, 26, 5);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = pal.sh;
  ctx.beginPath();
  ctx.roundRect(-35, 6 + leftArmBob, 13, 10, 4);
  ctx.roundRect(22, 6 + rightArmBob, 13, 10, 4);
  ctx.fill(); ctx.stroke();

  // Head + glowing eyes
  ctx.fillStyle = pal.mid;
  ctx.beginPath();
  ctx.roundRect(-13, -38 + headBob, 26, 20, 5);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = pal.hi;
  ctx.beginPath();
  ctx.roundRect(-11, -36 + headBob, 12, 6, 3);
  ctx.fill();
  ctx.fillStyle = pal.eye;
  ctx.fillRect(-8, -30 + headBob, 5, 5);
  ctx.fillRect(3, -30 + headBob, 5, 5);

  ctx.restore();
}

const WITCH_VARIANTS = [
  { id: 'bog_hag',   name: 'Bog Hag',        cloak: '#244763', inner: '#181520', hat: '#191b33', band: '#38bdf8', skin: '#9dd42b', eye: '#ffffff', orbCol: '#a3e635', staffCol: '#451a03' },
  { id: 'brew',      name: 'Brewmistress',   cloak: '#3b0764', inner: '#1e1b4b', hat: '#4c1d95', band: '#f472b6', skin: '#86efac', eye: '#fef08a', orbCol: '#f472b6', staffCol: '#581c87' },
  { id: 'hexer',     name: 'Hexer',          cloak: '#14532d', inner: '#1c1917', hat: '#365314', band: '#facc15', skin: '#bef264', eye: '#ef4444', orbCol: '#4ade80', staffCol: '#3f2305' },
  { id: 'nocturne',  name: 'Raven Nocturne', cloak: '#0f172a', inner: '#31102f', hat: '#1e1b4b', band: '#ef4444', skin: '#cbd5e1', eye: '#38bdf8', orbCol: '#38bdf8', staffCol: '#1e293b' }
];

function drawShapeWitch(variantIdx = 0, atk = 0) {
  const v = WITCH_VARIANTS[variantIdx % WITCH_VARIANTS.length];
  const headHatBob = Math.sin(tick * 0.08 + variantIdx) * 2.4;
  const handBob = Math.sin(tick * 0.08 + 1.2 + variantIdx) * 2.6;
  const cast = atk > 0 ? Math.sin(atk * Math.PI) : 0;

  ctx.save();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = '#090d16';

  // Outer Cloak & Inner Robe
  ctx.fillStyle = v.cloak;
  ctx.beginPath();
  ctx.moveTo(-14, -14); ctx.lineTo(14, -14); ctx.lineTo(31, 28); ctx.lineTo(-31, 28);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = v.inner;
  ctx.fillRect(-10, -14, 20, 42);
  ctx.strokeRect(-10, -14, 20, 42);

  // Trim runes down inner robe
  ctx.fillStyle = v.band;
  [-4, 4, 12, 20].forEach(ry => {
    ctx.beginPath(); ctx.moveTo(0, ry - 2); ctx.lineTo(2.5, ry); ctx.lineTo(0, ry + 2); ctx.lineTo(-2.5, ry); ctx.closePath(); ctx.fill();
  });

  // Gnarled Witch Staff held in front-left hand (all 4 variants carry staffs!)
  const lx = -16 - cast * 5;
  const ly = -2 + handBob - cast * 7;
  ctx.strokeStyle = v.staffCol;
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(lx + 3, 28);
  ctx.quadraticCurveTo(lx - 1, -6, lx + 4, -37);
  ctx.stroke();

  // Glowing crystal/skull staff topper
  ctx.fillStyle = v.orbCol;
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(lx + 4, -39, 4.8 + cast * 2.2, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  // Bobbing green/pale hands
  ctx.fillStyle = v.skin;
  ctx.fillRect(lx - 2, ly, 9, 9); ctx.strokeRect(lx - 2, ly, 9, 9);
  ctx.fillRect(9, -1 + handBob, 9, 9); ctx.strokeRect(9, -1 + handBob, 9, 9);

  // Head + Hat moving together
  ctx.save();
  ctx.translate(0, headHatBob);

  if (v.id === 'nocturne' || v.id === 'hexer') {
    gHair = v.id === 'nocturne' ? '#1e293b' : '#365314';
    ctx.fillStyle = gHair;
    ctx.beginPath();
    ctx.moveTo(-11, -28); ctx.lineTo(-16, -12); ctx.lineTo(16, -12); ctx.lineTo(11, -28);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  ctx.fillStyle = v.skin;
  ctx.beginPath(); ctx.roundRect(-10, -31, 20, 18, 4); ctx.fill(); ctx.stroke();

  ctx.fillStyle = v.eye;
  ctx.beginPath(); ctx.moveTo(-5, -26); ctx.lineTo(-3, -24); ctx.lineTo(-5, -22); ctx.lineTo(-7, -24); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(5, -26);  ctx.lineTo(7, -24);  ctx.lineTo(5, -22);  ctx.lineTo(3, -24);  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.arc(0, -15, 5.5, Math.PI * 1.15, Math.PI * 1.85);
  ctx.arc(0, -13, 3.2, Math.PI * 1.85, Math.PI * 1.15, true);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = v.hat;
  ctx.beginPath(); ctx.ellipse(0, -31, 23, 5.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.fillStyle = v.band;
  ctx.beginPath(); ctx.ellipse(0, -32, 10, 1.8, 0, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = v.hat;
  ctx.beginPath();
  if (v.id === 'brew') {
    ctx.moveTo(-9, -32); ctx.quadraticCurveTo(-4, -46, 16, -49); ctx.lineTo(9, -32);
  } else if (v.id === 'nocturne') {
    ctx.moveTo(-9, -32); ctx.lineTo(0, -52); ctx.lineTo(9, -32);
  } else {
    ctx.moveTo(-9, -32); ctx.lineTo(-17, -47); ctx.lineTo(9, -44); ctx.lineTo(9, -32);
  }
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.restore();

  // Hex bolt projectile on attack
  if (atk > 0.15) {
    const p = (atk - 0.15) / 0.85;
    const bx = -22 - p * 68;
    const by = -6 + Math.sin(p * Math.PI * 3) * 8;
    ctx.fillStyle = v.orbCol;
    ctx.beginPath(); ctx.arc(bx, by, 5.5, 0, Math.PI * 2); ctx.fill();
  }

  ctx.restore();
}

const SLIME_VARIANTS = ['bubbles', 'skull_bones', 'spikes', 'dagger'];

function drawShapeSlime(variantKey = 'slime', accentCol = '#22c55e', coreType = 'bubbles') {
  const pulse = Math.sin(tick * 0.14);
  const hop = Math.abs(Math.sin(tick * 0.09)) * -4;
  const squish = pulse * 2.8;
  const topBoundaryY = -22 + squish;

  const isIce = variantKey === 'ice_slime';
  const isMagma = variantKey === 'magma_slime';
  const bodyCol = isIce ? 'rgba(56, 189, 248, 0.85)'
                : isMagma ? 'rgba(249, 115, 22, 0.86)'
                : (accentCol || '#22c55e');
  const rimCol  = isIce ? '#e0f2fe'
                : isMagma ? '#fde047'
                : '#bef264';
  const tintFill = isIce ? '#bae6fd' : isMagma ? '#fed7aa' : '#d9f99d';
  const tintDark = isIce ? '#0369a1' : isMagma ? '#9a3412' : '#365314';

  ctx.save();
  ctx.translate(0, hop);

  // Dorsal spikes attached directly ON TOP of the slime's outer squish boundary
  if (coreType === 'spikes') {
    ctx.fillStyle = rimCol;
    ctx.strokeStyle = tintDark;
    ctx.lineWidth = 1.6;
    [
      { ox: -13 - squish * 0.35, oy: topBoundaryY + 6, tilt: -0.35, h: 11 },
      { ox: 0,                   oy: topBoundaryY + 1, tilt: 0,     h: 13 },
      { ox: 13 + squish * 0.35,  oy: topBoundaryY + 6, tilt: 0.35,  h: 11 }
    ].forEach(sp => {
      ctx.save();
      ctx.translate(sp.ox, sp.oy);
      ctx.rotate(sp.tilt);
      ctx.beginPath();
      ctx.moveTo(-4.2, 2);
      ctx.lineTo(0, -sp.h);
      ctx.lineTo(4.2, 2);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.restore();
    });
  }

  // Translucent gelatinous dome
  ctx.fillStyle = bodyCol;
  ctx.strokeStyle = rimCol;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-24 - squish, 22);
  ctx.quadraticCurveTo(-24, topBoundaryY, 0, topBoundaryY);
  ctx.quadraticCurveTo(24, topBoundaryY, 24 + squish, 22);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  // Internal contents
  if (coreType === 'bubbles') {
    const bubbleSpecs = [
      { bx: -11, speed: 0.42, off: 0,  r: 3.2 },
      { bx: -3,  speed: 0.55, off: 14, r: 2.5 },
      { bx: 6,   speed: 0.38, off: 7,  r: 3.6 },
      { bx: 13,  speed: 0.48, off: 21, r: 2.3 },
      { bx: 0,   speed: 0.34, off: 28, r: 2.8 }
    ];
    bubbleSpecs.forEach((b, bIdx) => {
      const prog = ((tick * b.speed + b.off) % 34) / 34;
      const by = 18 - prog * 31;
      const wobbleX = b.bx + Math.sin(tick * 0.14 + bIdx * 2) * 2.4;
      const rad = b.r * (prog > 0.85 ? 1 + (prog - 0.85) * 2.5 : 0.75 + prog * 0.35);
      const alpha = prog > 0.88 ? Math.max(0, (1 - prog) / 0.12) : 0.72;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = rimCol;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(wobbleX, by, rad, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.restore();
    });
  } else if (coreType === 'skull_bones') {
    const floatY = Math.sin(tick * 0.1) * 2.0;
    const tilt = Math.sin(tick * 0.08) * 0.18;
    ctx.save();
    ctx.translate(1, 10 + floatY);
    ctx.rotate(tilt);
    ctx.scale(0.66, 0.66);
    ctx.fillStyle = tintFill;
    ctx.strokeStyle = tintDark;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(0, -3, 7.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillRect(-4.2, 2, 8.4, 4.2); ctx.strokeRect(-4.2, 2, 8.4, 4.2);
    ctx.fillStyle = tintDark;
    ctx.beginPath(); ctx.arc(-2.6, -3, 1.7, 0, Math.PI * 2); ctx.arc(2.6, -3, 1.7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = tintFill; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-14, 7); gMoveY = 12; ctx.lineTo(-7, gMoveY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(9, 8);  ctx.lineTo(15, 4);  ctx.stroke();
    ctx.restore();
  } else if (coreType === 'dagger') {
  const floatY = Math.sin(tick * 0.09) * 2.0;
  const tilt = -0.58 + Math.sin(tick * 0.07) * 0.12;
  ctx.save();
  ctx.translate(1, 9 + floatY);
  ctx.rotate(tilt);
  ctx.scale(0.5, 0.5);
  ctx.fillStyle = '#78350f';
  ctx.strokeStyle = '#1c1917';
  ctx.lineWidth = 1.2;
  ctx.fillRect(-12, -1.8, 7, 3.6);
  ctx.strokeRect(-12, -1.8, 7, 3.6);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(-5, -5, 2.6, 10);
  ctx.strokeRect(-5, -5, 2.6, 10);
  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.moveTo(-2.4, -2.5); ctx.lineTo(11, -1.5); ctx.lineTo(15, 0); ctx.lineTo(11, 1.5); ctx.lineTo(-2.4, 2.5);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}

  // Slime eyes & highlight
  ctx.fillStyle = '#090d16';
  ctx.beginPath();
  ctx.arc(-8, -2 + squish * 0.4, 3.2, 0, Math.PI * 2);
  ctx.arc(5, -2 + squish * 0.4, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.beginPath(); ctx.ellipse(-11, -10 + squish * 0.4, 4.5, 2.2, -0.5, 0, Math.PI * 2); ctx.fill();

  ctx.restore();
}

function drawShamblerBoss(atk) {
  const heave = Math.sin(tick * 0.07) * 2.5;
  const swing = getForwardDownwardSwing(atk);
  const slam = Math.max(0, swing);

  ctx.save();
  ctx.scale(1.12, 1.12);
  ctx.lineWidth = 2.1;
  ctx.strokeStyle = '#090d16';

  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 4.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-10, 10); ctx.lineTo(-15, 20); ctx.lineTo(-11, 30);
  ctx.moveTo(-11, 30); ctx.lineTo(-19, 32); ctx.moveTo(-11, 30); ctx.lineTo(-4, 32);
  ctx.moveTo(10, 10);  ctx.lineTo(15, 20);  ctx.lineTo(11, 30);
  ctx.moveTo(11, 30);  ctx.lineTo(4, 32);   ctx.moveTo(11, 30);  ctx.lineTo(19, 32);
  ctx.stroke();

  ctx.save();
  ctx.translate(0, heave + slam * 4);
  ctx.rotate(-slam * 0.14);

  ctx.fillStyle = '#1e3a29';
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-28, -22);
  ctx.quadraticCurveTo(-8, -46, 22, -36);
  ctx.quadraticCurveTo(38, -22, 32, 6);
  ctx.lineTo(14, 14);
  ctx.lineTo(-16, 14);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(24, -26); ctx.lineTo(28, -42); ctx.moveTo(29, -22); ctx.lineTo(35, -36); ctx.stroke();
  ctx.fillStyle = '#78350f';
  ctx.fillRect(26.5, -44, 3.5, 8); ctx.fillRect(33.5, -38, 3.5, 7);
  ctx.fillStyle = '#bef264';
  ctx.beginPath(); gArc1 = 10; ctx.arc(gArc1, -28, 3, 0, Math.PI * 2); ctx.arc(19, -22, 2.2, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#4d7c0f';
  ctx.beginPath();
  ctx.moveTo(-20, -14); ctx.lineTo(18, -14); ctx.lineTo(14, 15); ctx.lineTo(-14, 15);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#e2e8f0';
  [-6, -1, 4].forEach(ry => {
    ctx.fillRect(-13, ry, 9, 2.5);
    ctx.fillRect(4, ry, 9, 2.5);
  });

  ctx.save();
  ctx.translate(24, -14);
  ctx.rotate(-0.15 - swing * 0.3);
  ctx.fillStyle = '#3f6212';
  ctx.beginPath();
  ctx.moveTo(-6, 0); ctx.lineTo(7, 0); ctx.lineTo(13, 36); ctx.lineTo(-8, 36);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(10, 32); ctx.quadraticCurveTo(18, 28, 17, 21);
  ctx.moveTo(7, 35);  ctx.quadraticCurveTo(15, 34, 16, 26);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(-6, -18);
  ctx.fillStyle = '#881337';
  ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-10, -3); ctx.lineTo(-22, -7); ctx.lineTo(-18, -1); ctx.lineTo(-23, 3); ctx.lineTo(-10, 3);
  ctx.moveTo(10, -3);  ctx.lineTo(22, -7);  ctx.lineTo(18, -1);  ctx.lineTo(23, 3);  ctx.lineTo(10, 3);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#65a30d';
  ctx.beginPath();
  ctx.moveTo(-12, -8); ctx.quadraticCurveTo(0, -16, 12, -8);
  ctx.lineTo(11, 8); ctx.lineTo(5, 13); ctx.lineTo(0, 8); ctx.lineTo(-5, 13); ctx.lineTo(-11, 8);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#ef4444';
  ctx.beginPath(); ctx.ellipse(-4.5, -2, 3, 2, -0.2, 0, Math.PI * 2); ctx.ellipse(4.5, -2, 3, 2, 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(-23, -12);
  ctx.rotate(0.18 + swing * 0.95);
  ctx.fillStyle = '#65a30d';
  ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-7, 0); ctx.lineTo(7, 0); ctx.lineTo(9, 38); ctx.lineTo(-13, 38);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(-10, 34); ctx.quadraticCurveTo(-20, 30, -18, 22);
  ctx.moveTo(-6, 37);  ctx.quadraticCurveTo(-16, 36, -17, 27);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
  ctx.restore();
}

function drawWoodyHorrorBoss(atk) {
  const sway = Math.sin(tick * 0.06) * 2.5;
  const swing = getForwardDownwardSwing(atk);

  ctx.save();
  ctx.scale(1.12, 1.12);

  ctx.fillStyle = '#1c1917';
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-18, 12); ctx.quadraticCurveTo(-28, 24, -34, 31); ctx.lineTo(-14, 31); ctx.lineTo(-6, 18);
  ctx.lineTo(6, 18); gLineX = 14; ctx.lineTo(gLineX, 31); ctx.lineTo(34, 31); ctx.quadraticCurveTo(28, 24, 18, 12);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#292524';
  ctx.beginPath();
  ctx.moveTo(-22, -26);
  ctx.quadraticCurveTo(0, -34, 24, -24);
  ctx.lineTo(18, 16);
  ctx.lineTo(-18, 16);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#1c1917';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-12, -20); ctx.quadraticCurveTo(-8, 0, -13, 14);
  ctx.moveTo(10, -18);  ctx.quadraticCurveTo(6, 2, 11, 14);
  ctx.stroke();

  ctx.strokeStyle = '#3f3b37';
  ctx.lineWidth = 3.8;
  ctx.lineCap = 'round';
  [
    [-16, -24, -36, -48 + sway, -44, -40 + sway],
    [-6,  -28, -15, -56 - sway, -24, -49 - sway],
    [6,   -28, 16,  -54 + sway, 26,  -47 + sway],
    [18,  -22, 38,  -45 - sway, 46,  -36 - sway]
  ].forEach(([x1, y1, x2, y2, fx, fy]) => {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo((x1 + x2) * 0.5, y1 - 12, x2, y2); ctx.stroke();
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo((x1 + x2) * 0.55, (y1 + y2) * 0.55); ctx.lineTo(fx, fy); ctx.stroke();
    ctx.lineWidth = 3.8;
  });

  ctx.fillStyle = '#090d16';
  ctx.beginPath();
  ctx.arc(-7, -14, 3.4, 0, Math.PI * 2);
  ctx.arc(3, -14, 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a3e635';
  ctx.beginPath(); ctx.arc(-7, -14, 1.5, 0, Math.PI * 2); ctx.arc(3, -14, 1.5, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#090d16';
  ctx.beginPath(); ctx.moveTo(-2, -9); ctx.lineTo(-4, -5); ctx.lineTo(0, -5); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3f6212'; ctx.lineWidth = 2;
  [-8, -3, 2, 7].forEach(bx => {
    ctx.beginPath(); ctx.moveTo(bx, -3); ctx.lineTo(bx + sway * 0.5, 11); ctx.stroke();
  });

  const drawBranchAppendage = (sx, sy, rot, sideDir) => {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(rot);

    ctx.fillStyle = '#3f3b37';
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(sideDir * 16, 13);
    ctx.lineTo(sideDir * 8, 34);
    ctx.lineTo(sideDir * 4, 33);
    ctx.lineTo(sideDir * 10, 15);
    ctx.lineTo(0, 4);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.strokeStyle = '#57534e';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sideDir * 14, 14);
    ctx.lineTo(sideDir * 24, 6);
    ctx.lineTo(sideDir * 28, 1);
    ctx.moveTo(sideDir * 22, 8);
    ctx.lineTo(sideDir * 27, 11);
    ctx.stroke();

    ctx.strokeStyle = '#4d7c0f';
    ctx.lineWidth = 1.6;
    [7, 13].forEach((mx, mIdx) => {
      ctx.beginPath();
      ctx.moveTo(sideDir * mx, mx * 0.85 + 2);
      ctx.lineTo(sideDir * mx + sway * 0.35, mx * 0.85 + 11 + mIdx * 3);
      ctx.stroke();
    });

    ctx.strokeStyle = '#292524';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(sideDir * 6, 33); ctx.lineTo(sideDir * 15, 41);
    ctx.moveTo(sideDir * 6, 33); ctx.lineTo(sideDir * 7, 45);
    ctx.moveTo(sideDir * 6, 33); ctx.lineTo(sideDir * -2, 42);
    ctx.stroke();
    ctx.restore();
  };

  drawBranchAppendage(-20, -16, 0.25 + swing * 0.95, -1);
  drawBranchAppendage(20, -14, -0.2 - swing * 0.3, 1);

  ctx.restore();
}

function drawBogManBoss(atk) {
  const lurch = Math.sin(tick * 0.085) * 2.2;
  const swing = getForwardDownwardSwing(atk);
  const slam = Math.max(0, swing);

  ctx.save();
  ctx.scale(1.14, 1.14);

  const rip = Math.sin(tick * 0.12) * 4;
  ctx.strokeStyle = 'rgba(134, 239, 172, 0.55)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(-10, 30, 16 + rip, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(12, 30, 16 - rip, 4, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#1a2e1a';
  ctx.lineWidth = 7.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-9, 6); ctx.lineTo(-13, 18); ctx.lineTo(-10, 30);
  ctx.moveTo(9, 6);  ctx.lineTo(14, 18);  ctx.lineTo(11, 30);
  ctx.stroke();
  ctx.strokeStyle = '#4d7c0f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-9, 6); ctx.lineTo(-13, 18); ctx.lineTo(-10, 30);
  ctx.moveTo(9, 6);  ctx.lineTo(14, 18);  ctx.lineTo(11, 30);
  ctx.stroke();

  ctx.save();
  ctx.translate(0, lurch + slam * 3.5);
  ctx.rotate(-slam * 0.15);

  ctx.fillStyle = '#1a2e1a';
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-17, -18); ctx.lineTo(17, -18); ctx.lineTo(11, 8); ctx.lineTo(-11, 8);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#3f6212';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-14, -14); ctx.lineTo(10, -2);
  ctx.moveTo(14, -14);  ctx.lineTo(-10, 2);
  ctx.stroke();

  ctx.fillStyle = '#65a30d';
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(-17, -16, 9, 6, -0.3, 0, Math.PI * 2);
  ctx.ellipse(17, -16, 9, 6, 0.3, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#84cc16';
  ctx.lineWidth = 1.6;
  [-8, -2, 5, 11].forEach((dx, i) => {
    const drip = (tick * 0.6 + i * 9) % 18;
    ctx.beginPath(); ctx.moveTo(dx, 6); ctx.lineTo(dx, 14 + drip * 0.5); ctx.stroke();
  });

  ctx.save();
  ctx.translate(-2, -26);
  ctx.strokeStyle = '#365314';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-7, -8); ctx.lineTo(-12, 2);
  ctx.moveTo(7, -8);  ctx.lineTo(12, 2);
  ctx.stroke();

  ctx.fillStyle = '#84cc16';
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-8, -4);
  ctx.quadraticCurveTo(-9, -12, 0, -12);
  ctx.quadraticCurveTo(9, -12, 8, -4);
  ctx.lineTo(9, 1);
  ctx.lineTo(5, 4);
  ctx.lineTo(4, 10);
  ctx.lineTo(-4, 10);
  ctx.lineTo(-5, 4);
  ctx.lineTo(-9, 1);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#090d16';
  ctx.beginPath();
  ctx.ellipse(-3.8, -3, 2.7, 2.1, -0.22, 0, Math.PI * 2);
  ctx.ellipse(3.6, -3, 2.7, 2.1, 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(-3.8, -3, 1.15, 0, Math.PI * 2);
  ctx.arc(3.6, -3, 1.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#090d16';
  ctx.beginPath(); ctx.moveTo(0, -1); ctx.lineTo(-1.8, 2.2); ctx.lineTo(1.8, 2.2); ctx.closePath(); ctx.fill();
  ctx.fillRect(-3.5, 4.5, 7, 3.8);
  ctx.fillStyle = '#fef3c7';
  [-2.8, -0.8, 1.2].forEach(tx => {
    ctx.fillRect(tx, 4.5, 1.2, 1.8);
    ctx.fillRect(tx + 0.4, 6.6, 1.1, 1.7);
  });
  ctx.restore();

  const drawBogManArm = (sx, sy, rot, sideDir) => {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(rot);

    ctx.fillStyle = '#365314';
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-3.5, 0);
    ctx.lineTo(3.5, 0);
    ctx.lineTo(sideDir * 5 + 3, 12);
    ctx.lineTo(sideDir * 3 + 3.5, 24);
    ctx.lineTo(sideDir * 3 - 3.5, 24);
    ctx.lineTo(sideDir * 5 - 3, 12);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.strokeStyle = '#65a30d';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(sideDir * 4 - 3, 13); ctx.lineTo(sideDir * 3 + 3, 17);
    ctx.moveTo(sideDir * 3 - 3, 19); ctx.lineTo(sideDir * 3 + 3, 22);
    ctx.stroke();

    const hx = sideDir * 3;
    const hy = 25;
    ctx.fillStyle = '#84cc16';
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(hx, hy, 4.5, 3.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.moveTo(hx - 3.5, hy + 1); ctx.quadraticCurveTo(hx - 8, hy + 7, hx - 5, hy + 12); ctx.lineTo(hx - 1.5, hy + 3);
    ctx.moveTo(hx - 1, hy + 3);   ctx.quadraticCurveTo(hx - 2, hy + 9, hx + 1, hy + 13); ctx.lineTo(hx + 1.5, hy + 3);
    ctx.moveTo(hx + 2, hy + 2);   ctx.quadraticCurveTo(hx + 6, hy + 7, hx + 5, hy + 11); ctx.lineTo(hx + 3.8, hy + 1);
    ctx.fill();
    ctx.restore();
  };

  drawBogManArm(-18, -14, 0.35 + swing * 0.95, -1);
  drawBogManArm(18, -14, -0.25 - swing * 0.35, 1);

  ctx.restore();
  ctx.restore();
}

const GOBLIN_VARIANTS = [
  { id: 'sneak',  skin: '#4d7c0f', tunic: '#1e293b', patch: '#475569', hat: 'hood',   weapon: 'shiv' },
  { id: 'bruiser',skin: '#65a30d', tunic: '#78350f', patch: '#92400e', hat: 'mohawk', weapon: 'bone_club' },
  { id: 'shaman', skin: '#3f6212', tunic: '#581c87', patch: '#7e22ce', hat: 'skull',  weapon: 'totem_staff' },
  { id: 'raider', skin: '#4d7c0f', tunic: '#7f1d1d', patch: '#b91c1c', hat: 'helm',   weapon: 'cleaver' }
];

function drawGoblinVariant(variantIdx = 0, atk = 0) {
  const v = GOBLIN_VARIANTS[variantIdx % GOBLIN_VARIANTS.length];
  const hop = Math.abs(Math.sin(tick * 0.14 + variantIdx)) * -3.5;
  const swing = getForwardDownwardSwing(atk);

  ctx.save();
  ctx.translate(0, hop);
  ctx.lineWidth = 1.7;
  ctx.strokeStyle = '#090d16';

  ctx.fillStyle = v.skin;
  ctx.fillRect(-7.5, 11, 4.8, 14);
  ctx.fillRect(2.7, 11, 4.8, 14);
  ctx.strokeRect(-7.5, 11, 4.8, 14);
  ctx.strokeRect(2.7, 11, 4.8, 14);

  ctx.fillStyle = '#451a03';
  ctx.fillRect(-8, 17, 5.8, 3);
  ctx.fillRect(2.2, 18, 5.8, 3);

  ctx.fillStyle = v.tunic;
  ctx.beginPath();
  ctx.moveTo(-10, -8); ctx.lineTo(10, -8); ctx.lineTo(8.5, 13);
  ctx.lineTo(4, 10); ctx.lineTo(0, 14); ctx.lineTo(-4.5, 10); ctx.lineTo(-8.5, 13);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = v.patch;
  ctx.fillRect(1.5, -4, 5.5, 5.5);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(1, -2); ctx.lineTo(3, -2);
  ctx.moveTo(1, 0.5); ctx.lineTo(3, 0.5);
  ctx.moveTo(-6, -5); ctx.lineTo(-2, -1);
  ctx.moveTo(-2, -5); ctx.lineTo(-6, -1);
  ctx.stroke();
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 1.7;

  if (v.hat === 'helm') {
    ctx.fillStyle = '#64748b';
    ctx.beginPath(); ctx.arc(9.5, -6.5, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.moveTo(8, -11); ctx.lineTo(10, -16); ctx.lineTo(11.5, -11); ctx.fill();
  } else if (v.hat === 'skull' || v.hat === 'mohawk') {
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-5, -7); ctx.lineTo(-4, -3);
    ctx.moveTo(0, -7);  ctx.lineTo(0, -2.5);
    ctx.moveTo(5, -7);  ctx.lineTo(4, -3);
    ctx.stroke();
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 1.7;
  }

  ctx.fillStyle = '#92400e';
  ctx.fillRect(-9, 4, 18, 3.2);
  ctx.strokeRect(-9, 4, 18, 3.2);
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(-2.5, 3.3, 5, 4.6);
  ctx.strokeRect(-2.5, 3.3, 5, 4.6);

  ctx.fillStyle = v.skin;
  ctx.beginPath(); ctx.roundRect(9.5, -5, 4.8, 13, 2.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#78350f';
  ctx.fillRect(9.5, 3, 4.8, 2.5);

  ctx.fillStyle = v.skin;
  ctx.beginPath(); ctx.arc(0, -17, 9.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-9.5, -19); ctx.lineTo(-22, -24); ctx.lineTo(-9.5, -13);
  ctx.moveTo(9.5, -19);  ctx.lineTo(22, -24);  ctx.lineTo(9.5, -13);
  ctx.fill(); ctx.stroke();

  if (v.hat === 'hood') {
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.moveTo(-10.5, -18); ctx.quadraticCurveTo(0, -34, 12.5, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (v.hat === 'mohawk') {
    ctx.fillStyle = '#dc2626';
    ctx.beginPath(); ctx.moveTo(-2.5, -26.5); ctx.lineTo(0, -35); ctx.lineTo(3.5, -26.5); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (v.hat === 'skull') {
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.arc(0, -22.5, 9, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.moveTo(-6.5, -24.5); ctx.lineTo(-11, -32); ctx.lineTo(-3.5, -26.5); ctx.moveTo(6.5, -24.5); ctx.lineTo(11, -32); ctx.lineTo(3.5, -26.5); ctx.fill();
  } else {
    ctx.fillStyle = '#64748b';
    ctx.beginPath(); ctx.arc(0, -19.5, 10.4, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillRect(-12, -20.5, 24, 2.4);
  }

  ctx.fillStyle = v.hat === 'shaman' ? '#38bdf8' : '#ef4444';
  ctx.fillRect(-5, -18, 2.8, 2.4);
  ctx.fillRect(2.2, -18, 2.8, 2.4);
  ctx.fillStyle = '#fef3c7';
  ctx.beginPath(); ctx.moveTo(-3.8, -12); ctx.lineTo(-2.3, -15); ctx.lineTo(-0.8, -12); ctx.moveTo(1.8, -12); ctx.lineTo(3.3, -15); ctx.lineTo(4.8, -12); ctx.fill();

  ctx.save();
  ctx.translate(-11, -5);
  ctx.rotate(0.4 + swing * 0.95);
  ctx.fillStyle = v.skin;
  ctx.beginPath(); ctx.roundRect(-3.2, 0, 5.2, 13, 2.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#78350f';
  ctx.fillRect(-3.2, 7, 5.2, 2.5);

  ctx.save();
  ctx.translate(0, 13);
  ctx.rotate(2.05 - swing * 1.25);
  if (v.weapon === 'shiv') {
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(0, 18); ctx.lineTo(3, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (v.weapon === 'bone_club') {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-2, 0, 4, 18); ctx.strokeRect(-2, 0, 4, 18);
    ctx.beginPath(); ctx.arc(-3, 19, 3.5, 0, Math.PI * 2); ctx.arc(3, 19, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (v.weapon === 'totem_staff') {
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(0, 24); ctx.stroke();
    ctx.fillStyle = '#a855f7';
    ctx.beginPath(); ctx.arc(0, 25, 5, 0, Math.PI * 2); ctx.fill(); gStroke = 0; ctx.stroke();
  } else {
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(-8, 18); ctx.lineTo(3, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();

  ctx.restore();
  ctx.restore();
}
function getEncounterVariantSeed(en) {
  const src = `${state.activeRealm}-${state.encounterIdx}-${en.name}-${en.visualType}`;
  let h = 0;
  for (let i = 0; i < src.length; i++) {
    h = (h * 31 + src.charCodeAt(i)) % 997;
  }
  return h;
}

function drawNewWolf(boost = 0) {
  const stride = tick * (0.11 + boost * 0.08);
  const hop = Math.abs(Math.sin(stride)) * -10;
  const legA = Math.sin(stride) * 8;
  const legB = Math.sin(stride + Math.PI) * 8;
  const tailWag = Math.cos(stride * 1.4) * 7;

  ctx.save();
  ctx.translate(0, hop + 8);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#090d16';

  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(20, -4);
  ctx.quadraticCurveTo(33, -11 + tailWag, 37, -18 + tailWag);
  ctx.stroke();

  ctx.fillStyle = '#334155';
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(9 + legB * 0.5, 2, 7, 15, 3);
  ctx.roundRect(-15 + legA * 0.5, 2, 7, 15, 3);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.roundRect(13 + legA * 0.6, 3, 7, 15, 3);
  ctx.roundRect(-11 + legB * 0.6, 3, 7, 15, 3);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.roundRect(-21, -13, 44, 19, 8);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.ellipse(-14, -5, 8, 9, 0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(-21, -15);
  ctx.rotate(Math.sin(stride) * 0.07);
  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.moveTo(-4, -5); ctx.lineTo(-8, -17); ctx.lineTo(3, -8);
  ctx.moveTo(4, -5); ctx.lineTo(7, -17); ctx.lineTo(10, -7);
  ctx.fill(); ctx.stroke();

  ctx.beginPath();
  ctx.roundRect(-17, -6, 24, 14, 5);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#facc15';
  ctx.fillRect(-7, -3, 3.5, 3);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(-13, 5); ctx.lineTo(-11, 8.5); ctx.lineTo(-9, 5);
  ctx.fill();
  ctx.restore();
  ctx.restore();
}

function drawNewTreant(mode = 'canopy', boost = 0) {
  const sway = Math.sin(tick * (0.045 + boost * 0.05)) * 4.0;
  const popOut = mode === 'popout'
    ? Math.max(0, Math.sin(tick * 0.035)) * 12
    : Math.sin(tick * 0.05) * 3;

  ctx.save();
  ctx.scale(1.38, 1.38);
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = '#1c1006';

  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.moveTo(-18, 10); ctx.lineTo(-28, 22); ctx.lineTo(-11, 22); ctx.lineTo(-6, 11);
  ctx.moveTo(18, 10); ctx.lineTo(28, 22); ctx.lineTo(11, 22); ctx.lineTo(6, 11);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = mode === 'bramble' ? '#5c2d16' : '#6b3818';
  ctx.beginPath();
  ctx.roundRect(-15, -28, 30, 40, 7);
  ctx.fill(); ctx.stroke();

  ctx.save();
  ctx.translate(-10 - popOut * 0.45, -14 + Math.sin(tick * 0.07) * 1.8);
  ctx.fillStyle = '#4d7c0f';
  ctx.beginPath();
  ctx.roundRect(-9, -7, 16, 14, 4);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fde047';
  ctx.fillRect(-6, -2.5, 3, 3);
  ctx.fillRect(-0.5, -2.5, 3, 3);
  ctx.restore();

  ctx.strokeStyle = '#5c260a';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(-14, -20); ctx.quadraticCurveTo(-28, -27 + sway, -34, -16 + sway);
  ctx.moveTo(14, -20); ctx.quadraticCurveTo(28, -28 - sway, 34, -18 - sway);
  ctx.stroke();

  const leafMain = mode === 'bramble' ? '#3f6212' : '#15803d';
  const leafHi = mode === 'bramble' ? '#84cc16' : '#4ade80';
  ctx.fillStyle = leafMain;
  ctx.beginPath();
  ctx.arc(sway * 0.5, -35, 23, 0, Math.PI * 2);
  ctx.arc(-18 + sway * 0.4, -30, 15, 0, Math.PI * 2);
  ctx.arc(18 + sway * 0.6, -30, 15, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = leafHi;
  ctx.beginPath();
  ctx.arc(-5 + sway * 0.5, -40, 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

const HUMAN_ENEMY_SKINS = [
  '#ffedd5', // Porcelain
  '#fed7aa', // Warm Peach
  '#f6ad55', // Golden Tan
  '#e0a96d', // Honey Olive
  '#c68642', // Warm Caramel
  '#8d5524', // Rich Umber
  '#5c3317', // Deep Mahogany
  '#4a2c11'  // Espresso
];

function getEnemyHumanSkin(en) {
  const seed = getEncounterVariantSeed(en || { name: 'foe', visualType: 'human' });
  return HUMAN_ENEMY_SKINS[seed % HUMAN_ENEMY_SKINS.length];
}

function drawNewDwarf(altStyle = false, boost = 0, skinCol = '#fde68a') {
  const swing = Math.sin(tick * (0.1 + boost * 0.08));
  const step = Math.sin(tick * 0.1 + 0.8) * 4;
  const hop = altStyle ? Math.abs(Math.sin(tick * 0.09 + 0.5)) * -5 : 0;

  ctx.save();
  ctx.translate(0, hop + 6);
  ctx.scale(1.15, 1.15);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#090d16';

  ctx.fillStyle = altStyle ? '#334155' : '#1e293b';
  ctx.fillRect(-9 + step * 0.35, 7, 6.5, 13);
  ctx.fillRect(2.5 - step * 0.35, 7, 6.5, 13);

  ctx.fillStyle = altStyle ? '#1d4ed8' : '#92400e';
  ctx.beginPath();
  ctx.roundRect(-13, -9, 26, 18, 5);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = skinCol;
  ctx.beginPath();
  ctx.arc(0, -16, 8.5, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = altStyle ? '#d97706' : '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(-8, -14); ctx.lineTo(8, -14); ctx.lineTo(4.5, 2); ctx.lineTo(-4.5, 2);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#94a3b8';
  ctx.beginPath();
  ctx.arc(0, -19, 9.5, Math.PI, 0);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  ctx.save();
  ctx.translate(-15, -4);
  ctx.rotate(swing * 0.6);
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(0, -12); ctx.stroke();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2.8;
  ctx.beginPath(); ctx.moveTo(-8, -12); ctx.quadraticCurveTo(0, -15, 8, -12); ctx.stroke();
  ctx.restore();

  ctx.restore();
}

function drawShapedPirate(variant = 'deckhand', boost = 0, skinCol = '#fed7aa') {
  const p = tick * (0.09 + boost * 0.07);
  const sway = Math.sin(p) * 0.06;
  const bob = Math.abs(Math.sin(p)) * -4.5;
  const stride = Math.sin(p) * 4;
  const slash = Math.sin(p) * 0.45;
  const isCaptain = variant === 'captain';
  const isBruiser = variant === 'bruiser';

  ctx.save();
  ctx.translate(0, bob + 8);
  ctx.rotate(sway);
  ctx.scale(isBruiser ? 1.24 : 1.16, isBruiser ? 1.20 : 1.16);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#090d16';

  // Flared captain coat-tails behind legs
  if (isCaptain) {
    ctx.fillStyle = '#7f1d1d';
    ctx.beginPath();
    ctx.moveTo(-12, 2);
    ctx.lineTo(-19, 18);
    ctx.lineTo(-6, 16);
    ctx.lineTo(0, 8);
    ctx.lineTo(6, 16);
    ctx.lineTo(19, 18);
    ctx.lineTo(12, 2);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  }

  // Articulated legs + cuffed pirate boots
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.roundRect(-11 + stride * 0.4, 4, 8, 12, 3);
  ctx.roundRect(3 - stride * 0.4, 4, 8, 12, 3);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.roundRect(-12 + stride * 0.4, 12, 9, 8, 2);
  ctx.roundRect(3 - stride * 0.4, 12, 9, 8, 2);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#78350f';
  ctx.fillRect(-12.5 + stride * 0.4, 11, 10, 3);
  ctx.fillRect(2.5 - stride * 0.4, 11, 10, 3);

  // V-tapered broad-shouldered torso & cinched waist
  const topW = isBruiser ? 19 : 16;
  const waistW = isBruiser ? 13 : 10;
  ctx.fillStyle = isCaptain ? '#991b1b' : isBruiser ? '#334155' : '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(-topW, -14);
  ctx.lineTo(topW, -14);
  ctx.lineTo(waistW, 5);
  ctx.lineTo(-waistW, 5);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  if (!isCaptain && !isBruiser) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-14, -9, 28, 2.6);
    ctx.fillRect(-12, -3, 24, 2.6);
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.moveTo(-topW, -14); ctx.lineTo(-8, -14); ctx.lineTo(-5, 5); ctx.lineTo(-waistW, 5);
    ctx.moveTo(topW, -14); ctx.lineTo(8, -14); ctx.lineTo(5, 5); ctx.lineTo(waistW, 5);
    ctx.closePath(); ctx.fill();
  } else if (isCaptain) {
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(-5, -14); ctx.lineTo(5, -14); ctx.lineTo(3, 2); ctx.lineTo(-3, 2);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-6, -13); ctx.lineTo(-4, 4);
    ctx.moveTo(6, -13); ctx.lineTo(4, 4);
    ctx.stroke();
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 2;
  } else {
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-15, -13); ctx.lineTo(11, 4);
    ctx.stroke();
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 2;
  }

  // Sash & gold buckle belt
  ctx.fillStyle = isCaptain ? '#f59e0b' : '#dc2626';
  ctx.fillRect(-waistW - 0.5, 1, waistW * 2 + 1, 4.5);
  ctx.strokeRect(-waistW - 0.5, 1, waistW * 2 + 1, 4.5);
  ctx.fillStyle = '#fde047';
  ctx.fillRect(-3.5, 0.5, 7, 5.5);
  ctx.strokeRect(-3.5, 0.5, 7, 5.5);

  // Rear arm (hook or fist)
  ctx.save();
  ctx.translate(topW - 1, -11);
  ctx.rotate(-slash * 0.4);
  ctx.fillStyle = isCaptain ? '#991b1b' : skinCol;
  ctx.beginPath(); ctx.roundRect(-2, 0, 6.5, 13, 3); ctx.fill(); ctx.stroke();
  if (isBruiser) {
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(1.5, 16, 4, 0, Math.PI * 1.4); ctx.stroke();
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 2;
  }
  ctx.restore();

  // Head, beard/eyepatch & tricorn/bandana
  ctx.fillStyle = skinCol;
  ctx.beginPath(); ctx.arc(0, -22, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  if (isCaptain || isBruiser) {
    ctx.fillStyle = isCaptain ? '#1e1b4b' : '#451a03';
    ctx.beginPath();
    ctx.arc(0, -20, 9.5, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.fill();
  }

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(-5, -24, 3, 3);
  if (isCaptain || isBruiser) {
    ctx.beginPath(); ctx.arc(3.5, -22.5, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-8, -26); ctx.lineTo(8, -20); ctx.stroke();
    ctx.lineWidth = 2;
  } else {
    ctx.fillRect(2, -24, 3, 3);
  }

  if (isCaptain) {
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath();
    ctx.moveTo(-19, -27);
    ctx.quadraticCurveTo(0, -24, 19, -27);
    ctx.lineTo(11, -37);
    ctx.quadraticCurveTo(0, -33, -11, -37);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-3, -33, 6, 3);
  } else {
    ctx.fillStyle = isBruiser ? '#0f172a' : '#dc2626';
    ctx.beginPath();
    ctx.arc(0, -24, 10, Math.PI, 0);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    const flutter = Math.sin(p * 1.5) * 2.5;
    ctx.beginPath();
    ctx.moveTo(9, -25); ctx.lineTo(16, -27 + flutter); ctx.lineTo(14, -22 + flutter);
    ctx.closePath(); ctx.fill();
  }

  // Front sword arm + curved cutlass
  ctx.save();
  ctx.translate(-topW + 1, -11);
  ctx.rotate(slash);
  ctx.fillStyle = isCaptain ? '#991b1b' : skinCol;
  ctx.beginPath(); ctx.roundRect(-4.5, 0, 6.5, 13, 3); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#facc15';
  ctx.fillRect(-7, 11, 11, 3);
  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.moveTo(-3, 11);
  ctx.quadraticCurveTo(-11, -4, -5, -18);
  ctx.quadraticCurveTo(-2, -5, 1, 11);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.restore();

  ctx.restore();
}

function drawFourArmedTreant(isBoss = false, boost = 0, paletteOverride = null) {
  const phase = tick * (0.065 + boost * 0.06);
  const upperArmSwing = Math.sin(phase) * 0.16;
  const lowerArmSwing = Math.sin(phase + 1.1) * 0.14;
  // Head uses only a slight vertical rise and fall like heavy breathing (no horizontal/circular sway)
  const headBreathY = Math.sin(phase * 0.85) * 2.2;
  const bangSwing = Math.sin(phase * 1.15) * 4.5;
  const vineSwing = Math.sin(phase * 0.85 + 0.7) * 6.5;
  const legBob = Math.sin(phase) * 1.5;

  const pal = paletteOverride || {
    outline: '#071a05',
    darkWood: '#0f380c',
    midWood: '#164d11',
    shoulderBrown: '#423315',
    leafGreen: '#15991c',
    leafBright: '#22c55e',
    eyeCol: '#facc15'
  };
  const { outline, darkWood, midWood, shoulderBrown, leafGreen, leafBright, eyeCol } = pal;

  ctx.save();
  ctx.translate(0, -14);
  ctx.scale(isBoss ? 1.05 : 1.18, isBoss ? 1.05 : 1.18);
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = outline;

  // 1. Upper Pair of Arms
  [-1, 1].forEach(dir => {
    ctx.save();
    ctx.translate(dir * 16, -18);
    ctx.rotate(dir * upperArmSwing);

    ctx.fillStyle = darkWood;
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(dir * 14, -14);
    ctx.lineTo(dir * 32, -12);
    ctx.lineTo(dir * 32, -4);
    ctx.lineTo(dir * 16, -6);
    ctx.lineTo(0, 4);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(dir * 32, -12);
    ctx.lineTo(dir * 44, -13);
    ctx.lineTo(dir * 35, -9);
    ctx.lineTo(dir * 46, -5);
    ctx.lineTo(dir * 34, -6);
    ctx.lineTo(dir * 42, -2);
    ctx.lineTo(dir * 32, -4);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.restore();
  });

  // 2. Legs & Rooted Feet
  [-1, 1].forEach(dir => {
    ctx.fillStyle = darkWood;
    ctx.beginPath();
    ctx.moveTo(dir * 6, 12);
    ctx.lineTo(dir * 18, 12);
    ctx.lineTo(dir * 21, 28 + legBob);
    ctx.lineTo(dir * 19, 36);
    ctx.lineTo(dir * 25, 36);
    ctx.lineTo(dir * 11, 36);
    ctx.lineTo(dir * 11, 28 + legBob);
    ctx.lineTo(dir * 6, 16);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  });

  // 3. Trunk Torso
  ctx.fillStyle = midWood;
  ctx.beginPath();
  ctx.moveTo(-16, -22);
  ctx.lineTo(16, -22);
  ctx.lineTo(15, 6);
  ctx.lineTo(18, 14);
  ctx.lineTo(-18, 14);
  ctx.lineTo(-15, 6);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  // 4. Lower Pair of Arms
  [-1, 1].forEach(dir => {
    ctx.save();
    ctx.translate(dir * 17, -14);
    ctx.rotate(dir * lowerArmSwing);

    ctx.fillStyle = midWood;
    ctx.beginPath();
    ctx.moveTo(0, -3);
    ctx.lineTo(dir * 12, 8);
    ctx.lineTo(dir * 10, 24);
    ctx.lineTo(dir * 3, 24);
    ctx.lineTo(dir * 4, 10);
    ctx.lineTo(0, 5);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(dir * 3, 24);
    ctx.lineTo(dir * 1, 35);
    ctx.lineTo(dir * 6, 27);
    ctx.lineTo(dir * 7, 38);
    ctx.lineTo(dir * 9, 27);
    ctx.lineTo(dir * 13, 34);
    ctx.lineTo(dir * 10, 24);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.restore();
  });

  // 5. Flared Brown Shoulder Caps + Mushrooms Growing From Shoulders + Hanging Vines
  [-1, 1].forEach(dir => {
    ctx.fillStyle = shoulderBrown;
    ctx.beginPath();
    ctx.moveTo(dir * 8, -22);
    ctx.lineTo(dir * 21, -21);
    ctx.lineTo(dir * 33, -13);
    ctx.lineTo(dir * 11, -13);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    const shX = dir * 21;
    const shY = -20;
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(shX - 1.5, shY - 7, 3, 7);
    ctx.fillRect(shX + dir * 4 - 1, shY - 5, 2.2, 5);

    ctx.fillStyle = isBoss ? '#e879f9' : '#f43f5e';
    ctx.beginPath();
    ctx.ellipse(shX, shY - 7, 6.5, 3.2, 0, Math.PI, 0);
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = isBoss ? '#38bdf8' : '#facc15';
    ctx.beginPath();
    ctx.ellipse(shX + dir * 4, shY - 5, 4.5, 2.3, 0, Math.PI, 0);
    ctx.fill(); ctx.stroke();

    ctx.strokeStyle = leafBright;
    ctx.lineWidth = 2;
    for (let hv = 0; hv < 2; hv++) {
      const vx = dir * (23 + hv * 6);
      const vy = -13;
      const vLen = 18 + hv * 6;
      ctx.beginPath();
      ctx.moveTo(vx, vy);
      ctx.quadraticCurveTo(vx + vineSwing * 0.5, vy + vLen * 0.5, vx + vineSwing, vy + vLen);
      ctx.stroke();
    }
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.6;
  });

  // 6. Head (Vertical Breathing Rise & Fall Only) & Swinging Tree-Vine Bangs
  ctx.save();
  ctx.translate(0, headBreathY);

  ctx.fillStyle = '#140c05';
  ctx.beginPath();
  ctx.roundRect(-10, -33, 20, 17, 3);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = eyeCol;
  [-4.5, 4.5].forEach(ex => {
    ctx.beginPath();
    ctx.moveTo(ex, -29);
    ctx.lineTo(ex + 2.6, -24.5);
    ctx.lineTo(ex, -20);
    ctx.lineTo(ex - 2.6, -24.5);
    ctx.closePath();
    ctx.fill();
  });

  // Leafy swinging beard matching his swinging hair (`leafBright` & `bangSwing`)!
  ctx.fillStyle = leafBright;
  ctx.beginPath();
  ctx.moveTo(-10, -18);
  ctx.lineTo(-7 + bangSwing * 0.75, -5);
  ctx.lineTo(-3 + bangSwing * 0.45, -13);
  ctx.lineTo(bangSwing * 0.9, -4);
  ctx.lineTo(3 + bangSwing * 0.45, -13);
  ctx.lineTo(7 + bangSwing * 0.75, -5);
  ctx.lineTo(10, -18);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = leafGreen;
  ctx.beginPath();
  ctx.moveTo(-12, -31);
  ctx.lineTo(-12, -42);
  ctx.lineTo(-5, -38);
  ctx.lineTo(-4, -46);
  ctx.lineTo(4, -39);
  ctx.lineTo(9, -46);
  ctx.lineTo(11, -31);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = leafBright;
  ctx.beginPath();
  ctx.moveTo(-11, -35);
  ctx.lineTo(-15 + bangSwing * 0.7, -14);
  ctx.lineTo(-10 + bangSwing * 0.4, -22);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-2, -36);
  ctx.lineTo(bangSwing, -13);
  ctx.lineTo(2, -36);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(11, -35);
  ctx.lineTo(15 + bangSwing * 0.7, -14);
  ctx.lineTo(10 + bangSwing * 0.4, -22);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
  ctx.restore();
}

function drawArticulatedArm(sx, sy, ang1, len1, ang2, len2, w1, w2, col1, col2, strokeCol = '#090d16') {
  const ex = sx + Math.cos(ang1) * len1;
  const ey = sy + Math.sin(ang1) * len1;
  const wx = ex + Math.cos(ang1 + ang2) * len2;
  const wy = ey + Math.sin(ang1 + ang2) * len2;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = strokeCol; ctx.lineWidth = w1 + 3;
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.strokeStyle = col1; ctx.lineWidth = w1;
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();

  ctx.strokeStyle = strokeCol; ctx.lineWidth = w2 + 3;
  ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(wx, wy); ctx.stroke();
  ctx.strokeStyle = col2; ctx.lineWidth = w2;
  ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(wx, wy); ctx.stroke();
  ctx.restore();
  return { ex, ey, wx, wy, totalAng: ang1 + ang2 };
}

function getEnemyAttackProgress() {
  if (!state.enemyAttackStart) return 0;
  const elapsed = performance.now() - state.enemyAttackStart;
  if (elapsed < 0 || elapsed > 1050) return 0;
  return elapsed / 1050;
}
function getForwardDownwardSwing(atk) {
  if (atk <= 0) return 0;
  if (atk < 0.25) return -Math.sin((atk / 0.25) * (Math.PI / 2)) * 0.35;
  if (atk < 0.60) {
    const p = (atk - 0.25) / 0.35;
    return -0.35 + Math.sin(p * (Math.PI / 2)) * 1.35;
  }
  const rec = (atk - 0.60) / 0.40;
  return Math.cos(rec * (Math.PI / 2)) * 1.0;
}

function drawWarMammoth(atk) {
  const stride = tick * 0.085;
  const stomp = Math.abs(Math.sin(stride)) * -3.5;
  const lunge = atk > 0 ? Math.sin(Math.min(1, atk / 0.85) * Math.PI) * 18 : 0;
  const legA = Math.sin(stride) * 7;
  const legB = Math.sin(stride + Math.PI) * 7;
  const bannerWave = Math.sin(tick * 0.14) * 5;

  ctx.save();
  ctx.translate(-lunge, stomp);
  ctx.scale(0.95, 0.95);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#1c1917';

  ctx.fillStyle = '#3b2314';
  ctx.beginPath();
  ctx.roundRect(-36 + legB * 0.5, 4, 15, 28, 5);
  ctx.roundRect(14 + legA * 0.5, 4, 15, 28, 5);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#4a2c18';
  ctx.beginPath();
  ctx.ellipse(4, -12, 52, 30, -0.05, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#361f10';
  for (let fx = -38; fx <= 42; fx += 9) {
    ctx.beginPath();
    ctx.moveTo(fx - 4, 12);
    ctx.lineTo(fx, 21 + Math.sin(stride + fx) * 1.5);
    ctx.lineTo(fx + 5, 12);
    ctx.closePath();
    ctx.fill();
  }

  ctx.fillStyle = '#5c371f';
  ctx.beginPath();
  ctx.roundRect(-28 + legA * 0.65, 5, 16, 28, 5);
  ctx.roundRect(22 + legB * 0.65, 5, 16, 28, 5);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(-27 + legA * 0.65, 29, 4, 4);
  ctx.fillRect(-20 + legA * 0.65, 29, 4, 4);
  ctx.fillRect(23 + legB * 0.65, 29, 4, 4);
  ctx.fillRect(30 + legB * 0.65, 29, 4, 4);

  ctx.fillStyle = '#854d0e';
  ctx.beginPath();
  ctx.roundRect(-24, -36, 62, 34, 8);
  ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 1.4;
  for (let by = -28; by <= -8; by += 8) {
    ctx.beginPath(); ctx.moveTo(-22, by); ctx.lineTo(36, by); ctx.stroke();
  }
  ctx.strokeStyle = '#1c1917';
  ctx.lineWidth = 2;

  [-14, 2, 18, 32].forEach((bx, idx) => {
    const sway = Math.sin(tick * 0.1 + idx) * 2.2;
    ctx.fillStyle = '#0f766e';
    ctx.beginPath();
    ctx.moveTo(bx - 6, -6);
    ctx.lineTo(bx + 6, -6);
    ctx.lineTo(bx + 6 + sway, 15);
    ctx.lineTo(bx + sway, 19);
    ctx.lineTo(bx - 6 + sway, 15);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#99f6e4';
    ctx.beginPath();
    ctx.arc(bx + sway * 0.5, 4, 3.6, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(-14, -35); ctx.lineTo(-8, -86);
  ctx.moveTo(26, -35);  ctx.lineTo(20, -86);
  ctx.moveTo(-12, -56); ctx.lineTo(23, -72);
  ctx.moveTo(23, -56);  ctx.lineTo(-10, -72);
  ctx.stroke();

  [
    { y: -42, x1: -20, x2: 32 },
    { y: -64, x1: -16, x2: 28 },
    { y: -86, x1: -12, x2: 24 }
  ].forEach((tier, tIdx) => {
    ctx.fillStyle = '#92400e';
    ctx.strokeStyle = '#1c1917';
    ctx.lineWidth = 1.6;
    ctx.fillRect(tier.x1, tier.y - 6, tier.x2 - tier.x1, 7);
    ctx.strokeRect(tier.x1, tier.y - 6, tier.x2 - tier.x1, 7);

    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(tier.x1 - 2, tier.y - 6); ctx.lineTo(tier.x1 + 1, tier.y - 16); ctx.lineTo(tier.x1 + 4, tier.y - 6);
    ctx.moveTo(tier.x2 - 4, tier.y - 6); ctx.lineTo(tier.x2 - 1, tier.y - 16); ctx.lineTo(tier.x2 + 2, tier.y - 6);
    ctx.fill();

    if (tIdx === 1) {
      ctx.fillStyle = '#14b8a6';
      ctx.beginPath();
      ctx.moveTo(tier.x1, tier.y);
      ctx.quadraticCurveTo(tier.x1 - 14, tier.y + 8 + bannerWave * 0.4, tier.x1 - 10, tier.y + 18);
      ctx.lineTo(tier.x1 + 2, tier.y + 12);
      ctx.closePath();
      ctx.fill();
    }
  });

  [-6, 6, 18].forEach((px, pIdx) => {
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(px, -92); ctx.lineTo(px, -116); ctx.stroke();
    ctx.fillStyle = '#2dd4bf';
    ctx.beginPath();
    ctx.moveTo(px, -116);
    ctx.lineTo(px + 13, -113 + Math.sin(tick * 0.16 + pIdx) * 3);
    ctx.lineTo(px, -108);
    ctx.closePath();
    ctx.fill();
  });

  ctx.strokeStyle = '#a16207';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(4, -46); ctx.lineTo(-92, -62 - lunge * 0.25);
  ctx.moveTo(10, -56); ctx.lineTo(-84, -74 - lunge * 0.25);
  ctx.stroke();
  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.moveTo(-92, -64 - lunge * 0.25); ctx.lineTo(-104, -63 - lunge * 0.25); ctx.lineTo(-92, -60 - lunge * 0.25);
  ctx.moveTo(-84, -76 - lunge * 0.25); ctx.lineTo(-96, -75 - lunge * 0.25); ctx.lineTo(-84, -72 - lunge * 0.25);
  ctx.fill();

  ctx.save();
  ctx.translate(-44, -22);
  ctx.rotate(atk > 0 ? Math.sin(atk * Math.PI) * -0.14 : 0);

  ctx.fillStyle = '#4a2c18';
  ctx.strokeStyle = '#1c1917';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, 18, 20, 0.1, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#a16207';
  ctx.beginPath();
  ctx.roundRect(-16, -18, 26, 28, 7);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#14b8a6';
  ctx.beginPath(); gArcX = -6; ctx.arc(gArcX, -6, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(-10, -18); ctx.lineTo(-8, -25); ctx.lineTo(-5, -18);
  ctx.moveTo(-2, -18);  ctx.lineTo(0, -25);  ctx.lineTo(3, -18);
  ctx.fill();

  const trunkCurl = Math.sin(tick * 0.12) * 4 + lunge * 0.45;
  ctx.strokeStyle = '#4a2c18';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-10, 10);
  ctx.quadraticCurveTo(-20 - trunkCurl * 0.4, 28, -8 + trunkCurl, 34);
  ctx.stroke();

  [
    { yOff: 12, scaleY: 1.0 },
    { yOff: 8,  scaleY: 0.86 }
  ].forEach(tk => {
    ctx.save();
    ctx.translate(-8, tk.yOff);
    ctx.scale(1, tk.scaleY);
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-34, 18, -46, -12);
    ctx.stroke();

    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.moveTo(-14, 7); ctx.lineTo(-19, 8);
    ctx.moveTo(-28, 6); ctx.lineTo(-33, 3);
    ctx.stroke();
    ctx.restore();
  });

  ctx.fillStyle = '#fde047';
  ctx.beginPath(); ctx.arc(-7, -2, 2.5, 0, Math.PI * 2); ctx.fill();

  ctx.restore();
  ctx.restore();
}

function drawWampaYeti(atk) {
  const breath = Math.sin(tick * 0.085) * 2.2;
  const swing = getForwardDownwardSwing(atk);
  const slamImpact = Math.max(0, swing);

  ctx.save();
  ctx.scale(1.12, 1.12);
  ctx.lineWidth = 2.1;
  ctx.strokeStyle = '#1e293b';

  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.roundRect(-22, 6, 16, 22, 6);
  ctx.roundRect(6, 6, 16, 22, 6);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1e293b';
  [-20, -14, -9, 8, 14, 19].forEach(cx => { ctx.fillRect(cx, 25, 3, 4); });

  ctx.save();
  ctx.translate(0, breath * 0.5 + slamImpact * 4);
  ctx.rotate(-slamImpact * 0.14);

  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(-26, -24);
  ctx.quadraticCurveTo(0, -30, 26, -24);
  ctx.lineTo(22, 10);
  ctx.lineTo(-22, 10);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-12, -10); ctx.lineTo(-6, -4); ctx.lineTo(0, -11); ctx.lineTo(6, -4); ctx.lineTo(12, -10);
  ctx.moveTo(-10, 0);   ctx.lineTo(-4, 5);  ctx.lineTo(4, 5);   ctx.lineTo(10, 0);
  ctx.stroke();
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2.1;

  ctx.save();
  ctx.translate(25, -18);
  ctx.rotate(-0.22 - swing * 0.35);
  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath(); ctx.roundRect(-5, 0, 12, 26, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#334155';
  ctx.beginPath(); ctx.arc(1, 27, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(-2, -31);
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath(); ctx.arc(0, 0, 13.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-10, -9); ctx.lineTo(-13, -18); ctx.lineTo(-4, -12);
  ctx.moveTo(10, -9);  ctx.lineTo(13, -18);  ctx.lineTo(4, -12);
  ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-10, -5); ctx.quadraticCurveTo(-22, -7, -19, 3);
  ctx.moveTo(10, -5);  ctx.quadraticCurveTo(22, -7, 19, 3);
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.beginPath(); ctx.arc(-5, -2, 2.3, 0, Math.PI * 2); ctx.arc(4, -2, 2.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(-6, -3, 2, 2); ctx.fillRect(3, -3, 2, 2);

  ctx.fillStyle = '#7f1d1d';
  ctx.beginPath(); ctx.ellipse(-1, 5.5, 5.5, 4.2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(-5, 2.5); ctx.lineTo(-3.5, 6); ctx.lineTo(-2, 2.5);
  ctx.moveTo(1, 2.5);  ctx.lineTo(2.5, 6);  ctx.lineTo(4, 2.5);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(-25, -18);
  ctx.rotate(0.42 + swing * 0.92);

  ctx.fillStyle = '#f8fafc';
  ctx.beginPath(); ctx.roundRect(-7, 0, 14, 26, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1e293b';
  ctx.beginPath(); ctx.arc(0, 27, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.save();
  ctx.translate(0, 27);
  ctx.rotate(2.05 - swing * 1.25);
  ctx.fillStyle = '#e2e8f0';
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(-3.5, -4, 7, 30, 3);
  ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.arc(-4, 27, 5.5, 0, Math.PI * 2);
  ctx.arc(4, 27, 5.5, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.moveTo(-6, 26); ctx.lineTo(-12, 33); ctx.lineTo(-2, 31);
  ctx.moveTo(5, 27);  ctx.lineTo(11, 34);  ctx.lineTo(1, 32);
  ctx.fill();
  ctx.restore();

  ctx.restore();
  ctx.restore();

  if (slamImpact > 0.65) {
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.9)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(-44, 28, 24, 6, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#bae6fd';
    [-58, -48, -34, -26].forEach((ix, idx) => {
      ctx.fillRect(ix, 19 - (idx % 2) * 6, 4, 4);
    });
    ctx.restore();
  }

  ctx.restore();
}

const OGRE_VARIANTS = [
  { id: 'maul',       skin: '#6b7c3f', skinDark: '#4d5b2b', armor: '#475569', trim: '#991b1b', hair: '#1c1917', weapon: 'spiked_club' },
  { id: 'cleaver',    skin: '#7c583a', skinDark: '#593d26', armor: '#78350f', trim: '#d97706', hair: '#090d16', weapon: 'cleaver' },
  { id: 'juggernaut', skin: '#556b47', skinDark: '#3b4c30', armor: '#334155', trim: '#f59e0b', hair: '#292524', weapon: 'warhammer' },
  { id: 'berserker',  skin: '#854d36', skinDark: '#5e3322', armor: '#7f1d1d', trim: '#fde047', hair: '#450a0a', weapon: 'twin_axe' }
];

function drawWarriorOgre(variantIdx = 0, atk = 0) {
  const v = OGRE_VARIANTS[variantIdx % OGRE_VARIANTS.length];
  const breath = Math.sin(tick * 0.09 + variantIdx) * 2.0;
  const swing = getForwardDownwardSwing(atk);
  const slamImpact = Math.max(0, swing);

  ctx.save();
  ctx.scale(1.16, 1.16);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#090d16';

  ctx.fillStyle = v.skinDark;
  ctx.beginPath();
  ctx.roundRect(-18, 6, 13, 21, 4);
  ctx.roundRect(5, 6, 13, 21, 4);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(-19, 19, 15, 8);
  ctx.fillRect(4, 19, 15, 8);

  ctx.save();
  ctx.translate(0, breath * 0.5 + slamImpact * 3.5);
  ctx.rotate(-slamImpact * 0.14);

  ctx.fillStyle = v.skin;
  ctx.beginPath();
  ctx.moveTo(-22, -20);
  ctx.lineTo(22, -20);
  ctx.lineTo(17, 10);
  ctx.lineTo(-17, 10);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  ctx.strokeStyle = v.armor;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(-18, -19); ctx.lineTo(14, 7);
  ctx.moveTo(18, -19);  ctx.lineTo(-14, 7);
  ctx.stroke();

  ctx.fillStyle = v.trim;
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 1.8;
  ctx.fillRect(-18, 4, 36, 6);
  ctx.strokeRect(-18, 4, 36, 6);
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(-4, 3, 8, 8);

  ctx.save();
  ctx.translate(23, -15);
  ctx.rotate(-0.25 - swing * 0.35);
  ctx.fillStyle = v.skin;
  ctx.beginPath(); ctx.roundRect(-4, 0, 10, 22, 5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = v.armor;
  ctx.fillRect(-4.5, 13, 11, 7);
  ctx.restore();

  [[-21, -18, -0.25], [21, -18, 0.25]].forEach(([px, py, rot]) => {
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rot);
    ctx.fillStyle = v.armor;
    ctx.beginPath(); ctx.roundRect(-9, -6, 18, 12, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(-4, -6); ctx.lineTo(-2, -14); ctx.lineTo(1, -6);
    ctx.moveTo(3, -6);  ctx.lineTo(5, -13);  ctx.lineTo(7, -6);
    ctx.fill();
    ctx.restore();
  });

  ctx.save();
  ctx.translate(0, -28);
  ctx.fillStyle = v.skin;
  ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.fillStyle = v.hair;
  ctx.beginPath(); ctx.arc(0, -12, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.fillStyle = v.skinDark;
  ctx.fillRect(-9, -4, 18, 3);
  ctx.fillStyle = '#fde047';
  ctx.fillRect(-6, -2, 3, 2.5);
  ctx.fillRect(2, -2, 3, 2.5);

  ctx.fillStyle = '#1c1917';
  ctx.fillRect(-6, 4, 11, 3.5);
  ctx.fillStyle = '#fef3c7';
  ctx.beginPath();
  ctx.moveTo(-6, 6); ctx.lineTo(-4.5, 0.5); ctx.lineTo(-3, 6);
  ctx.moveTo(3, 6);  ctx.lineTo(4.5, 0.5);  ctx.lineTo(6, 6);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(-23, -15);
  ctx.rotate(0.40 + swing * 0.95);

  ctx.fillStyle = v.skin;
  ctx.beginPath(); ctx.roundRect(-5, 0, 11, 22, 5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = v.armor;
  ctx.fillRect(-5.5, 13, 12, 7);

  ctx.save();
  ctx.translate(0, 22);
  ctx.rotate(2.08 - swing * 1.28);
  ctx.fillStyle = '#451a03';
  ctx.fillRect(-2.5, -3, 5, 28);
  ctx.strokeRect(-2.5, -3, 5, 28);

  if (v.weapon === 'spiked_club') {
    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.moveTo(-5, 10); ctx.lineTo(5, 10); ctx.lineTo(8, 28); ctx.lineTo(-8, 28);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(-7, 18); ctx.lineTo(-13, 16); ctx.lineTo(-7, 22);
    ctx.moveTo(7, 18);  ctx.lineTo(13, 16);  ctx.lineTo(7, 22);
    ctx.fill();
  } else if (v.weapon === 'cleaver') {
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.moveTo(-2, 8); ctx.lineTo(-14, 12); ctx.lineTo(-12, 30); ctx.lineTo(2, 28);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (v.weapon === 'warhammer') {
    ctx.fillStyle = '#475569';
    ctx.fillRect(-11, 18, 22, 11);
    ctx.strokeRect(-11, 18, 22, 11);
  } else {
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.arc(0, 22, 12, Math.PI * 0.15, Math.PI * 0.85);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();

  ctx.restore();
  ctx.restore();

  if (slamImpact > 0.65) {
    ctx.save();
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.88)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(-38, 27, 20, 5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

function drawBoneCaptainJuggernaut(atk) {
  let pose = 0;
  if (atk > 0) {
    if (atk < 0.22) pose = atk / 0.22;
    else if (atk < 0.78) pose = 1;
    else pose = Math.max(0, 1 - (atk - 0.78) / 0.22);
  }
  const idleBreath = (1 - pose) * Math.sin(tick * 0.07) * 1.4;

  ctx.save();
  ctx.scale(1.16, 1.16);
  ctx.lineWidth = 1.9;
  ctx.strokeStyle = '#090d16';

  const lHipX = -11 - pose * 4, lHipY = 8 + pose * 4;
  const lKneeX = -13 - pose * 8, lKneeY = 19 + pose * 2;
  const lFootX = -14 - pose * 7, lFootY = 28;

  const rHipX = 11 + pose * 3, rHipY = 8 + pose * 4;
  const rKneeX = 12 + pose * 10, rKneeY = 19 + pose * 2;
  const rFootX = 13 + pose * 13, rFootY = 28;

  const drawArmoredLeg = (hx, hy, kx, ky, fx, fy) => {
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(kx, ky); ctx.stroke();
    ctx.strokeStyle = '#57534e'; ctx.lineWidth = 6.5;
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(kx, ky); ctx.stroke();

    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 9.5;
    ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke();
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke();

    ctx.fillStyle = '#94a3b8'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(kx, ky - 5); ctx.lineTo(kx + 5, ky); ctx.lineTo(kx, ky + 5); ctx.lineTo(kx - 5, ky); ctx.closePath(); ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.roundRect(fx - 7, fy - 3, 12, 6, 2); ctx.fill(); ctx.stroke();
  };

  drawArmoredLeg(rHipX, rHipY, rKneeX, rKneeY, rFootX, rFootY);
  drawArmoredLeg(lHipX, lHipY, lKneeX, lKneeY, lFootX, lFootY);

  const torsoX = -pose * 5;
  const torsoY = -6 + pose * 6 + idleBreath;
  const torsoLean = -pose * 0.24;

  ctx.save();
  ctx.translate(torsoX, torsoY);
  ctx.rotate(torsoLean);

  ctx.fillStyle = '#475569'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(-20, 8, 17, 9, 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(3, 8, 17, 9, 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#cbd5e1';
  [-15, -9, 8, 14].forEach(rx => { ctx.fillRect(rx, 11, 2, 2); });

  ctx.fillStyle = '#991b1b';
  ctx.beginPath(); ctx.moveTo(-21, 3); ctx.lineTo(21, 3); ctx.lineTo(19, 10); ctx.lineTo(-19, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 9); ctx.lineTo(5, 22); ctx.lineTo(-2, 20); ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#94a3b8';
  ctx.beginPath();
  ctx.moveTo(-19, -15); ctx.quadraticCurveTo(0, -19, 19, -15);
  ctx.lineTo(21, 4); ctx.quadraticCurveTo(0, 7, -21, 4);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath(); ctx.ellipse(-6, -6, 8, 6, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-10, -4); ctx.lineTo(-2, -1); ctx.stroke();

  ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-17, -13); ctx.lineTo(0, -9); ctx.lineTo(17, -13);
  ctx.moveTo(-14, 3); ctx.lineTo(0, -3); ctx.lineTo(14, 3);
  ctx.stroke();

  ctx.fillStyle = '#b45309'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(-13, -19, 26, 7, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1e293b';
  [-7, 0, 7].forEach(dx => { ctx.fillRect(dx - 1.5, -17, 3, 3); });

  if (pose < 0.5) {
    const rHand = drawArticulatedArm(-20, -11, 1.75, 11, -0.35, 10, 8.5, 7.5, '#991b1b', '#78350f');
    ctx.fillStyle = '#f8fafc'; ctx.fillRect(-24, -8, 6, 3);
    ctx.fillStyle = '#475569'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(rHand.wx - 4, rHand.wy - 3, 8, 7, 2); ctx.fill(); ctx.stroke();

    const lHand = drawArticulatedArm(20, -11, 1.15, 10, -2.35, 11, 8.5, 7.5, '#991b1b', '#78350f');
    ctx.fillStyle = '#f8fafc'; ctx.fillRect(18, -8, 6, 3);

    ctx.save();
    ctx.translate(lHand.wx, lHand.wy);
    ctx.rotate(-0.62);
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3.8;
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, -20); ctx.stroke();
    ctx.fillStyle = '#475569'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-4, -3, 8, 7, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#64748b';
    ctx.beginPath(); ctx.arc(0, -24, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e2e8f0';
    for (let a = 0; a < 7; a++) {
      const ang = (a / 7) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * 8, -24 + Math.sin(ang) * 8);
      ctx.lineTo(Math.cos(ang) * 14.5, -24 + Math.sin(ang) * 14.5);
      ctx.lineTo(Math.cos(ang + 0.35) * 8, -24 + Math.sin(ang + 0.35) * 8);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  } else {
    const backFist = drawArticulatedArm(20, -12, -0.35, 12, 0.45, 10, 8.5, 7.5, '#991b1b', '#78350f');
    ctx.fillStyle = '#475569'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(backFist.wx - 4, backFist.wy - 3, 8, 7, 2); ctx.fill(); ctx.stroke();

    const slamHand = drawArticulatedArm(-20, -10, 1.92, 13, -0.15, 12, 9, 8, '#991b1b', '#78350f');
    ctx.fillStyle = '#f8fafc'; ctx.fillRect(-25, -6, 6, 3);

    ctx.save();
    ctx.translate(slamHand.wx, slamHand.wy);
    ctx.rotate(2.45);
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3.8;
    ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(0, 18); ctx.stroke();
    ctx.fillStyle = '#475569'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-4, -3, 8, 7, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#64748b';
    ctx.beginPath(); ctx.arc(0, 23, 10.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e2e8f0';
    for (let a = 0; a < 7; a++) {
      const ang = (a / 7) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * 9, 23 + Math.sin(ang) * 9);
      ctx.lineTo(Math.cos(ang) * 16, 23 + Math.sin(ang) * 16);
      ctx.lineTo(Math.cos(ang + 0.35) * 9, 23 + Math.sin(ang + 0.35) * 9);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  [[-20, -14, -0.35], [20, -14, 0.35]].forEach(([px, py, rot]) => {
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rot);
    ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(-9, -6, 18, 12, 4); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#d97706'; ctx.lineWidth = 1.5;
    ctx.strokeRect(-7, -4, 14, 8);
    ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-4, -6); ctx.lineTo(-2, -13); ctx.lineTo(1, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(2, -6); ctx.lineTo(5, -12); ctx.lineTo(7, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  });

  const headX = -pose * 3;
  const headY = -23 + pose * 3;
  ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(headX, headY, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#64748b';
  ctx.beginPath(); ctx.arc(headX, headY - 1, 8.8, Math.PI, 0); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#d97706';
  ctx.fillRect(headX - 8.5, headY - 3, 17, 2.5);
  ctx.fillRect(headX - 1.5, headY - 3, 3, 5);
  ctx.fillStyle = '#090d16';
  ctx.fillRect(headX - 5, headY, 3, 3);
  ctx.fillRect(headX + 2, headY, 3, 3);
  ctx.fillRect(headX - 4, headY + 5, 8, 2);

  ctx.restore();

  if (pose > 0.72) {
    // Spawn a persistent ground crater when the mace smashes into the ground!
    if (!state._lastMaceSmashTick || (tick - state._lastMaceSmashTick) > 35) {
      state._lastMaceSmashTick = tick;
      if (!Array.isArray(state.groundCraters)) state.groundCraters = [];
      const baseEx = Math.min(W - 95, W * 0.78);
      state.groundCraters.push({
        x: baseEx - 38,
        y: H - 35,
        realm: state.activeRealm,
        bornTick: tick
      });
      if (state.groundCraters.length > 8) state.groundCraters.shift();
      if (typeof audio !== 'undefined') audio.tone(95, 'sawtooth', 0.22, 0, 0.22);
    }

    ctx.save();
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.85)';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.ellipse(-34, 28, 22, 5.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    // Flying rock debris chunks on impact
    ctx.fillStyle = '#78716c';
    [-46, -38, -26, -20].forEach((rx, idx) => {
      ctx.fillRect(rx, 20 - (idx % 2) * 6, 4, 3);
    });
    ctx.restore();
  }

  ctx.restore();
}

function drawHowlingMadman(atk) {
  // Inspired by Darkest Dungeon Madman: tattered straightjacket with dangling buckled straps,
  // ragged trousers, wild hair, clutching head while howling, and pointing with a black shadowy tentacle!
  const isPointing = atk > 0.15;
  const twitch = Math.sin(tick * 0.28) * 1.6;
  const strapSway = Math.sin(tick * 0.12) * 3.5;

  ctx.save();
  ctx.translate(twitch, 0);
  ctx.lineWidth = 1.9;
  ctx.strokeStyle = '#090d16';

  // Ragged dark trousers with exposed bruised knees & sandals
  ctx.fillStyle = '#44403c';
  ctx.beginPath();
  ctx.moveTo(-11, 5); ctx.lineTo(-2, 5); ctx.lineTo(-4, 23); ctx.lineTo(-13, 21); ctx.closePath();
  ctx.moveTo(2, 5); ctx.lineTo(11, 5); ctx.lineTo(13, 22); ctx.lineTo(4, 23); ctx.closePath();
  ctx.fill(); ctx.stroke();

  // Exposed knees & ragged trouser tears
  ctx.fillStyle = '#c29b82';
  ctx.fillRect(-10, 12, 5, 4);
  ctx.fillRect(5, 13, 5, 4);
  ctx.fillRect(-11, 22, 6, 5);
  ctx.fillRect(5, 22, 6, 5);
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(-12, 26, 8, 2.5);
  ctx.fillRect(4, 26, 8, 2.5);

  // Dangling center straightjacket belt strap with metal buckle
  ctx.fillStyle = '#a8a29e';
  ctx.fillRect(-2.5 + strapSway * 0.3, 6, 5, 16);
  ctx.strokeRect(-2.5 + strapSway * 0.3, 6, 5, 16);
  ctx.strokeStyle = '#e2e8f0';
  ctx.strokeRect(-3.5 + strapSway * 0.3, 18, 7, 4);
  ctx.strokeStyle = '#090d16';

  // Tattered straightjacket torso with horizontal straps & central silver buckle
  ctx.fillStyle = '#d6d3d1';
  ctx.beginPath();
  ctx.moveTo(-14, -14); ctx.lineTo(14, -14); ctx.lineTo(12, 8); ctx.lineTo(-12, 8);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  // Horizontal straightjacket binding straps & center buckle
  ctx.strokeStyle = '#57534e'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-13, -9); ctx.lineTo(13, -9);
  ctx.moveTo(-12, -3); ctx.lineTo(12, -3);
  ctx.moveTo(-12, 3); ctx.lineTo(12, 3);
  ctx.stroke();
  ctx.fillStyle = '#94a3b8'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.6;
  ctx.fillRect(-4, -5, 8, 6); ctx.strokeRect(-4, -5, 8, 6);

  // Long dangling straightjacket sleeve straps hanging from shoulders
  ctx.fillStyle = '#a8a29e';
  ctx.beginPath();
  ctx.moveTo(-14, -12); ctx.lineTo(-18 + strapSway, 14); ctx.lineTo(-13 + strapSway, 14); ctx.lineTo(-10, -8);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(14, -12); ctx.lineTo(18 - strapSway, 16); ctx.lineTo(13 - strapSway, 16); ctx.lineTo(10, -8);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  // Gaunted wild-haired head with dark shadowed eye sockets & howling mouth
  ctx.fillStyle = '#c29b82';
  ctx.beginPath(); ctx.arc(0, -22, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  // Spiky wild thinning hair tufts
  ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.5;
  [[-6, -30, -9, -35], [-2, -31, -2, -36], [3, -31, 5, -36], [7, -29, 11, -33]].forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  });

  // Dark hollowed eyes & gritted howling mouth
  ctx.fillStyle = '#090d16';
  ctx.beginPath(); ctx.ellipse(-4, -22, 2.4, 3.0, 0, 0, Math.PI * 2); ctx.ellipse(3, -22, 2.4, 3.0, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(-5, -17, 7, 3);
  ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1;
  ctx.strokeRect(-5, -17, 7, 3);

  if (!isPointing) {
    // Idle pose: both hands clutching his head in madness!
    ctx.fillStyle = '#c29b82'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(-13, -12); ctx.lineTo(-16, -24); ctx.lineTo(-7, -31); ctx.lineTo(-4, -27); ctx.lineTo(-10, -21); ctx.lineTo(-9, -11);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(13, -12); ctx.lineTo(16, -24); ctx.lineTo(7, -31); ctx.lineTo(4, -27); ctx.lineTo(10, -21); ctx.lineTo(9, -11);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else {
    // Attack pose: one hand over mouth, the other outstretched POINTING left + black shadowy tentacle reaching out!
    const reach = Math.sin(Math.min(1, (atk - 0.15) / 0.85) * Math.PI);
    // Right hand clutching face
    ctx.fillStyle = '#c29b82'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(11, -11); ctx.lineTo(8, -21); ctx.lineTo(1, -20); ctx.lineTo(3, -14);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Outstretched pointing left arm toward hero!
    ctx.fillStyle = '#d6d3d1';
    ctx.fillRect(-26, -15, 14, 6); ctx.strokeRect(-26, -15, 14, 6);
    ctx.fillStyle = '#c29b82';
    ctx.beginPath();
    ctx.moveTo(-26, -15); ctx.lineTo(-35, -13.5); ctx.lineTo(-35, -11.5); ctx.lineTo(-26, -10);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Writhing BLACK SHADOWY TENTACLE reaching out from his pointing arm!
    const tentLen = 36 + reach * 88;
    const wave1 = Math.sin(tick * 0.25) * 11;
    const wave2 = Math.cos(tick * 0.22) * 13;
    ctx.save();
    ctx.strokeStyle = 'rgba(9, 13, 22, 0.92)';
    ctx.shadowColor = '#000000';
    ctx.shadowBlur = 8;
    ctx.lineCap = 'round';

    // Main thick shadowy tentacle
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(-28, -12);
    ctx.bezierCurveTo(-28 - tentLen * 0.35, -12 + wave1, -28 - tentLen * 0.7, -12 - wave2, -28 - tentLen, -10 + wave1 * 0.5);
    ctx.stroke();

    // Tapered whipping tip & secondary shadow tendril
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(-28 - tentLen * 0.55, -12 - wave2 * 0.6);
    ctx.quadraticCurveTo(-28 - tentLen * 0.85, -24 + wave1, -28 - tentLen * 1.12, -18 - wave2 * 0.5);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

function drawBoneCourtier(atk) {
  let elbowPhase = 0;
  let splash = 0;
  if (atk > 0) {
    if (atk < 0.38) {
      elbowPhase = -Math.sin((atk / 0.38) * (Math.PI / 2));
    } else {
      const upP = (atk - 0.38) / 0.62;
      elbowPhase = -Math.cos(upP * Math.PI);
      splash = Math.sin(upP * Math.PI);
    }
  }

  const idleSway = Math.sin(tick * 0.08) * 0.03;
  ctx.save();
  ctx.rotate(idleSway - splash * 0.10);
  ctx.lineWidth = 1.8; ctx.strokeStyle = '#090d16';

  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.moveTo(-14, -12); ctx.lineTo(14, -12); ctx.lineTo(19, 25); ctx.lineTo(-19, 25);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#1e293b';
  ctx.beginPath(); ctx.ellipse(0, -12, 16, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillRect(-19, 21, 38, 5);

  ctx.fillStyle = '#facc15';
  [-4, 2, 8, 14].forEach(cy => ctx.fillRect(-4, cy, 8, 2.5));

  const dagHand = drawArticulatedArm(13, -8, 0.9, 11, 0.4, 10, 6.5, 3.8, '#475569', '#e2e8f0');
  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.moveTo(dagHand.wx, dagHand.wy); ctx.lineTo(dagHand.wx + 3, dagHand.wy + 13); ctx.lineTo(dagHand.wx - 3, dagHand.wy + 11);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath(); ctx.arc(0, -22, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#090d16';
  ctx.beginPath(); ctx.arc(-3.5, -22, 2.4, 0, Math.PI * 2); ctx.arc(3.5, -22, 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#dc2626'; ctx.fillRect(-4, -17, 8, 2.5);

  ctx.fillStyle = '#1e293b';
  ctx.beginPath(); ctx.ellipse(0, -29, 15, 4.5, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#facc15';
  ctx.beginPath(); ctx.moveTo(-4, -31); ctx.lineTo(0, -37); ctx.lineTo(4, -31); ctx.closePath(); ctx.fill();

  const upperArmAng = 2.45 + elbowPhase * 0.72;
  const forearmBend = 1.25 - elbowPhase * 0.65;
  const gobHand = drawArticulatedArm(-12, -8, upperArmAng, 12, forearmBend, 11, 6.5, 4.5, '#475569', '#64748b');

  ctx.save();
  ctx.translate(gobHand.wx, gobHand.wy);
  ctx.rotate(-0.15 - splash * 0.95);
  ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(-4, -8); ctx.lineTo(4, -8); ctx.lineTo(2, 0); ctx.lineTo(-2, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillRect(-3, 0, 6, 2);
  ctx.restore();

  if (splash > 0.15) {
    const fly = (atk - 0.38) / 0.62;
    ctx.save();
    for (let d = 0; d < 12; d++) {
      const frac = d / 11;
      const sx = gobHand.wx - 6 - fly * (20 + frac * 44);
      const sy = gobHand.wy - 8 - Math.sin(frac * Math.PI) * 16 + fly * (frac * 24) + (d % 3 - 1) * 4;
      const rad = 2.2 + (d % 3) * 1.2;
      ctx.fillStyle = d % 2 === 0 ? '#991b1b' : '#dc2626';
      ctx.beginPath(); ctx.arc(sx, sy, rad, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  ctx.restore();
}

function drawBoneMilitia(atk) {
  let armAng = -2.25 + Math.sin(tick * 0.09) * 0.08;
  let elbowAng = 0.45;
  let bladeRelAng = -0.35;
  let slashAlpha = 0;
  let stepX = 0;

  if (atk > 0) {
    if (atk < 0.38) {
      const w = Math.sin((atk / 0.38) * (Math.PI / 2));
      armAng = -2.25 + w * 1.15;
      elbowAng = 0.45 + w * 0.45;
      bladeRelAng = -0.35 + w * 0.3;
      stepX = w * 4;
    } else {
      const s = Math.min(1, (atk - 0.38) / 0.45);
      const ease = Math.sin(s * (Math.PI / 2));
      armAng = -1.10 - ease * 2.45;
      elbowAng = 0.90 - ease * 0.75;
      bladeRelAng = -0.05 - ease * 0.35;
      slashAlpha = Math.sin(s * Math.PI);
      stepX = 4 - ease * 13;
    }
  }

  ctx.save();
  ctx.translate(stepX, 0);
  ctx.lineWidth = 1.8; ctx.strokeStyle = '#090d16';

  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.moveTo(-11, 4); ctx.lineTo(11, 4); ctx.lineTo(15, 25); ctx.lineTo(6, 25); ctx.lineTo(0, 13); ctx.lineTo(-6, 25); ctx.lineTo(-15, 25);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1c1917'; ctx.fillRect(-11, 3, 22, 4);

  drawArticulatedArm(9, -10, 0.75 + (stepX * -0.04), 11, 0.55, 10, 4.2, 3.6, '#cbd5e1', '#e2e8f0');

  ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(0, 4); ctx.stroke();
  [-10, -6, -2].forEach(ry => { ctx.beginPath(); ctx.moveTo(-8, ry); ctx.lineTo(8, ry); ctx.stroke(); });
  ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(8, -11, 7, Math.PI, 0); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath(); ctx.arc(0, -21, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#cbd5e1'; ctx.fillRect(-9, -27, 18, 4);
  ctx.fillStyle = '#991b1b'; ctx.fillRect(-9, -26, 18, 1.8);
  ctx.fillStyle = '#090d16';
  ctx.beginPath(); ctx.arc(-3.5, -20, 2.2, 0, Math.PI * 2); ctx.arc(3.5, -20, 2.2, 0, Math.PI * 2); ctx.fill();

  const swHand = drawArticulatedArm(-9, -10, armAng, 12, elbowAng, 11, 4.5, 4, '#e2e8f0', '#cbd5e1');
  const swordAngle = swHand.totalAng + bladeRelAng;

  ctx.save();
  ctx.translate(swHand.wx, swHand.wy);
  ctx.rotate(swordAngle);
  ctx.fillStyle = '#78350f'; ctx.fillRect(-3, -2, 6, 4);
  ctx.fillStyle = '#f59e0b'; ctx.fillRect(2, -5, 3, 10);
  ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(5, -2.5); ctx.lineTo(26, -1.5); ctx.lineTo(30, 0); ctx.lineTo(26, 2); ctx.lineTo(5, 2.5); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();

  if (slashAlpha > 0.05) {
    ctx.save();
    ctx.strokeStyle = `rgba(248, 250, 252, ${(slashAlpha * 0.75).toFixed(2)})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(-9, -10, 42, -3.5, -1.5);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

function drawColossalBoneNecromancer(atk) {
  const hover = Math.sin(tick * 0.06) * 2.2;
  const censerSway = Math.sin(tick * 0.06) * 1.4;
  // Attack curve: smooth lift of chorus hand + forward scroll sweep
  const castProg = atk > 0 ? Math.sin(Math.min(1, atk / 0.85) * Math.PI) : 0;

  ctx.save();
  ctx.translate(0, hover - 6 - castProg * 4);
  ctx.scale(1.34, 1.34);
  ctx.lineWidth = 1.9;
  ctx.strokeStyle = '#090d16';

  // Subtle crimson necrotic aura
  const auraRad = 48 + castProg * 18;
  const aura = ctx.createRadialGradient(0, -6, 6, 0, -6, auraRad);
  aura.addColorStop(0, `rgba(185, 28, 28, ${(0.34 + castProg * 0.34).toFixed(2)})`);
  aura.addColorStop(1, 'rgba(185, 28, 28, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath(); ctx.arc(0, -6, auraRad, 0, Math.PI * 2); ctx.fill();

  // Tattered layered crimson robe with jagged hem (matches reference images!)
  ctx.fillStyle = '#5c1414';
  ctx.beginPath();
  ctx.moveTo(-16, -15); ctx.lineTo(16, -15);
  ctx.lineTo(26, 31); ctx.lineTo(18, 26); ctx.lineTo(11, 32);
  ctx.lineTo(3, 27); ctx.lineTo(-5, 32); ctx.lineTo(-14, 26); ctx.lineTo(-24, 31);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  // Darker vertical robe folds
  ctx.strokeStyle = '#2b0909'; ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-7, -2); ctx.lineTo(-11, 27);
  ctx.moveTo(0, -2);  ctx.lineTo(1, 28);
  ctx.moveTo(8, -2);  ctx.lineTo(12, 27);
  ctx.stroke();

  // Jagged crimson mantle shawl & chain with heavy iron padlock on chest
  ctx.fillStyle = '#881b1b'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-18, -15); ctx.lineTo(18, -15);
  ctx.lineTo(22, -2); ctx.lineTo(13, -6); ctx.lineTo(7, 1);
  ctx.lineTo(0, -5); ctx.lineTo(-7, 1); ctx.lineTo(-13, -6); ctx.lineTo(-22, -2);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  // Iron chain & chest padlock
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.0;
  ctx.beginPath(); ctx.moveTo(-9, -15); ctx.quadraticCurveTo(0, -8, 9, -15); ctx.stroke();
  ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.roundRect(-3.5, -11, 7, 8, 1.5); ctx.fill(); ctx.stroke();

  // Ribbed bone waist-belt & twin hanging brass censers on right hip
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(-13, 3, 26, 4); ctx.strokeRect(-13, 3, 26, 4);
  [9, 15].forEach((cxBase, idx) => {
    const cx = cxBase + censerSway;
    const cy = 14 + idx * 2.5;
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(cxBase - 1, 6); ctx.lineTo(cx, cy - 5); ctx.stroke();
    ctx.fillStyle = '#b45309'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(cx - 3.2, cy - 5, 6.4, 10, 2); ctx.fill(); ctx.stroke();
  });

  // Spiked iron halo collar behind hooded head
  ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3.2;
  ctx.beginPath(); ctx.arc(0, -23, 15, Math.PI * 0.78, Math.PI * 2.22); ctx.stroke();
  ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.4;
  for (let k = 0; k < 6; k++) {
    const a = Math.PI * 0.82 + (k / 5) * Math.PI * 1.36;
    const bx = Math.cos(a) * 15, by = -23 + Math.sin(a) * 15;
    ctx.beginPath();
    ctx.moveTo(bx - Math.sin(a) * 2.4, by + Math.cos(a) * 2.4);
    ctx.lineTo(Math.cos(a) * 22.5, -23 + Math.sin(a) * 22.5);
    ctx.lineTo(bx + Math.sin(a) * 2.4, by - Math.cos(a) * 2.4);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  // Stitched crimson executioner hood with spiked circular void-face
  ctx.fillStyle = '#881b1b';
  ctx.beginPath();
  ctx.moveTo(-12, -16);
  ctx.quadraticCurveTo(-13, -34, 0, -37);
  ctx.quadraticCurveTo(13, -34, 12, -16);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // Void mask & glowing red eye pinhole
  ctx.fillStyle = '#090d16';
  ctx.beginPath(); ctx.arc(-1, -23, 6.2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#ef4444';
  ctx.beginPath(); ctx.arc(-2.5, -23, 1.5, 0, Math.PI * 2); ctx.fill();

  // CHORUS HAND (Viewer's right arm): rests calmly near chest in idle (`image_8.png`), lifts HIGH upward on attack (`image (1)_4.png`)!
  const chorusUpperAng = 1.05 - castProg * 2.38; // Resting downward-forward -> raised high overhead!
  const chorusElbowAng = 1.15 - castProg * 0.95;
  const chorusHand = drawArticulatedArm(13, -12, chorusUpperAng, 13, chorusElbowAng, 12, 7.5, 4.5, '#7f1d1d', '#cbd5e1');
  // Skeletal fingers on chorus hand
  ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 1.7;
  [-0.45, -0.12, 0.22, 0.52].forEach(fa => {
    const a = chorusHand.totalAng + fa;
    ctx.beginPath();
    ctx.moveTo(chorusHand.wx, chorusHand.wy);
    ctx.lineTo(chorusHand.wx + Math.cos(a) * 6.5, chorusHand.wy + Math.sin(a) * 6.5);
    ctx.stroke();
  });

  if (castProg > 0.25) {
    ctx.save();
    ctx.translate(chorusHand.wx, chorusHand.wy - 3);
    ctx.strokeStyle = `rgba(239, 68, 68, ${(castProg * 0.85).toFixed(2)})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 8 + castProg * 7, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  // SCROLL HAND (Viewer's left arm, facing the hero on the left!):
  // Remains stationary during the attack while only the chorus hand rises overhead!
  const scrollUpperAng = 2.65;
  const scrollElbowAng = 0.55;
  const scrollHand = drawArticulatedArm(-13, -12, scrollUpperAng, 12, scrollElbowAng, 11, 7.5, 4.5, '#7f1d1d', '#cbd5e1');

  // Long Inscribed Parchment Scroll held steady in the scroll hand facing the hero
  const sx = scrollHand.wx;
  const sy = scrollHand.wy;
  const scrollSway = castProg > 0 ? 0 : Math.sin(tick * 0.08) * 1.8;

  ctx.fillStyle = '#e7d5b5';
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 1.5;

  const topY = sy - 5;
  const botY = sy + 36;
  ctx.beginPath();
  ctx.moveTo(sx - 6, topY);
  ctx.quadraticCurveTo(sx, topY - 4, sx + 5, topY);
  ctx.lineTo(sx + 6 + scrollSway * 0.5, botY);
  ctx.lineTo(sx + 1 + scrollSway * 0.5, botY - 2.5);
  ctx.lineTo(sx - 5 + scrollSway * 0.5, botY + 1);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  // Curled top scroll roll & dark runes down the parchment
  ctx.fillStyle = '#c4ab83';
  ctx.beginPath(); ctx.ellipse(sx - 0.5, topY, 6, 2.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#291d14'; ctx.lineWidth = 1.2;
  for (let ly = topY + 5; ly < botY - 4; ly += 4.2) {
    ctx.beginPath();
    ctx.moveTo(sx - 3 + scrollSway * 0.25, ly);
    ctx.lineTo(sx + 3 + scrollSway * 0.25, ly + 0.5);
    ctx.stroke();
  }

  // Skeletal fingers gripping the scroll
  ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.2;
  [-2, 0.5, 3].forEach(dy => {
    ctx.fillRect(sx - 2.5, sy + dy - 1, 4.5, 2);
  });

  // Flying spectral bone-claw projectile sweeping toward the hero during attack!
  const swipeProg = atk > 0.25 ? Math.min(1, (atk - 0.25) / 0.75) : 0;
  if (swipeProg > 0) {
    const clawX = -24 - swipeProg * 68;
    const clawY = -12 + Math.sin(swipeProg * Math.PI) * 16;
    const clawRot = -0.45 + swipeProg * 1.25;
    const alpha = Math.sin(swipeProg * Math.PI);

    ctx.save();
    ctx.translate(clawX, clawY);
    ctx.rotate(clawRot);
    ctx.globalAlpha = Math.max(0, alpha);

    // Crimson necrotic slash arc
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.85)';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.arc(4, 0, 26, -1.1, 0.9);
    ctx.stroke();

    // Giant skeletal bone-claw palm + 4 curved bone talons
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(4, 0, 9, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    [-9, -3, 3, 9].forEach((fy, idx) => {
      ctx.beginPath();
      ctx.moveTo(-2, fy - 2);
      ctx.quadraticCurveTo(-18, fy - 6 + idx * 2, -25, fy + 5);
      ctx.quadraticCurveTo(-14, fy + 2, -2, fy + 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });

    ctx.restore();
  }

  ctx.restore();
}

function drawThornSprite(atk) {
  const bounce = Math.abs(Math.sin(tick * 0.11)) * -4.5;
  const periodicBlink = (tick % 115) < 8;
  const attackBlink = atk > 0.05 && atk < 0.25;
  const isBlinking = periodicBlink || attackBlink;
  const bristle = atk > 0 ? Math.sin(atk * Math.PI) : 0;

  ctx.save();
  ctx.translate(0, bounce);

  // Little root-vine feet (NO arms!)
  ctx.fillStyle = '#78350f'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(-8, 23, 6.5, 4, -0.2, 0, Math.PI * 2);
  ctx.ellipse(8, 23, 6.5, 4, 0.2, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#14532d';
  ctx.beginPath(); ctx.arc(0, 2, 21 + bristle * 1.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  const vineShades = ['#166534', '#15803d', '#3f6212', '#4d7c0f', '#22c55e'];
  for (let v = 0; v < 15; v++) {
    const ang = (v / 15) * Math.PI * 2 + Math.sin(tick * 0.05 + v) * 0.1;
    ctx.strokeStyle = vineShades[v % vineShades.length]; ctx.lineWidth = 4.2;
    ctx.beginPath(); ctx.arc(Math.cos(ang) * 12, 2 + Math.sin(ang) * 11, 8, ang - 1.2, ang + 1.4); ctx.stroke();

    const tx = Math.cos(ang) * 20, ty = 2 + Math.sin(ang) * 20;
    const tipX = Math.cos(ang) * (28 + bristle * 5), tipY = 2 + Math.sin(ang) * (28 + bristle * 5);
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(tx - Math.sin(ang) * 2.5, ty + Math.cos(ang) * 2.5);
    ctx.lineTo(tipX, tipY);
    ctx.lineTo(tx + Math.sin(ang) * 2.5, ty - Math.cos(ang) * 2.5);
    ctx.closePath(); ctx.fill();
  }

  ctx.fillStyle = '#090d16';
  ctx.beginPath(); ctx.ellipse(0, 1, 11.5, 6.5, 0, 0, Math.PI * 2); ctx.fill();

  if (isBlinking) {
    ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-7, 1); ctx.lineTo(-2, 1);
    ctx.moveTo(2, 1); ctx.lineTo(7, 1);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.arc(-4.5, 1, 2.8, 0, Math.PI * 2); ctx.arc(4.5, 1, 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#090d16';
    ctx.beginPath(); ctx.arc(-4.5, 1, 1.1, 0, Math.PI * 2); ctx.arc(4.5, 1, 1.1, 0, Math.PI * 2); ctx.fill();
  }

  if (atk > 0.22) {
    const shotP = (atk - 0.22) / 0.78;
    const needles = [
      { dy: -12, ang: -0.14, delay: 0 },
      { dy: -3,  ang: -0.04, delay: 0.06 },
      { dy: 5,   ang: 0.05,  delay: 0.03 },
      { dy: 13,  ang: 0.14,  delay: 0.09 },
      { dy: -7,  ang: -0.09, delay: 0.12 }
    ];
    needles.forEach(nd => {
      const localP = Math.max(0, shotP - nd.delay);
      if (localP <= 0) return;
      const nx = -22 - localP * 95;
      const ny = 2 + nd.dy + Math.sin(nd.ang) * localP * 95;
      ctx.save();
      ctx.translate(nx, ny);
      ctx.rotate(nd.ang);
      ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(4, -2.4); ctx.lineTo(4, 2.4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
  }

  ctx.restore();
}

function drawSylvanDryad(atk) {
  const sway = Math.sin(tick * 0.08) * 2.5;
  const cast = atk > 0 ? Math.sin(atk * Math.PI) : 0;
  ctx.save();
  ctx.translate(0, sway * 0.5 - cast * 4);
  ctx.lineWidth = 1.8; ctx.strokeStyle = '#090d16';

  ctx.fillStyle = '#15803d';
  ctx.beginPath(); ctx.moveTo(-11, -12); ctx.lineTo(11, -12); ctx.lineTo(19, 26); ctx.quadraticCurveTo(0, 22, -19, 26); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5c2d16';
  ctx.beginPath(); ctx.moveTo(-10, -12); ctx.lineTo(10, -12); ctx.lineTo(7, 3); ctx.lineTo(-7, 3); ctx.closePath(); ctx.fill(); ctx.stroke();

  drawArticulatedArm(-10, -10, -2.4 - cast * 0.6, 12, -0.4, 11, 4.5, 3.5, '#a16207', '#bef264');
  drawArticulatedArm(10, -10, -0.7 + cast * 0.5, 12, 0.4, 11, 4.5, 3.5, '#a16207', '#bef264');

  ctx.fillStyle = '#bef264';
  ctx.beginPath(); ctx.arc(0, -21, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-6, -28); ctx.lineTo(-13, -39); ctx.lineTo(-9, -34); ctx.lineTo(-16, -35);
  ctx.moveTo(6, -28); ctx.lineTo(13, -39); ctx.lineTo(9, -34); ctx.lineTo(16, -35);
  ctx.stroke();
  ctx.fillStyle = '#f472b6'; ctx.beginPath(); ctx.arc(-6, -30, 3.2, 0, Math.PI * 2); ctx.arc(6, -30, 3.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(0, -31, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#10b981'; ctx.fillRect(-4.5, -22, 2.8, 2.8); ctx.fillRect(1.8, -22, 2.8, 2.8);

  if (atk > 0) {
    for (let lf = 0; lf < 6; lf++) {
      const lx = -18 - atk * (42 + lf * 9);
      const ly = -16 + Math.sin(atk * 8 + lf) * 14;
      ctx.fillStyle = lf % 2 === 0 ? '#4ade80' : '#f472b6';
      ctx.beginPath(); ctx.ellipse(lx, ly, 5, 2.2, atk * 6 + lf, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

function drawSatyr(atk) {
  const prance = Math.abs(Math.sin(tick * 0.13)) * -5;
  const playPulse = atk > 0 ? Math.sin(atk * Math.PI) : 0;
  ctx.save();
  ctx.translate(0, prance);
  ctx.lineWidth = 1.8; ctx.strokeStyle = '#090d16';

  ctx.fillStyle = '#78350f';
  ctx.beginPath(); ctx.roundRect(-10, 8, 7, 13, 3); ctx.roundRect(3, 8, 7, 13, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1c1917'; ctx.fillRect(-10, 21, 7, 6); ctx.fillRect(3, 21, 7, 6);

  ctx.fillStyle = '#d97706';
  ctx.beginPath(); ctx.roundRect(-12, -12, 24, 21, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#16a34a';
  ctx.beginPath(); ctx.moveTo(-12, -10); ctx.lineTo(12, 4); ctx.lineTo(12, 9); ctx.lineTo(-12, -5); ctx.closePath(); ctx.fill();

  drawArticulatedArm(-11, -9, -2.3, 11, -0.9, 10, 5.5, 4.5, '#d97706', '#f59e0b');
  drawArticulatedArm(11, -9, -0.4 - playPulse * 0.8, 12, -0.5, 11, 5.5, 4.5, '#d97706', '#f59e0b');

  ctx.fillStyle = '#f59e0b';
  ctx.beginPath(); ctx.arc(0, -21, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#451a03';
  ctx.beginPath(); ctx.moveTo(-3, -12); ctx.lineTo(3, -12); ctx.lineTo(0, -5); ctx.closePath(); ctx.fill();

  ctx.strokeStyle = '#d6d3d1'; ctx.lineWidth = 3.2;
  ctx.beginPath(); ctx.arc(-10, -26, 6, 0.3, Math.PI * 1.65); ctx.stroke();
  ctx.beginPath(); ctx.arc(10, -26, 6, Math.PI * 1.35, Math.PI * 2.7); ctx.stroke();

  ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.4;
  for (let p = 0; p < 5; p++) ctx.fillRect(-16 + p * 2.4, -19, 2, 7 + p * 1.4);
  ctx.fillStyle = '#090d16'; ctx.fillRect(-4, -23, 2.5, 2.5); ctx.fillRect(2, -23, 2.5, 2.5);

  if (atk > 0) {
    ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2;
    for (let r = 1; r <= 3; r++) {
      ctx.beginPath();
      ctx.arc(-18 - atk * 32, -16, r * 6 + atk * 10, Math.PI * 0.65, Math.PI * 1.35);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawColorfulFaeTreant(atk) {
  drawFourArmedTreant(false, atk > 0 ? 0.8 : 0, {
    outline: '#1e1b4b',
    darkWood: '#3b0764',
    midWood: '#581c87',
    shoulderBrown: '#701a75',
    leafGreen: '#c026d3',
    leafBright: '#38bdf8',
    eyeCol: '#fde047'
  });
}
function drawWight(atk) {
  const hover = Math.sin(tick * 0.09) * 2.0;
  const swing = getForwardDownwardSwing(atk);
  const slam = Math.max(0, swing);

  ctx.save();
  ctx.translate(0, hover);
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = '#090d16';

  const aura = ctx.createRadialGradient(0, -10, 4, 0, -10, 42);
  aura.addColorStop(0, 'rgba(56, 189, 248, 0.35)');
  aura.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath(); ctx.arc(0, -10, 42, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.roundRect(-12, 8, 9, 21, 3);
  ctx.roundRect(3, 8, 9, 21, 3);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#94a3b8';
  ctx.beginPath();
  ctx.arc(-7.5, 13, 4.2, 0, Math.PI * 2);
  ctx.arc(7.5, 13, 4.2, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  ctx.save();
  ctx.translate(0, slam * 3);
  ctx.rotate(-slam * 0.14);

  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.moveTo(-16, -15); ctx.lineTo(16, -15); ctx.lineTo(13, 10); ctx.lineTo(-13, 10);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-11, -8); ctx.lineTo(11, -8);
  ctx.moveTo(-10, -2); ctx.lineTo(10, -2);
  ctx.moveTo(-9, 4);  ctx.lineTo(9, 4);
  ctx.stroke();
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 1.8;

  ctx.save();
  ctx.translate(17, -11);
  ctx.rotate(-0.28 - swing * 0.3);
  ctx.fillStyle = '#334155';
  ctx.beginPath(); ctx.roundRect(-3, 0, 7, 16, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#bae6fd';
  ctx.beginPath(); ctx.arc(0.5, 18, 4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  [[-17, -14, -0.3], [17, -14, 0.3]].forEach(([px, py, rot]) => {
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rot);
    ctx.fillStyle = '#475569';
    ctx.beginPath(); ctx.roundRect(-8, -5, 16, 10, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.moveTo(-5, -5); ctx.lineTo(-7, -14); ctx.lineTo(-1, -5);
    ctx.moveTo(1, -5);  ctx.lineTo(3, -15);  ctx.lineTo(6, -5);
    ctx.fill(); ctx.stroke();
    ctx.restore();
  });

  ctx.save();
  ctx.translate(0, -23);
  const hairWave = Math.sin(tick * 0.12) * 3;
  ctx.fillStyle = '#94a3b8';
  ctx.beginPath();
  ctx.moveTo(-11, -6);
  ctx.quadraticCurveTo(-16, 4, -13 + hairWave, 14);
  ctx.lineTo(13 + hairWave, 14);
  ctx.quadraticCurveTo(16, 4, 11, -6);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath(); ctx.arc(0, 0, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#38bdf8';
  ctx.beginPath(); ctx.arc(-3.6, -1, 2.3, 0, Math.PI * 2); ctx.arc(3.6, -1, 2.3, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(-4.5, 4, 9, 3.2);
  ctx.fillStyle = '#f8fafc';
  [-3.5, -1, 1.5, 3.5].forEach(tx => ctx.fillRect(tx, 4, 1.2, 3));
  ctx.restore();

  ctx.save();
  ctx.translate(-18, -11);
  ctx.rotate(0.42 + swing * 0.92);
  ctx.fillStyle = '#334155';
  ctx.beginPath(); ctx.roundRect(-4, 0, 8, 16, 3); ctx.fill(); ctx.stroke();

  ctx.save();
  ctx.translate(0, 16);
  ctx.rotate(2.05 - swing * 1.25);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(-7, -2, 14, 4);
  ctx.fillStyle = '#e0f2fe';
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-3, 2); ctx.lineTo(-2.5, 30); ctx.lineTo(0, 36); ctx.lineTo(2.5, 30); ctx.lineTo(3, 2);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();

  ctx.restore();
  ctx.restore();
  ctx.restore();
}

function drawTheOtherOnIceSpider(atk) {
  const legWave = Math.sin(tick * 0.14) * 4.5;
  const bodyBob = Math.sin(tick * 0.08) * 2.2;
  const lunge = atk > 0 ? Math.sin(Math.min(1, atk / 0.85) * Math.PI) * 18 : 0;
  const swing = getForwardDownwardSwing(atk);

  ctx.save();
  ctx.translate(-lunge, 0);
  ctx.scale(0.92, 0.92);

  const drawCreepySpiderLeg = (sx, sy, fx, fy, tx, ty, cx, cy, baseW, shellCol, outlineCol) => {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = outlineCol;
    ctx.lineWidth = baseW + 2.4;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(fx, fy); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.lineWidth = baseW * 0.65 + 2.0;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(cx, cy); ctx.stroke();

    ctx.strokeStyle = shellCol;
    ctx.lineWidth = baseW;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(fx, fy); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.lineWidth = baseW * 0.65;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(cx, cy); ctx.stroke();

    ctx.strokeStyle = outlineCol;
    ctx.lineWidth = 1.0;
    const mx = (fx + tx) * 0.5, my = (fy + ty) * 0.5;
    ctx.beginPath();
    ctx.moveTo(mx, my); ctx.lineTo(mx + (tx > fx ? 5 : -5), my - 4);
    ctx.moveTo((mx + tx) * 0.5, (my + ty) * 0.5); ctx.lineTo((mx + tx) * 0.5 + (tx > fx ? 5 : -5), (my + ty) * 0.5 - 3);
    ctx.stroke();
    ctx.restore();
  };

  drawCreepySpiderLeg(-4, 6 + bodyBob, -24, -22 + legWave, -48, -6 + legWave * 0.5, -58, 30, 3.8, '#7dd3fc', '#0c4a6e');
  drawCreepySpiderLeg(2,  6 + bodyBob, -12, -26 - legWave, -30, -8 - legWave * 0.5, -36, 30, 3.6, '#7dd3fc', '#0c4a6e');
  drawCreepySpiderLeg(8,  6 + bodyBob, 26,  -24 + legWave, 48,  -6 + legWave * 0.5, 58,  30, 3.8, '#7dd3fc', '#0c4a6e');
  drawCreepySpiderLeg(14, 6 + bodyBob, 38,  -18 - legWave, 62,  0 - legWave * 0.5,  72,  30, 3.5, '#7dd3fc', '#0c4a6e');

  ctx.save();
  ctx.translate(0, bodyBob);
  ctx.fillStyle = '#bae6fd';
  ctx.strokeStyle = '#0c4a6e';
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.ellipse(20, 4, 24, 17, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#e0f2fe';
  ctx.beginPath(); ctx.ellipse(-10, 8, 17, 13, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#0c4a6e';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-25, 11); ctx.quadraticCurveTo(-32, 13, -30, 21);
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  [[-23, 5, 2.5], [-18, 3, 2.2], [-23, 10, 2.0], [-17, 9, 2.0]].forEach(([ex, ey, er]) => {
    ctx.beginPath(); ctx.arc(ex, ey, er, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(-24, 13); ctx.lineTo(-28, 23); ctx.lineTo(-20, 15);
  ctx.moveTo(-18, 14); ctx.lineTo(-21, 24); ctx.lineTo(-14, 15);
  ctx.fill(); ctx.stroke();

  ctx.save();
  ctx.translate(-2, -10);
  ctx.fillStyle = '#cbd5e1';
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(-8, 6, 8, 18, 3); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.moveTo(-12, -18); ctx.lineTo(12, -18); ctx.lineTo(10, 8); ctx.lineTo(-10, 8);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-7, -14); ctx.lineTo(4, 2); ctx.moveTo(6, -13); ctx.lineTo(-3, 4); ctx.stroke();
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.8;

  ctx.save();
  ctx.translate(-2, -26);
  const hairFlow = Math.sin(tick * 0.1) * 4;
  ctx.fillStyle = '#f1f5f9';
  ctx.beginPath();
  ctx.moveTo(-7, -7);
  ctx.quadraticCurveTo(8, -10, 18 + hairFlow, 8);
  ctx.lineTo(8 + hairFlow, 12);
  ctx.lineTo(-5, 4);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#e0f2fe';
  ctx.beginPath(); ctx.ellipse(0, 0, 7.5, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#0ea5e9';
  ctx.beginPath(); ctx.arc(-3.5, -1, 2.0, 0, Math.PI * 2); ctx.arc(1.5, -1, 2.0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(-12, -14);
  ctx.rotate(0.45 + swing * 0.95);
  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath(); ctx.roundRect(-3.5, 0, 7, 15, 3); ctx.fill(); ctx.stroke();

  ctx.save();
  ctx.translate(0, 15);
  ctx.rotate(2.1 - swing * 1.3);
  ctx.fillStyle = '#7dd3fc';
  ctx.fillRect(-7, -2, 14, 3.5);
  ctx.fillStyle = 'rgba(186, 230, 253, 0.88)';
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-3, 2); ctx.lineTo(-2, 34); ctx.lineTo(0, 42); ctx.lineTo(2, 34); ctx.lineTo(3, 2);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();

  ctx.restore();
  ctx.restore();
  ctx.restore();

  drawCreepySpiderLeg(-2, 10 + bodyBob, -18, -24 - legWave, -44, -4 - legWave * 0.5, -54, 32, 4.4, '#bae6fd', '#0c4a6e');
  drawCreepySpiderLeg(4,  11 + bodyBob, -6,  -20 + legWave, -22, 0 + legWave * 0.5,  -27, 32, 4.2, '#bae6fd', '#0c4a6e');
  drawCreepySpiderLeg(10, 10 + bodyBob, 30,  -22 - legWave, 54,  -2 - legWave * 0.5, 64,  32, 4.4, '#bae6fd', '#0c4a6e');
  drawCreepySpiderLeg(16, 10 + bodyBob, 42,  -15 + legWave, 66,  4 + legWave * 0.5,  76,  32, 4.0, '#bae6fd', '#0c4a6e');

  ctx.restore();
}

function drawFiregheist(atk) {
  const hover = Math.sin(tick * 0.1) * 4;
  const lunge = atk > 0 ? Math.sin(atk * Math.PI) * 18 : 0;
  const clawReach = atk > 0 ? Math.sin(atk * Math.PI) * 0.75 : 0;

  ctx.save();
  ctx.translate(-lunge, hover);

  for (let s = 0; s < 5; s++) {
    const age = (tick * 0.7 + s * 14) % 70;
    const sx = 12 + Math.sin(tick * 0.05 + s) * 8 + age * 0.28;
    const sy = -22 - age * 0.65;
    ctx.fillStyle = `rgba(71, 85, 105, ${(0.45 * (1 - age / 70)).toFixed(2)})`;
    ctx.beginPath(); ctx.arc(sx, sy, 5 + age * 0.16, 0, Math.PI * 2); ctx.fill();
  }

  const baseGlow = ctx.createRadialGradient(0, 26, 4, 0, 26, 30);
  baseGlow.addColorStop(0, 'rgba(251, 146, 60, 0.75)');
  baseGlow.addColorStop(1, 'rgba(239, 68, 68, 0)');
  ctx.fillStyle = baseGlow;
  ctx.beginPath(); ctx.ellipse(0, 26, 30, 9, 0, 0, Math.PI * 2); ctx.fill();

  const hemWave = Math.sin(tick * 0.14) * 4;
  ctx.fillStyle = '#1c1917';
  ctx.strokeStyle = '#ea580c';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-14, -18);
  ctx.lineTo(15, -18);
  ctx.quadraticCurveTo(22, 4, 26 + hemWave, 27);
  ctx.lineTo(-18 + hemWave, 27);
  ctx.quadraticCurveTo(-8, 6, -14, -18);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#f97316';
  ctx.beginPath();
  ctx.moveTo(-8, -16); ctx.lineTo(6, -16); ctx.lineTo(0, 4); ctx.closePath(); ctx.fill();

  ctx.save();
  ctx.translate(16, -12);
  ctx.rotate(-0.3 - clawReach * 0.4);
  ctx.strokeStyle = '#fb923c';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(8, 16); ctx.stroke();
  ctx.fillStyle = '#b45309';
  ctx.fillRect(2, 7, 7, 8);
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(8, 16); ctx.lineTo(4, 23);
  ctx.moveTo(8, 16); ctx.lineTo(9, 24);
  ctx.moveTo(8, 16); ctx.lineTo(13, 22);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#292524';
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-14, -16);
  ctx.quadraticCurveTo(-15, -38, 0, -40);
  ctx.quadraticCurveTo(15, -38, 14, -16);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#f97316';
  ctx.beginPath();
  ctx.moveTo(-9, -29); ctx.lineTo(9, -29); ctx.lineTo(11, -17); ctx.lineTo(4, -9); ctx.lineTo(0, -14); ctx.lineTo(-5, -8); ctx.lineTo(-10, -17);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fde047';
  ctx.beginPath(); ctx.arc(-1, -24, 6.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7f1d1d';
  ctx.fillRect(-5, -26, 3, 2.5);
  ctx.fillRect(1, -26, 3, 2.5);

  ctx.save();
  ctx.translate(-15, -12);
  ctx.rotate(0.45 + clawReach);
  ctx.strokeStyle = '#fb923c';
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-10, 17); ctx.stroke();
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-10, 17); ctx.lineTo(-16, 22);
  ctx.moveTo(-10, 17); ctx.lineTo(-11, 25);
  ctx.moveTo(-10, 17); ctx.lineTo(-5, 24);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

function drawInfernalLavaGolem(atk) {
  const breath = Math.sin(tick * 0.08) * 2.5;
  const swing = getForwardDownwardSwing(atk);
  const slam = Math.max(0, swing);

  ctx.save();

  const pool = ctx.createRadialGradient(0, 30, 6, 0, 30, 48);
  pool.addColorStop(0, 'rgba(250, 204, 21, 0.85)');
  pool.addColorStop(0.5, 'rgba(234, 88, 12, 0.45)');
  pool.addColorStop(1, 'rgba(234, 88, 12, 0)');
  ctx.fillStyle = pool;
  ctx.beginPath(); ctx.ellipse(0, 30, 48, 11, 0, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#1c1917';
  ctx.strokeStyle = '#f97316';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-22, 6, 16, 24, 4);
  ctx.roundRect(6, 6, 16, 24, 4);
  ctx.fill(); ctx.stroke();

  ctx.save();
  ctx.translate(0, breath * 0.6 + slam * 4);
  ctx.rotate(-slam * 0.14);

  ctx.fillStyle = '#0c0a09';
  ctx.strokeStyle = '#ea580c';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-28, -24);
  ctx.lineTo(-14, -34);
  ctx.lineTo(0, -40);
  ctx.lineTo(15, -34);
  ctx.lineTo(28, -24);
  ctx.lineTo(23, 10);
  ctx.lineTo(-23, 10);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-22, -16); ctx.lineTo(-9, -7); ctx.lineTo(-16, 4);
  ctx.moveTo(22, -16);  ctx.lineTo(9, -7);  ctx.lineTo(16, 4);
  ctx.stroke();

  const corePulse = 8 + Math.sin(tick * 0.18) * 2;
  const coreGrad = ctx.createRadialGradient(0, -7, 1, 0, -7, corePulse * 1.6);
  coreGrad.addColorStop(0, '#ffffff');
  coreGrad.addColorStop(0.45, '#fde047');
  coreGrad.addColorStop(0.8, '#f97316');
  coreGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
  ctx.fillStyle = coreGrad;
  ctx.beginPath(); ctx.arc(0, -7, corePulse * 1.6, 0, Math.PI * 2); ctx.fill();

  ctx.save();
  ctx.translate(27, -18);
  ctx.rotate(-0.2 - swing * 0.35);
  ctx.fillStyle = '#1c1917';
  ctx.strokeStyle = '#f97316';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(-6, 0, 14, 28, 5); ctx.fill(); ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(-2, -26);
  ctx.fillStyle = '#0c0a09';
  ctx.strokeStyle = '#ea580c';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#292524';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-10, -6); ctx.quadraticCurveTo(-22, -12, -16, 4);
  ctx.moveTo(10, -6);  ctx.quadraticCurveTo(22, -12, 16, 4);
  ctx.stroke();

  ctx.fillStyle = '#fde047';
  ctx.beginPath(); ctx.arc(-5, -2, 2.5, 0, Math.PI * 2); ctx.arc(4, -2, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-7, 4); ctx.lineTo(-4, 7); ctx.lineTo(-1, 4); ctx.lineTo(2, 7); ctx.lineTo(5, 4); ctx.lineTo(7, 6);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(-27, -18);
  ctx.rotate(0.32 + swing * 0.95);
  ctx.fillStyle = '#1c1917';
  ctx.strokeStyle = '#f97316';
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.roundRect(-7, 0, 15, 28, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f97316';
  ctx.beginPath(); ctx.arc(0, 27, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();

  ctx.restore();

  for (let d = 0; d < 14; d++) {
    const xOff = ((d % 6) - 2.5) * 14;
    const yStart = -15 + (d % 4) * 12;
    const speed = 0.9 + (d % 3) * 0.35;
    const age = (tick * speed + d * 17) % 42;
    const dy = yStart + age * 1.1;
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - age / 42);
    ctx.fillStyle = age < 18 ? '#fde047' : '#f97316';
    ctx.beginPath();
    ctx.moveTo(xOff, dy - 4);
    ctx.quadraticCurveTo(xOff + 3, dy + 1, xOff, dy + 4);
    ctx.quadraticCurveTo(xOff - 3, dy + 1, xOff, dy - 4);
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

function drawScaryMossHornet(atk) {
  const hover = Math.sin(tick * 0.2) * 5;
  const wingBlur = Math.sin(tick * 0.95) * 14;
  const dart = atk > 0 ? Math.sin(atk * Math.PI) * 26 : 0;

  ctx.save();
  ctx.translate(-dart, -8 + hover);
  ctx.rotate(-0.18 - (dart > 0 ? 0.22 : 0));

  ctx.fillStyle = 'rgba(220, 252, 231, 0.55)';
  ctx.strokeStyle = '#4ade80';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(6, -16 + wingBlur * 0.4, 24, 8, -0.45, 0, Math.PI * 2);
  ctx.ellipse(14, -10 - wingBlur * 0.3, 20, 7, -0.25, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#14532d';
  ctx.strokeStyle = '#052e16';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(16, 4, 20, 12, 0.25, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#a3e635';
  ctx.fillRect(8, -5, 4, 17);
  ctx.fillRect(17, -3, 4, 16);
  ctx.fillRect(25, 0, 3.5, 13);

  ctx.fillStyle = '#090d16';
  ctx.beginPath();
  ctx.moveTo(34, 8); ctx.lineTo(48, 15); ctx.lineTo(32, 13);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4ade80';
  ctx.beginPath(); ctx.arc(48, 17, 2.2, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = '#14532d';
  ctx.lineWidth = 2.6;
  [-4, 2, 8].forEach((lx, idx) => {
    ctx.beginPath();
    ctx.moveTo(lx, 8);
    ctx.lineTo(lx - 8, 20 + (idx % 2) * 3);
    ctx.lineTo(lx - 4, 28);
    ctx.stroke();
  });

  ctx.fillStyle = '#166534';
  ctx.strokeStyle = '#052e16';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(-4, 0, 12, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#14532d';
  ctx.beginPath(); ctx.arc(-17, -1, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#052e16';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-20, -9); ctx.lineTo(-28, -18); ctx.lineTo(-34, -15);
  ctx.moveTo(-16, -9); ctx.lineTo(-22, -20); ctx.lineTo(-28, -18);
  ctx.stroke();

  ctx.fillStyle = '#ef4444';
  ctx.beginPath(); ctx.ellipse(-20, -2, 3.8, 5.2, -0.2, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.moveTo(-23, 5); ctx.lineTo(-32, 10); ctx.lineTo(-21, 9);
  ctx.closePath(); ctx.fill();

  ctx.restore();
}

function drawGiantJungleSpiderBoss(atk) {
  const legWave = Math.sin(tick * 0.16) * 5;
  const bodyBob = Math.sin(tick * 0.1) * 2.5;
  const lunge = atk > 0 ? Math.sin(Math.min(1, atk / 0.8) * Math.PI) * 22 : 0;

  ctx.save();
  ctx.translate(-lunge, 0);
  ctx.scale(0.88, 0.88);

  const drawCreepyJungleLeg = (sx, sy, fx, fy, tx, ty, cx, cy, baseW, shellCol) => {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = baseW + 2.6;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(fx, fy); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.lineWidth = baseW * 0.6 + 2.0;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(cx, cy); ctx.stroke();

    ctx.strokeStyle = shellCol;
    ctx.lineWidth = baseW;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(fx, fy); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.lineWidth = baseW * 0.6;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(cx, cy); ctx.stroke();

    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 1.1;
    const dirSign = tx > fx ? 1 : -1;
    [0.35, 0.7].forEach(frac => {
      const hx = fx + (tx - fx) * frac;
      const hy = fy + (ty - fy) * frac;
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx + dirSign * 6, hy - 4.5);
      ctx.stroke();
    });
    ctx.restore();
  };

  drawCreepyJungleLeg(-4, 6 + bodyBob, -26, -26 + legWave, -54, -8 + legWave * 0.5, -66, 31, 4.2, '#365314');
  drawCreepyJungleLeg(2,  6 + bodyBob, -12, -30 - legWave, -34, -10 - legWave * 0.5, -42, 31, 4.0, '#365314');
  drawCreepyJungleLeg(10, 6 + bodyBob, 30,  -28 + legWave, 56,  -8 + legWave * 0.5, 68,  31, 4.2, '#365314');
  drawCreepyJungleLeg(16, 6 + bodyBob, 42,  -20 - legWave, 70,  -2 - legWave * 0.5, 82,  31, 3.8, '#365314');

  ctx.save();
  ctx.translate(0, bodyBob);
  ctx.fillStyle = '#14532d';
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.ellipse(22, -2, 28, 22, -0.18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.moveTo(16, -12); ctx.lineTo(28, -12); ctx.lineTo(22, -2); ctx.lineTo(28, 8); ctx.lineTo(16, 8); ctx.lineTo(22, -2);
  ctx.closePath(); ctx.fill();

  ctx.fillStyle = '#84cc16';
  [[10, -21], [22, -24], [34, -20]].forEach(([sx, sy]) => {
    ctx.beginPath(); ctx.moveTo(sx - 4, sy + 4); ctx.lineTo(sx, sy - 7); ctx.lineTo(sx + 4, sy + 4); ctx.closePath(); ctx.fill();
  });

  ctx.fillStyle = '#1c1917';
  ctx.beginPath(); ctx.ellipse(-12, 6, 19, 15, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.strokeStyle = '#4d7c0f';
  ctx.lineWidth = 2.8;
  ctx.lineCap = 'round';
  const palpTwitch = Math.sin(tick * 0.25) * 2;
  ctx.beginPath();
  ctx.moveTo(-28, 10); ctx.quadraticCurveTo(-36, 12, -34, 21 + palpTwitch);
  ctx.stroke();

  ctx.fillStyle = '#ef4444';
  [[-25, 2, 3.1], [-19, 0, 2.7], [-26, 8, 2.3], [-20, 7, 2.5], [-14, 3, 2.1]].forEach(([ex, ey, er]) => {
    ctx.beginPath(); ctx.arc(ex, ey, er, 0, Math.PI * 2); ctx.fill();
  });

  ctx.fillStyle = '#f8fafc';
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-26, 12); ctx.quadraticCurveTo(-34, 20, -29, 27); ctx.lineTo(-22, 15);
  ctx.moveTo(-19, 13); ctx.quadraticCurveTo(-26, 22, -21, 28); ctx.lineTo(-15, 15);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#4ade80';
  ctx.beginPath(); ctx.arc(-29, 29, 2.4, 0, Math.PI * 2); ctx.arc(-21, 30, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  drawCreepyJungleLeg(-2, 10 + bodyBob, -20, -28 - legWave, -48, -6 - legWave * 0.5, -60, 32, 4.8, '#4d7c0f');
  drawCreepyJungleLeg(4,  11 + bodyBob, -6,  -22 + legWave, -24, -1 + legWave * 0.5, -30, 32, 4.5, '#4d7c0f');
  drawCreepyJungleLeg(10, 10 + bodyBob, 34,  -26 - legWave, 60,  -4 - legWave * 0.5, 72,  32, 4.8, '#4d7c0f');
  drawCreepyJungleLeg(16, 10 + bodyBob, 46,  -18 + legWave, 74,  2 + legWave * 0.5,  86,  32, 4.4, '#4d7c0f');

  ctx.restore();
}
function drawEnemy(x, y, r, en) {
  const isBoss = en.isBoss;
  const type = en.visualType;
  const sc = isBoss ? 1.45 : 1.0;
  const atk = getEnemyAttackProgress();

  ctx.save();
  ctx.translate(x, y + Math.cos(tick * 0.09) * 3);
  ctx.scale(sc, sc);

  // Moving figure shadow removed; ground-affixed shadow is drawn on the ground layer

  if (type === 'slime' || type === 'ice_slime' || type === 'magma_slime') {
    const coreType = SLIME_VARIANTS[getEncounterVariantSeed(en) % SLIME_VARIANTS.length];
    drawShapeSlime(type, r.accent, coreType);
  } else if (type === 'shambler') {
    drawShamblerBoss(atk);
  } else if (type === 'woody_horror') {
    drawWoodyHorrorBoss(atk);
  } else if (type === 'bog_man') {
    drawBogManBoss(atk);
  } else if (type === 'wolf') {
    drawNewWolf(state.enemyShake > 2 ? 0.8 : 0);
  } else if (type === 'fae_treant' || (type === 'treant' && r.prop === 'fae')) {
    drawColorfulFaeTreant(atk);
  } else if (type === 'treant') {
    drawFourArmedTreant(isBoss, state.enemyShake > 2 ? 0.8 : 0);
  } else if (type === 'war_mammoth') {
    drawWarMammoth(atk);
  } else if (type === 'wyvern') {
    // Long curling flying snake wyvern breathing fire toward the hero (left)
    const wave = tick * 0.12;
    const headX = -12 + Math.sin(wave) * 4;
    const headY = -18 + Math.cos(wave) * 4;

    // Curling serpentine body segments trailing right
    for (let seg = 11; seg >= 1; seg--) {
      const tFrac = seg / 11;
      const bx = headX + seg * 5.2;
      const by = headY + Math.sin(wave - seg * 0.65) * (12 + tFrac * 8);
      const rad = Math.max(2.5, (1 - tFrac * 0.72) * 10);
      ctx.fillStyle = seg % 2 === 0 ? '#dc2626' : '#991b1b';
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(bx, by, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Serpent head + horns
    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.ellipse(headX, headY, 12, 8.5, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.moveTo(headX + 2, headY - 6); ctx.lineTo(headX + 10, headY - 16); ctx.lineTo(headX + 7, headY - 5);
    ctx.moveTo(headX - 3, headY - 6); ctx.lineTo(headX + 3, headY - 15); ctx.lineTo(headX + 1, headY - 5);
    ctx.fill();
    ctx.fillRect(headX - 7, headY - 3, 3, 3);

    // Animated fire breath stream from mouth
    const breathPulse = 0.75 + 0.25 * Math.sin(tick * 0.25);
    const fireLen = 34 * breathPulse;
    const grad = ctx.createLinearGradient(headX - 10, headY, headX - 10 - fireLen, headY + 4);
    grad.addColorStop(0, '#fef08a');
    grad.addColorStop(0.5, '#f97316');
    grad.addColorStop(1, 'rgba(239, 68, 68, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(headX - 10, headY - 2);
    ctx.quadraticCurveTo(headX - 10 - fireLen * 0.6, headY - 11 * breathPulse, headX - 10 - fireLen, headY + 2);
    ctx.quadraticCurveTo(headX - 10 - fireLen * 0.6, headY + 11 * breathPulse, headX - 10, headY + 4);
    ctx.closePath();
    ctx.fill();
  } else if (type === 'bird') {
    const flap = Math.sin(tick * 0.22) * 14;
    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.moveTo(0, -6); ctx.lineTo(-32, -20 + flap); ctx.lineTo(-14, 8);
    ctx.moveTo(0, -6); ctx.lineTo(32, -20 + flap); ctx.lineTo(14, 8);
    ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 2, 13, 18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -18, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.moveTo(-12, -18); ctx.lineTo(-20, -15); ctx.lineTo(-12, -12); ctx.fill();
  } else if (type === 'witch') {
    const wIdx = Math.abs((state.activeRealm * 7 + state.encounterIdx * 13 + (state.runCorrect || 0) + (state.runTotal || 0))) % WITCH_VARIANTS.length;
    drawShapeWitch(wIdx, atk);
  } else if (type === 'goblin') {
    const gIdx = getEncounterVariantSeed(en) % GOBLIN_VARIANTS.length;
    drawGoblinVariant(gIdx, atk);
  } else if (type === 'bandit' || type === 'hill_clan') {
    // Upgraded Realm 5 Crag Bandit & Moon-Clan Berserker with articulated limbs, cloaks & weapons!
    const isClan = type === 'hill_clan';
    const stanceBob = Math.sin(tick * 0.14) * 2.5;
    const slashAng = Math.sin(tick * 0.12) * 0.35 - atk * 0.8;
    const skin = getEnemyHumanSkin(en);

    ctx.save();
    ctx.translate(0, stanceBob);
    ctx.lineWidth = 1.8; ctx.strokeStyle = '#090d16';

    // Flowing tattered canyon cloak
    ctx.fillStyle = isClan ? '#451a03' : '#1e1b4b';
    ctx.beginPath();
    ctx.moveTo(-14, -13); ctx.lineTo(14, -13); ctx.lineTo(20, 23); ctx.lineTo(0, 19); ctx.lineTo(-20, 23);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Articulated legs & wrapped mountain boots
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.roundRect(-11, 10, 7.5, 11, 3); ctx.roundRect(3.5, 10, 7.5, 11, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#78350f';
    ctx.beginPath(); ctx.roundRect(-12, 19, 8.5, 8, 2); ctx.roundRect(3, 19, 8.5, 8, 2); ctx.fill(); ctx.stroke();

    // Muscular leather/fur-trimmed torso & studded bandolier
    ctx.fillStyle = isClan ? '#7c2d12' : '#312e81';
    ctx.beginPath();
    ctx.moveTo(-16, -13); ctx.lineTo(16, -13); ctx.lineTo(12, 11); ctx.lineTo(-12, 11);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Fur shoulder mantle for Hill-Clan or leather straps for Bandit
    if (isClan) {
      ctx.fillStyle = '#d6d3d1';
      ctx.beginPath(); ctx.ellipse(0, -13, 18, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else {
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-14, -12); ctx.lineTo(11, 9); ctx.stroke();
      ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.8;
    }

    // Head, hood/horned helm & glowing eyes
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.arc(0, -22, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (isClan) {
      // Horned iron skullcap + braided beard
      ctx.fillStyle = '#57534e';
      ctx.beginPath(); ctx.arc(0, -24, 10.2, Math.PI, 0); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.moveTo(-9, -25); ctx.quadraticCurveTo(-18, -32, -15, -40); ctx.lineTo(-7, -28);
      ctx.moveTo(9, -25); ctx.quadraticCurveTo(18, -32, 15, -40); ctx.lineTo(7, -28);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#92400e';
      ctx.beginPath(); ctx.moveTo(-7, -18); ctx.lineTo(7, -18); ctx.lineTo(4, -6); ctx.lineTo(-4, -6); ctx.closePath(); ctx.fill();
    } else {
      // Pointed shadow assassin hood & crimson mask
      ctx.fillStyle = '#1e1b4b';
      ctx.beginPath();
      ctx.moveTo(-11, -20); ctx.quadraticCurveTo(0, -39, 12, -20); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-8, -21, 16, 5);
    }
    ctx.fillStyle = '#fde047';
    ctx.fillRect(-5, -24, 3, 2.5); ctx.fillRect(2, -24, 3, 2.5);

    // Front weapon arm (Heavy Cleaver Axe for Hill-Clan, Jagged Twin Blade for Bandit)
    ctx.save();
    ctx.translate(-15, -10);
    ctx.rotate(slashAng);
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.roundRect(-4, 0, 6.5, 13, 3); ctx.fill(); ctx.stroke();
    if (isClan) {
      ctx.fillStyle = '#78350f'; ctx.fillRect(-2, -22, 3.5, 36);
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath(); ctx.arc(-2, -16, 11, Math.PI * 0.5, Math.PI * 1.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath(); ctx.moveTo(-2, 11); ctx.lineTo(-6, -16); ctx.lineTo(2, -10); ctx.lineTo(1, 11); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
  } else if (type === 'knight' || type === 'warden') {
    // Upgraded Falcon-Crest Vale Knight & High Warden of the Eyrie!
    const isWarden = type === 'warden';
    const march = Math.sin(tick * 0.1) * 2;
    const swordSwing = Math.sin(tick * 0.09) * 0.25 - atk * 0.85;

    ctx.save();
    ctx.translate(0, march);
    ctx.lineWidth = 1.8; ctx.strokeStyle = '#090d16';

    // Royal Arryn sky-blue & silver flowing cape
    ctx.fillStyle = isWarden ? '#0369a1' : '#1d4ed8';
    ctx.beginPath();
    ctx.moveTo(-16, -14); ctx.lineTo(16, -14); ctx.lineTo(24, 25); ctx.lineTo(-24, 25);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Fluted steel greaves & sabatons
    ctx.fillStyle = '#475569';
    ctx.beginPath(); ctx.roundRect(-11, 10, 8, 11, 3); ctx.roundRect(3, 10, 8, 11, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath(); ctx.roundRect(-12, 19, 9, 8, 2); ctx.roundRect(3, 19, 9, 8, 2); ctx.fill(); ctx.stroke();

    // Gleaming breastplate with sky-blue & gold falcon crest
    ctx.fillStyle = isWarden ? '#f8fafc' : '#cbd5e1';
    ctx.beginPath();
    ctx.moveTo(-18, -14); ctx.lineTo(18, -14); ctx.lineTo(13, 12); ctx.lineTo(-13, 12);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    ctx.fillStyle = isWarden ? '#f59e0b' : '#0284c7';
    ctx.beginPath();
    ctx.moveTo(0, -9); ctx.lineTo(8, -3); ctx.lineTo(0, 6); ctx.lineTo(-8, -3);
    ctx.closePath(); ctx.fill();

    // Winged pauldrons
    ctx.fillStyle = isWarden ? '#fbbf24' : '#94a3b8';
    ctx.beginPath(); ctx.arc(-18, -12, 7.5, 0, Math.PI * 2); ctx.arc(18, -12, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Falcon-winged knight helm with glowing visor slit
    ctx.fillStyle = isWarden ? '#f8fafc' : '#cbd5e1';
    ctx.beginPath(); ctx.roundRect(-10.5, -33, 21, 19, [8, 8, 3, 3]); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(-8, -25, 16, 3.2);
    // Falcon wings on helm sides
    ctx.fillStyle = isWarden ? '#facc15' : '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(-10, -27); ctx.lineTo(-22, -39); ctx.lineTo(-12, -32);
    ctx.moveTo(10, -27); ctx.lineTo(22, -39); ctx.lineTo(12, -32);
    ctx.fill(); ctx.stroke();

    // Kite Shield with white falcon emblem on right arm
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.moveTo(12, -11); ctx.lineTo(26, -11); ctx.lineTo(26, 7); ctx.lineTo(19, 16); ctx.lineTo(12, 7);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(19, 1, 4, 0, Math.PI * 2); ctx.fill();

    // Radiant Broadsword on left arm
    ctx.save();
    ctx.translate(-18, -9);
    ctx.rotate(swordSwing);
    ctx.fillStyle = '#facc15'; ctx.fillRect(-7, 8, 12, 3.5);
    ctx.fillStyle = isWarden ? '#38bdf8' : '#f8fafc';
    ctx.beginPath(); ctx.moveTo(-3.5, 8); ctx.lineTo(-3.5, -24); ctx.lineTo(-1, -30); ctx.lineTo(1.5, -24); ctx.lineTo(1.5, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    ctx.restore();
  } else if (type === 'pirate' || type === 'pirate_captain') {
    const pirateVariant = type === 'pirate_captain'
      ? 'captain'
      : (((state.activeRealm + state.encounterIdx) % 2) === 1 ? 'bruiser' : 'deckhand');
    drawShapedPirate(pirateVariant, state.enemyShake > 2 ? 0.8 : 0, getEnemyHumanSkin(en));
} else if (type === 'ogre') {
    const variantIdx = getEncounterVariantSeed(en) % OGRE_VARIANTS.length;
    drawWarriorOgre(variantIdx, atk);
  } else if (type === 'dwarf') {
    const useAlt = (getEncounterVariantSeed(en) % 2) === 1;
    drawNewDwarf(useAlt, state.enemyShake > 2 ? 0.8 : 0, getEnemyHumanSkin(en));
  } else if (type === 'jungle_spider_boss') {
       drawGiantJungleSpiderBoss(atk);
     } else if (type === 'moss_hornet') {
       drawScaryMossHornet(atk);
     } else if (type === 'the_other') {
       drawTheOtherOnIceSpider(atk);
     } else if (type === 'wight') {
       drawWight(atk);
     } else if (type === 'firegheist') {
       drawFiregheist(atk);
  } else if (type === 'giant_spider') {
    const legWave = Math.sin(tick * 0.24) * 4;
    ctx.strokeStyle = '#1c1917';
    ctx.lineWidth = 3.2;
    [-1, 1].forEach(dir => {
      for (let lg = 0; lg < 4; lg++) {
        const ox = dir * (8 + lg * 3);
        const oy = -2 + lg * 3;
        const kneeX = ox + dir * 16;
        const kneeY = oy - 12 + (lg % 2 === 0 ? legWave : -legWave);
        const footX = ox + dir * 24;
        const footY = 26;
        ctx.beginPath();
        ctx.moveTo(ox, oy); ctx.lineTo(kneeX, kneeY); ctx.lineTo(footX, footY);
        ctx.stroke();
      }
    });
    ctx.fillStyle = '#1c1917';
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(10, -4, 16, 13, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-10, 2, 11, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(-16, 0, 2.2, 0, Math.PI * 2);
    ctx.arc(-12, -2, 2.0, 0, Math.PI * 2);
    ctx.arc(-12, 3, 2.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.moveTo(-18, 6); ctx.lineTo(-21, 13); ctx.lineTo(-15, 7); ctx.fill();
  } else if (type === 'magma_golem') {
       drawInfernalLavaGolem(atk);
     } else if (type === 'golem') {
       const golemVariant = r.prop === 'icy_peaks' ? 'ice' : 'golem';
       drawShapeGolem(golemVariant);
  } else if (type === 'yeti') {
    drawWampaYeti(atk);
  } else if (type === 'frozen_zombie') {
    ctx.fillStyle = '#0284c7';
    ctx.beginPath(); ctx.roundRect(-13, -12, 26, 34, 5); ctx.fill();
    ctx.fillStyle = '#7dd3fc';
    ctx.beginPath(); ctx.arc(0, -22, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(-24, -8, 14, 5);
    ctx.fillStyle = '#fef08a'; ctx.fillRect(-6, -24, 3, 3); ctx.fillRect(1, -24, 3, 3);
  } else if (type === 'fire_spirit') {
    const flicker = Math.sin(tick * 0.25) * 4;
    ctx.fillStyle = '#ea580c';
    ctx.beginPath();
    ctx.moveTo(0, -34 + flicker);
    ctx.quadraticCurveTo(22, -6, 14, 20);
    ctx.lineTo(-14, 20);
    ctx.quadraticCurveTo(-22, -6, 0, -34 + flicker);
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(0, 2, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7c2d12'; ctx.fillRect(-5, 0, 3, 4); ctx.fillRect(2, 0, 3, 4);
  } else if (type === 'skeleton') {
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -12); ctx.lineTo(0, 13);
    ctx.moveTo(0, 13); ctx.lineTo(-8, 26);
    ctx.moveTo(0, 13); ctx.lineTo(8, 26);
    ctx.moveTo(-12, -6); ctx.lineTo(14, -4);
    ctx.stroke();

    ctx.lineWidth = 1.6;
    [-7, -3, 1, 5].forEach((ry, rIdx) => {
      const rw = 8 - rIdx * 0.8;
      ctx.beginPath();
      ctx.moveTo(-rw, ry);
      ctx.lineTo(rw, ry);
      ctx.stroke();
    });

    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.arc(0, -21, 9.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(-3.5, -21, 2.2, 0, Math.PI * 2); ctx.arc(3.5, -21, 2.2, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#64748b';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(-14, 0, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(14, -22, 3, 24);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(11, -3, 9, 2.5);
  } else if (type === 'lich') {
    ctx.save();
    const aura = ctx.createRadialGradient(0, -4, 6, 0, -4, 48);
    aura.addColorStop(0, 'rgba(163, 230, 53, 0.55)');
    aura.addColorStop(0.6, 'rgba(132, 204, 22, 0.22)');
    aura.addColorStop(1, 'rgba(132, 204, 22, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath(); ctx.arc(0, -4, 48, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    const hemWave = Math.sin(tick * 0.12) * 3;
    ctx.fillStyle = '#581c87';
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-14, -14);
    ctx.lineTo(14, -14);
    ctx.lineTo(22 + hemWave, 27);
    ctx.lineTo(0, 23 - hemWave * 0.5);
    ctx.lineTo(-22 - hemWave, 27);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 1.5;
    [-8, -4, 0].forEach(ry => {
      ctx.beginPath(); ctx.moveTo(-6, ry); ctx.lineTo(6, ry); ctx.stroke();
    });

    ctx.fillStyle = '#3b0764';
    ctx.beginPath(); ctx.arc(0, -23, 13.5, Math.PI * 0.85, Math.PI * 2.15); ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.arc(0, -22, 10, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#f43f5e';
    ctx.beginPath(); ctx.arc(-4, -22, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#a3e635';
    ctx.beginPath(); ctx.arc(4, -22, 2.6, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#78350f';
    ctx.fillRect(19, -30, 4, 56);
    ctx.fillStyle = '#a3e635';
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(21, -40);
    ctx.lineTo(27, -33);
    ctx.lineTo(21, -26);
    ctx.lineTo(15, -33);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (type === 'owlbear') {
    // Baldur's Gate style brown & whitish owlbear
    ctx.fillStyle = '#5c3a21';
    ctx.beginPath(); ctx.roundRect(-24, -16, 48, 42, 16); ctx.fill();
    ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2; ctx.stroke();

    ctx.fillStyle = '#f1f5f9';
    ctx.beginPath(); ctx.ellipse(0, 6, 15, 16, 0, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#451a03';
    ctx.beginPath(); ctx.arc(-22, 4, 9, 0, Math.PI * 2); ctx.arc(22, 4, 9, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#78350f';
    ctx.beginPath(); ctx.arc(0, -24, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.arc(0, -25, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5c3a21';
    ctx.beginPath();
    ctx.moveTo(-14, -34); ctx.lineTo(-18, -46); ctx.lineTo(-6, -38);
    ctx.moveTo(14, -34); ctx.lineTo(18, -46); ctx.lineTo(6, -38);
    ctx.fill();

    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(-6, -26, 4.2, 0, Math.PI * 2); ctx.arc(6, -26, 4.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(-6, -26, 1.9, 0, Math.PI * 2); ctx.arc(6, -26, 1.9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.moveTo(-3, -22); ctx.lineTo(3, -22); ctx.lineTo(0, -15); ctx.closePath(); ctx.fill();
  } else if (type === 'bat') {
    const flap = Math.sin(tick * 0.28) * 12;
    ctx.fillStyle = '#4c1d95';
    ctx.beginPath();
    ctx.moveTo(0, -4); ctx.lineTo(-28, -16 + flap); ctx.lineTo(-16, 6);
    ctx.moveTo(0, -4); ctx.lineTo(28, -16 + flap); ctx.lineTo(16, 6);
    ctx.fill();
    ctx.beginPath(); ctx.arc(0, -4, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f43f5e'; ctx.fillRect(-4, -6, 3, 3); ctx.fillRect(2, -6, 3, 3);
  } else if (type === 'cavedweller') {
    // Primally terrifying hunched prehistoric man-like Cave Dweller (inspired by reference painting):
    // stooped muscular hominid posture, long knuckle-dragging arms, matted wild hair, heavy brow ridge,
    // sunken feral eyes, snarling fangs, and a jagged bone/wood club!
    const hunchBob = Math.sin(tick * 0.13) * 2.5;
    const lunge = atk > 0 ? Math.sin(atk * Math.PI) : 0;
    const clubSwing = Math.sin(tick * 0.10) * 0.25 - lunge * 1.15;

    ctx.save();
    ctx.translate(-lunge * 14, hunchBob);
    ctx.scale(1.18, 1.18);
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = '#090705';

    // Bent muscular prehistoric legs & bare clawed feet
    ctx.fillStyle = '#7c4a2d';
    ctx.beginPath();
    ctx.moveTo(-6, 6); ctx.lineTo(-12, 16); ctx.lineTo(-9, 27); ctx.lineTo(-3, 27); ctx.lineTo(-5, 16); ctx.lineTo(1, 7);
    ctx.moveTo(5, 6);  ctx.lineTo(11, 16);  ctx.lineTo(9, 27);  ctx.lineTo(15, 27); ctx.lineTo(16, 16); ctx.lineTo(11, 7);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Tattered animal-pelt loincloth
    ctx.fillStyle = '#451a03';
    ctx.beginPath();
    ctx.moveTo(-9, 3); ctx.lineTo(12, 3); ctx.lineTo(10, 13); ctx.lineTo(2, 10); ctx.lineTo(-7, 14);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Deeply hunched, barrel-chested muscular hominid torso leaning forward
    ctx.fillStyle = '#8d5524';
    ctx.beginPath();
    ctx.moveTo(-16, -12);
    ctx.quadraticCurveTo(-2, -21, 14, -10);
    ctx.lineTo(11, 6);
    ctx.lineTo(-10, 6);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Rib/muscle shading & matted body hair
    ctx.strokeStyle = '#4a2c11'; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-8, -6); ctx.lineTo(-2, -4);
    ctx.moveTo(-7, -1); ctx.lineTo(-1, 1);
    ctx.stroke();
    ctx.strokeStyle = '#090705'; ctx.lineWidth = 1.8;

    // Long knuckle-dragging rear arm reaching down toward the ground
    ctx.fillStyle = '#7c4a2d';
    ctx.beginPath();
    ctx.moveTo(6, -9); ctx.lineTo(13, 8); ctx.lineTo(10, 21); ctx.lineTo(5, 20); ctx.lineTo(7, 8); ctx.lineTo(1, -7);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Jutting forward hominid head with heavy Neanderthal brow ridge, wild matted hair & snarling fangs!
    ctx.save();
    ctx.translate(-15, -13);
    ctx.rotate(-0.12 - lunge * 0.15);

    // Wild matted reddish-brown hair & beard
    ctx.fillStyle = '#5c2d16';
    ctx.beginPath();
    ctx.arc(0, -3, 11.5, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Spiky wild hair locks
    ctx.beginPath();
    ctx.moveTo(-8, -11); ctx.lineTo(-11, -17); ctx.lineTo(-4, -13);
    ctx.moveTo(0, -13);  ctx.lineTo(1, -19);   ctx.lineTo(5, -12);
    ctx.moveTo(6, -10);  ctx.lineTo(11, -15);  ctx.lineTo(9, -7);
    ctx.fill(); ctx.stroke();

    // Gaunted prehistoric face & heavy jutting brow
    ctx.fillStyle = '#8d5524';
    ctx.beginPath(); ctx.ellipse(-1, -1, 8.5, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4a2c11';
    ctx.fillRect(-9, -6, 14, 3.5); // Heavy brow ridge

    // Sunken glowing feral eyes
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(-5.5, -2.5, 1.8, 0, Math.PI * 2); ctx.arc(0.5, -2.5, 1.8, 0, Math.PI * 2); ctx.fill();

    // Snarling open mouth with sharp primal teeth!
    ctx.fillStyle = '#1c1917';
    ctx.beginPath(); ctx.ellipse(-3, 4, 5.2, 3.4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.moveTo(-6.5, 1.5); ctx.lineTo(-5.2, 4.5); ctx.lineTo(-4, 1.5);
    ctx.moveTo(-1.5, 1.5); ctx.lineTo(-0.2, 4.5); ctx.lineTo(1, 1.5);
    ctx.moveTo(-5.5, 6.5); ctx.lineTo(-4.2, 4.0); ctx.lineTo(-3, 6.5);
    ctx.fill();
    ctx.restore();

    // Front muscular arm holding a jagged prehistoric bone/wood club low & forward (never covering his face!)
    ctx.save();
    ctx.translate(-9, -2);
    ctx.rotate(-0.42 + clubSwing * 0.75);
    ctx.fillStyle = '#8d5524';
    ctx.beginPath(); ctx.roundRect(-3.5, 0, 6.5, 16, 3); ctx.fill(); ctx.stroke();
    // Heavy knotted prehistoric club extending downward/forward from his fist
    ctx.save();
    ctx.translate(-1, 15);
    ctx.rotate(0.85);
    ctx.fillStyle = '#451a03';
    ctx.beginPath();
    ctx.moveTo(-2, -3); ctx.lineTo(-5, -24); ctx.lineTo(3, -27); ctx.lineTo(2, -3);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Bone/flint spikes embedded in club head
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(-4, -20); ctx.lineTo(-10, -23); ctx.lineTo(-4, -16);
    ctx.moveTo(2, -21);  ctx.lineTo(8, -24);   ctx.lineTo(2, -17);
    ctx.fill();
    ctx.restore();
    ctx.restore();

    ctx.restore();
  } else if (type === 'fae_dryad') {
    drawSylvanDryad(atk);
  } else if (type === 'thorn_sprite') {
    drawThornSprite(atk);
  } else if (type === 'satyr') {
    drawSatyr(atk);
  } else if (type === 'bone_courtier') {
    drawBoneCourtier(atk);
  } else if (type === 'bone_militia') {
    drawBoneMilitia(atk);
  } else if (type === 'bone_captain') {
    drawBoneCaptainJuggernaut(atk);
  } else if (type === 'fae_sprite') {
    const wingFlap = Math.sin(tick * 0.24) * 6;
    ctx.fillStyle = 'rgba(244, 114, 182, 0.55)';
    ctx.beginPath();
    ctx.ellipse(-14, -8, 12, 7 + wingFlap * 0.3, -0.4, 0, Math.PI * 2);
    ctx.ellipse(14, -8, 12, 7 + wingFlap * 0.3, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ec4899';
    ctx.beginPath(); ctx.arc(0, -4, 15, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(-5, -6, 3, 0, Math.PI * 2); ctx.arc(5, -6, 3, 0, Math.PI * 2); ctx.fill();
  } else if (type === 'balerion_kitty') {
    // Final Boss: Balerion, a little black kitty with pointy ears, green eyes, pink nose & twitching tail
    const tailSwish = Math.sin(tick * 0.16) * 7;
    ctx.strokeStyle = '#090d16'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(14, 10); ctx.quadraticCurveTo(26, 2, 22 + tailSwish, -10); ctx.stroke();

    // Little black body & paws
    ctx.fillStyle = '#090d16';
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(0, 8, 15, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillRect(-10, 16, 6, 12); ctx.fillRect(4, 16, 6, 12);

    // Little black head & pointy cat ears
    ctx.beginPath(); ctx.arc(0, -10, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-11, -16); ctx.lineTo(-13, -29); ctx.lineTo(-3, -21);
    ctx.moveTo(11, -16); ctx.lineTo(13, -29); ctx.lineTo(3, -21);
    ctx.fill(); ctx.stroke();

    // Bright green eyes, pink nose & whiskers
    ctx.fillStyle = '#4ade80';
    ctx.beginPath(); ctx.arc(-5, -11, 3.2, 0, Math.PI * 2); ctx.arc(5, -11, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#090d16';
    ctx.beginPath(); ctx.arc(-5, -11, 1.4, 0, Math.PI * 2); ctx.arc(5, -11, 1.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f472b6';
    ctx.beginPath(); ctx.moveTo(-2, -7); ctx.lineTo(2, -7); ctx.lineTo(0, -4.5); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-8, -7); ctx.lineTo(-17, -9);
    ctx.moveTo(-8, -5); ctx.lineTo(-17, -4);
    ctx.moveTo(8, -7); ctx.lineTo(17, -9);
    ctx.moveTo(8, -5); ctx.lineTo(17, -4);
    ctx.stroke();
  } else if (type === 'madman' || type === 'ghost') {
    drawHowlingMadman(atk);
  } else if (type === 'necromancer') {
    drawColossalBoneNecromancer(atk);
  } else {
    drawBlockyGolem({ tissue: '#38bdf8', rock: '#64748b', rockDark: '#334155', rockLight: '#94a3b8', crack: '#cbd5e1', eye: '#fde047' });
  }

  // Boss crown removed

  ctx.restore();
}

let _lastArenaFrameMs = 0;
const TARGET_FRAME_MS = 1000 / 60;

function animate(now) {
  requestAnimationFrame(animate);
  const ts = now || performance.now();
  if (_lastArenaFrameMs && (ts - _lastArenaFrameMs) < (TARGET_FRAME_MS - 1.5)) {
    return;
  }
  _lastArenaFrameMs = ts;
  tick++;
  const r = REALMS[state.activeRealm - 1], en = getEnemyForWave(state.activeRealm, state.encounterIdx);
  const isPirateBossStorm = (r.prop === 'dockside' && en.isBoss && state.enemyHp > 0);
  const isRealm3BossNight = (r.prop === 'peaks' && en.isBoss && state.enemyHp > 0);
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  if (isPirateBossStorm) {
    sky.addColorStop(0, '#070f1a');
    sky.addColorStop(0.55, '#1e293b');
    sky.addColorStop(1, '#334155');
  } else if (isRealm3BossNight) {
    sky.addColorStop(0, '#030712');
    sky.addColorStop(0.62, '#0f172a');
    sky.addColorStop(1, '#1e1b4b');
  } else {
    sky.addColorStop(0, r.sky[0]); sky.addColorStop(1, r.sky[1]);
  }
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

  const groundY = H - 38;

  // 1. Background layers
  drawBackgroundLayers(r);

  // 2. Ground layer (textured, no black bar) + moving mace-smash craters!
  drawGroundTexture(r, groundY);
  if (Array.isArray(state.groundCraters) && state.groundCraters.length > 0) {
    for (let ci = state.groundCraters.length - 1; ci >= 0; ci--) {
      const cr = state.groundCraters[ci];
      if (cr.realm !== state.activeRealm || (tick - cr.bornTick) > 650) {
        state.groundCraters.splice(ci, 1);
        continue;
      }
      cr.x -= 0.25; // Moves with the scrolling ground!
      const fade = Math.max(0, 1 - (tick - cr.bornTick) / 650);
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.fillStyle = '#090d16';
      ctx.beginPath();
      ctx.ellipse(cr.x, groundY + 4, 20, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#57534e';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cr.x, groundY + 4, 23, 6.5, 0, 0, Math.PI * 2);
      // Cracked fissures radiating from the crater
      ctx.moveTo(cr.x - 20, groundY + 4); ctx.lineTo(cr.x - 30, groundY + 2);
      ctx.moveTo(cr.x + 20, groundY + 4); ctx.lineTo(cr.x + 31, groundY + 6);
      ctx.moveTo(cr.x - 6, groundY + 9);  ctx.lineTo(cr.x - 12, groundY + 15);
      ctx.stroke();
      ctx.restore();
    }
  }

  // 3. Back grass layer (in front of ground, behind characters)
  drawBackgroundGrassLayer(r);

  // Ground-affixed shadows
  state.heroDash *= 0.84; state.enemyShake *= 0.82; state.heroShake *= 0.82;
  if (state.levelUpAnim > 0) state.levelUpAnim = Math.max(0, state.levelUpAnim - 0.016);

  const baseHeroX = Math.max(90, W * 0.22);
  const baseEnemyX = Math.min(W - 95, W * 0.78);
  const hx = baseHeroX + state.heroDash + Math.sin(tick * 0.3) * state.heroShake;
  const ex = baseEnemyX + Math.sin(tick * 0.3) * state.enemyShake;

  const nowMs = performance.now();
  const deathElapsed = (state.enemyHp <= 0 && state.enemyDeathStart) ? (nowMs - state.enemyDeathStart) : 0;
  const isDying = state.enemyHp <= 0 && state.enemyDeathStart && deathElapsed < 1500;
  const deathProg = isDying ? Math.min(1, deathElapsed / 1500) : (state.enemyHp <= 0 ? 1 : 0);

  // Hero shadow (always visible)
  ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
  ctx.beginPath();
  ctx.ellipse(hx, groundY + 3, 22, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Enemy shadow (fades out with enemy death and disappears completely when dead)
  if (state.enemyHp > 0 || isDying) {
    ctx.fillStyle = `rgba(0, 0, 0, ${(0.42 * (1 - deathProg)).toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(ex, groundY + 3, en.isBoss ? 32 : 24, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 4. Characters (Lich is drawn AFTER the cavern darkness filter so it is NEVER darkened!)
  const isUnlitLich = (r.prop === 'cavern' && en.visualType === 'lich');

  // Fleeing flock of cave bats scattering right before/as the Lich arrives!
  if (isUnlitLich && state.enemyHp > 0) {
    if (state._lichArrivalEncounter !== `${state.activeRealm}-${state.encounterIdx}`) {
      state._lichArrivalEncounter = `${state.activeRealm}-${state.encounterIdx}`;
      state._lichBatFleeStart = performance.now();
    }
    const fleeElapsed = performance.now() - (state._lichBatFleeStart || 0);
    if (fleeElapsed < 2200) {
      const fp = fleeElapsed / 2200;
      ctx.save();
      for (let lb = 0; lb < 14; lb++) {
        const bx = ex + 30 - fp * (W + 180) + (lb % 4) * 22;
        const by = groundY - 48 - (lb % 5) * 26 - fp * 42 + Math.sin(tick * 0.25 + lb) * 9;
        const flap = Math.sin(tick * 0.55 + lb * 1.4) * 6;
        ctx.fillStyle = '#090d16';
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx - 9, by - 4 + flap);
        ctx.lineTo(bx - 4, by + 2.5);
        ctx.lineTo(bx + 4, by + 2.5);
        ctx.lineTo(bx + 9, by - 4 + flap);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(bx - 2.2, by - 1, 1.4, 1.4);
        ctx.fillRect(bx + 1.0, by - 1, 1.4, 1.4);
      }
      ctx.restore();
    }
  }

  // Realm 3 War Mammoth Boss Fight: Arrows landing in the arena behind the player
  if (r.prop === 'peaks' && en.isBoss && state.enemyHp > 0) {
    ctx.save();
    for (let fa = 0; fa < 6; fa++) {
      const cycle = (tick * 1.35 + fa * 47) % 140;
      const landX = Math.max(36, hx - 48) + ((fa * 39) % 105);
      const landY = groundY - 4 - (fa % 3) * 4;
      const ang = Math.atan2(7.6, -2.5);
      if (cycle < 55) {
        const p = cycle / 55;
        const ax = landX + (1 - p) * 95;
        const ay = landY - (1 - p) * 285;
        ctx.save();
        ctx.translate(ax, ay);
        ctx.rotate(ang);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(9, 0); ctx.stroke();
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(7, -2.8); ctx.lineTo(7, 2.8); ctx.closePath(); ctx.fill();
        ctx.restore();
      } else {
        const fade = Math.max(0, 1 - (cycle - 55) / 85);
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(landX, landY);
        ctx.rotate(ang);
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(4, 0); ctx.stroke();
        ctx.fillStyle = '#f43f5e';
        ctx.fillRect(-15, -2, 4, 1.5);
        ctx.fillRect(-15, 0.5, 4, 1.5);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  renderHeroEntity(ctx, hx, groundY - 30, 1);
  if (state.enemyHp > 0 && !isUnlitLich) {
    drawEnemy(ex, groundY - (en.isBoss ? 42 : 28), r, en);
  } else if (isDying && !isUnlitLich) {
    // 1.5s Death Animation: turn white, then darken to black while fading out
    const ey = groundY - (en.isBoss ? 42 : 28);
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - Math.pow(deathProg, 1.35));
    if (deathProg < 0.30) {
      // Phase 1 (0 - 0.45s): Turn bright white
      const whiteAmt = Math.min(1, deathProg / 0.22);
      ctx.filter = `brightness(${1 + whiteAmt * 4}) saturate(${1 - whiteAmt})`;
      drawEnemy(ex, ey, r, en);
    } else {
      // Phase 2 (0.45s - 1.5s): Transition from white -> gray -> black as it fades out
      const darkPhase = (deathProg - 0.30) / 0.70; // 0 -> 1
      const brightVal = Math.max(0, 5 * (1 - darkPhase) * (1 - darkPhase));
      ctx.filter = `brightness(${brightVal.toFixed(3)}) grayscale(1)`;
      drawEnemy(ex, ey, r, en);
    }
    ctx.restore();
  }

  // 4b. In-arena Boss Victory Chest spawned where the boss died (opens & floats revealed treasure above it!)
  if (state.bossStageChest && state.bossStageChest.realm === state.activeRealm) {
    const bc = state.bossStageChest;
    bc.openProg = Math.min(1, bc.openProg + 0.045);
    bc.floatY = Math.min(34, bc.floatY + 0.85);
    const cx = bc.x;
    const cy = groundY - 12;

    ctx.save();
    ctx.translate(cx, cy);

    // Golden aura behind open chest
    const aura = ctx.createRadialGradient(0, -14, 4, 0, -14, 58);
    aura.addColorStop(0, 'rgba(250, 204, 21, 0.48)');
    aura.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath(); ctx.arc(0, -14, 58, 0, Math.PI * 2); ctx.fill();

    // Chest shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.beginPath(); ctx.ellipse(0, 15, 28, 6, 0, 0, Math.PI * 2); ctx.fill();

    // Chest base
    ctx.fillStyle = '#78350f'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-22, -4, 44, 20, [2, 2, 5, 5]); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(-20, -4, 5, 19); ctx.fillRect(15, -4, 5, 19);

    // Animated opening lid
    const lidLift = bc.openProg * 12;
    const lidScaleY = 1 - bc.openProg * 0.45;
    ctx.save();
    ctx.translate(0, -4 - lidLift);
    ctx.scale(1, lidScaleY);
    ctx.fillStyle = '#92400e'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-23, 0); ctx.lineTo(-23, -9); ctx.quadraticCurveTo(0, -18, 23, -9); ctx.lineTo(23, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(-20, -10, 5, 10); ctx.fillRect(15, -10, 5, 10);
    ctx.restore();

    // Revealed treasure floating above the open chest!
    if (bc.openProg > 0.35 && bc.item) {
      const itemY = -18 - bc.floatY + Math.sin(tick * 0.1) * 3;
      const rCols = {
        Common: '#cbd5e1',
        Rare: '#38bdf8',
        Epic: '#c084fc',
        Legendary: '#fbbf24',
        Mythic: '#fb7185'
      };
      const badgeCol = rCols[bc.item.rarity] || '#fde047';

      // Glowing treasure orb / badge
      ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.strokeStyle = badgeCol;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-64, itemY - 24, 128, 28, 8);
      ctx.fill(); ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = badgeCol;
      ctx.font = 'bold 9px "JetBrains Mono", monospace';
      ctx.fillText(`★ ${String(bc.item.rarity || 'RARE').toUpperCase()} TREASURE ★`, 0, itemY - 13);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px "Fredoka", sans-serif';
      ctx.fillText(bc.item.name, 0, itemY - 2);
    }

    ctx.restore();
  }

  // 5. Front grass layer (in front of ground AND characters, equal count to back grass)
  drawForegroundLayer(r);

  // 5a. Pirate Boss Fight In-Arena Tempest Rain & Storm Overcast
  if (isPirateBossStorm) {
    ctx.save();
    // Subtle periodic lightning flash in the storm clouds
    const flashCycle = tick % 210;
    if (flashCycle < 5) {
      ctx.fillStyle = `rgba(224, 242, 254, ${(0.22 - flashCycle * 0.04).toFixed(2)})`;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.55)';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    for (let ri = 0; ri < 95; ri++) {
      const rx = ((ri * 73 + tick * 6.5) % (W + 120)) - 60;
      const ry = ((ri * 41 + tick * 15.5) % (H + 40)) - 20;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + 7.5, ry + 18);
      ctx.stroke();
    }
    ctx.restore();
  }
// 5a2. Realm 3 War Mammoth Boss Fight: Nighttime vignette + foreground arrows landing in front of the player
  if (isRealm3BossNight) {
    ctx.save();
    ctx.fillStyle = 'rgba(2, 6, 23, 0.34)';
    ctx.fillRect(0, 0, W, H);

    // Warm firelight reflection on the foreground grass near the village fires
    const fgGlow = ctx.createLinearGradient(0, groundY - 24, 0, H);
    fgGlow.addColorStop(0, 'rgba(251, 146, 60, 0.16)');
    fgGlow.addColorStop(1, 'rgba(251, 146, 60, 0)');
    ctx.fillStyle = fgGlow;
    ctx.fillRect(0, groundY - 24, W, H - (groundY - 24));

    for (let fga = 0; fga < 5; fga++) {
      const cycle = (tick * 1.45 + fga * 59 + 22) % 150;
      const landX = Math.max(24, hx - 36) + ((fga * 43) % 96);
      const landY = groundY + 12 + (fga % 3) * 7;
      const ang = Math.atan2(7.8, -2.6);
      if (cycle < 52) {
        const p = cycle / 52;
        const ax = landX + (1 - p) * 105;
        const ay = landY - (1 - p) * 310;
        ctx.save();
        ctx.translate(ax, ay);
        ctx.rotate(ang);
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(10, 0); ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(8, -3); ctx.lineTo(8, 3); ctx.closePath(); ctx.fill();
        ctx.restore();
      } else {
        const fade = Math.max(0, 1 - (cycle - 52) / 98);
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(landX, landY);
        ctx.rotate(ang);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(4, 0); ctx.stroke();
        ctx.fillStyle = '#f43f5e';
        ctx.fillRect(-17, -2.2, 4.5, 1.6);
        ctx.fillRect(-17, 0.6, 4.5, 1.6);
        ctx.restore();
      }
    }
    ctx.restore();
  }
  // 5b. Realm 8 (Cavern) Full-Scene Darkness Filter (covers foreground, ground, bats & characters!)
  //     with dynamic radial light cutouts wherever passing wall torches illuminate the cave!
  if (r.prop === 'cavern') {
    if (!window._cavernLightCanvas) {
      window._cavernLightCanvas = document.createElement('canvas');
    }
    const lc = window._cavernLightCanvas;
    if (lc.width !== Math.round(W) || lc.height !== Math.round(H)) {
      lc.width = Math.round(W);
      lc.height = Math.round(H);
    }
    const lctx = lc.getContext('2d');
    lctx.globalCompositeOperation = 'source-over';
    lctx.clearRect(0, 0, W, H);
    // Smooth, epilepsy-safe 2-second illumination wave when the Lich spawns in so you see the bats flee!
    let lichLightBoost = 0;
    if (isUnlitLich && state._lichBatFleeStart) {
      const el = performance.now() - state._lichBatFleeStart;
      if (el >= 0 && el < 2000) {
        if (el < 450) lichLightBoost = el / 450;
        else if (el < 1100) lichLightBoost = 1;
        else lichLightBoost = Math.max(0, 1 - (el - 1100) / 900);
      }
    }

    // Deep shadow blanket covering background, ground, characters AND foreground (fades smoothly during Lich arrival)
    const baseDarkAlpha = 0.88 * (1 - lichLightBoost * 0.72);
    lctx.fillStyle = `rgba(1, 2, 5, ${baseDarkAlpha.toFixed(3)})`;
    lctx.fillRect(0, 0, W, H);

    // Punch warm circular light holes for each passing wall torch!
    lctx.globalCompositeOperation = 'destination-out';
    const torches = state._cavernTorches || [];
    torches.forEach(tr => {
      const rad = 148 + tr.flick * 4;
      const g = lctx.createRadialGradient(tr.x, tr.y, 10, tr.x, tr.y, rad);
      g.addColorStop(0, 'rgba(0, 0, 0, 1)');
      g.addColorStop(0.55, 'rgba(0, 0, 0, 0.72)');
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      lctx.fillStyle = g;
      lctx.beginPath();
      lctx.arc(tr.x, tr.y, rad, 0, Math.PI * 2);
      lctx.fill();
    });

    // Subtle faint personal lantern aura around hero so player silhouette is readable even between torches
    const hg = lctx.createRadialGradient(hx, groundY - 36, 4, hx, groundY - 36, 56);
    hg.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
    hg.addColorStop(1, 'rgba(0, 0, 0, 0)');
    lctx.fillStyle = hg;
    lctx.beginPath();
    lctx.arc(hx, groundY - 36, 56, 0, Math.PI * 2);
    lctx.fill();

    // Composite the darkness shadow layer over the entire arena (including foreground!)
    ctx.drawImage(lc, 0, 0, W, H);

    // Add warm amber-orange torchlight tint over the lit zones so foreground & characters glow warmly when passing a torch
    ctx.save();
    torches.forEach(tr => {
      const rad = 145 + tr.flick * 4;
      const warm = ctx.createRadialGradient(tr.x, tr.y, 4, tr.x, tr.y, rad);
      warm.addColorStop(0, 'rgba(251, 146, 60, 0.26)');
      warm.addColorStop(0.6, 'rgba(217, 119, 6, 0.10)');
      warm.addColorStop(1, 'rgba(251, 146, 60, 0)');
      ctx.fillStyle = warm;
      ctx.beginPath();
      ctx.arc(tr.x, tr.y, rad, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  // 5c. Render Lich IN FRONT of the cavern darkness filter so it is never darkened!
  if (isUnlitLich) {
    if (state.enemyHp > 0) {
      const el = performance.now() - (state._lichBatFleeStart || 0);
      if (el >= 0 && el < 2000) {
        const wave = el < 450 ? (el / 450) : el < 1100 ? 1 : Math.max(0, 1 - (el - 1100) / 900);
        ctx.save();
        const arriveGlow = ctx.createRadialGradient(ex, groundY - 56, 8, ex, groundY - 56, 240);
        arriveGlow.addColorStop(0, `rgba(220, 252, 231, ${(wave * 0.34).toFixed(3)})`);
        arriveGlow.addColorStop(0.55, `rgba(163, 230, 53, ${(wave * 0.14).toFixed(3)})`);
        arriveGlow.addColorStop(1, 'rgba(163, 230, 53, 0)');
        ctx.fillStyle = arriveGlow;
        ctx.beginPath(); ctx.arc(ex, groundY - 56, 240, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      drawEnemy(ex, groundY - (en.isBoss ? 42 : 28), r, en);
    } else if (isDying) {
      const ey = groundY - (en.isBoss ? 42 : 28);
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - Math.pow(deathProg, 1.35));
      if (deathProg < 0.30) {
        const whiteAmt = Math.min(1, deathProg / 0.22);
        ctx.filter = `brightness(${1 + whiteAmt * 4}) saturate(${1 - whiteAmt})`;
        drawEnemy(ex, ey, r, en);
      } else {
        const darkPhase = (deathProg - 0.30) / 0.70;
        const brightVal = Math.max(0, 5 * (1 - darkPhase) * (1 - darkPhase));
        ctx.filter = `brightness(${brightVal.toFixed(3)}) grayscale(1)`;
        drawEnemy(ex, ey, r, en);
      }
      ctx.restore();
    }
  }

  for (let i = state.particles.length - 1; i >= 0; i--) {
    const pt = state.particles[i];
    pt.x += pt.vx; pt.y += pt.vy; pt.life -= 0.02;
    if (pt.life <= 0) { state.particles.splice(i, 1); continue; }
    ctx.save(); ctx.globalAlpha = Math.max(0, pt.life); ctx.fillStyle = pt.color;
    ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }

  for (let i = state.effects.length - 1; i >= 0; i--) {
    const ef = state.effects[i];
    ef.p += 0.07;
    if (ef.p < 0) continue;
    const sx = ef.fromHero ? baseHeroX + 24 : baseEnemyX - 24;
    const tx = ef.fromHero ? baseEnemyX - 20 : baseHeroX + 16;
    const cx = sx + (tx - sx) * Math.min(1, ef.p);
    ctx.fillStyle = ef.fromHero ? (ef.crit ? '#fde047' : '#38bdf8') : (ef.small ? '#fda4af' : '#f43f5e');
    ctx.beginPath(); ctx.arc(cx, H - 82, ef.crit ? 14 : (ef.small ? 6 : 10), 0, Math.PI * 2); ctx.fill();
    if (ef.p >= 1) {
      if (ef.fromHero) state.enemyShake = 14;
      else state.heroShake = ef.small ? 7 : 14;
      state.effects.splice(i, 1);
    }
  }

  if (!document.getElementById('loot-modal').classList.contains('hidden')) {
    renderChestScene(cctx);
  }

  if (!document.getElementById('run-end-modal').classList.contains('hidden') &&
      !document.getElementById('boss-chest-box').classList.contains('hidden')) {
    renderChestScene(bctx);
  }

  if (!document.getElementById('armory-modal').classList.contains('hidden')) {
    pctx.clearRect(0, 0, 180, 170);
    pctx.fillStyle = '#1e293b'; pctx.fillRect(0, 138, 180, 32);
    renderHeroEntity(pctx, 90, 108, 1.35);
  }

  if (!document.getElementById('quickview-modal').classList.contains('hidden')) {
    qvCtx.clearRect(0, 0, 210, 190);
    qvCtx.fillStyle = '#1e293b'; qvCtx.fillRect(0, 155, 210, 35);
    renderHeroEntity(qvCtx, 105, 122, 1.5, { wardrobe: quickViewState.previewWardrobe, pet: quickViewState.previewPet, petVariant: state.cosmetics.petVariant, petPattern: state.cosmetics.petPattern || 'solid' });
  }

  if (typeof titleCardState !== 'undefined' && titleCardState.alpha > 0.01) {
    if (titleCardState.dismissed) {
      titleCardState.alpha = Math.max(0, titleCardState.alpha - 0.045);
    }
    ctx.save();
    ctx.globalAlpha = titleCardState.alpha;

    // Rich dark-navy vignette card centered in the stage
    const cardW = Math.min(W - 40, 440);
    const cardH = 132;
    const cx = W * 0.5;
    const cy = H * 0.46;

    ctx.fillStyle = 'rgba(9, 13, 22, 0.86)';
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(cx - cardW / 2, cy - cardH / 2, cardW, cardH, 18);
    ctx.fill();
    ctx.stroke();

    // Inner cyan accent border
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(cx - cardW / 2 + 6, cy - cardH / 2 + 6, cardW - 12, cardH - 12, 13);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.fillText('KLEINLESSONS • 12-REALM PHYSICS ROGUELITE', cx, cy - 34);

    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 26px "Fredoka", sans-serif';
    ctx.fillText('⚔️ PHYSICS QUEST ⚔️', cx, cy - 2);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 13px "Fredoka", sans-serif';
    ctx.fillText('Summit Roguelite • Click or Answer to Begin!', cx, cy + 24);

    const pulse = 0.65 + 0.35 * Math.sin(tick * 0.1);
    ctx.fillStyle = `rgba(74, 222, 128, ${pulse.toFixed(2)})`;
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.fillText('▶ CLICK ANYWHERE TO START SOUNDTRACK & ADVENTURE', cx, cy + 46);

    ctx.restore();
  }

}

/* ==================== 11. INTERACTIVE PETTING ROOM, DISHES & STRAWBERRY QUIZ ==================== */
const PET_ROOMS = [
  { id: 'meadow',  name: '🌼 Sunny Meadow',     cost: 0,   bgTop: '#bae6fd', bgBot: '#dcfce7', floor: '#4ade80', trim: '#16a34a' },
  { id: 'cozy',    name: '🪵 Cozy Cabin',       cost: 150, bgTop: '#fef3c7', bgBot: '#fde68a', floor: '#b45309', trim: '#78350f' },
  { id: 'cosmic',  name: '🌌 Starlight Lounge', cost: 350, bgTop: '#1e1b4b', bgBot: '#312e81', floor: '#4c1d95', trim: '#a855f7' },
  { id: 'beach',   name: '🏖️ Tropical Cove',    cost: 600, bgTop: '#38bdf8', bgBot: '#fef08a', floor: '#facc15', trim: '#0284c7' }
];

const FOOD_DISH_POS  = { x: 130, y: 175 };
const WATER_DISH_POS = { x: 510, y: 175 };

let petRoomAnimId = null;
let roomPetActors = [];
let selectedRoomPetId = null;
let roomFloatingHearts = [];
let currentReviewQ = null;

function getPetState(petId) {
  if (!state.petStats) state.petStats = {};
  if (!state.petStats[petId]) {
    state.petStats[petId] = { happiness: 20, heartsRemainingRealms: 0 };
  }
  return state.petStats[petId];
}

function getActiveRoomRoster() {
  const owned = (state.cosmetics.unlockedPets || ['robson']).filter(id => id && id !== 'none');
  if (!Array.isArray(state.petRoomRoster) || state.petRoomRoster.length === 0) {
    state.petRoomRoster = owned.slice(0, 6);
  }
  state.petRoomRoster = state.petRoomRoster.filter(id => owned.includes(id));
  if (state.petRoomRoster.length === 0 && owned.length > 0) {
    state.petRoomRoster = [owned[0]];
  }
  return state.petRoomRoster;
}

function togglePetInRoom(petId) {
  const owned = (state.cosmetics.unlockedPets || ['robson']).filter(id => id && id !== 'none');
  if (!owned.includes(petId)) return;
  const roster = getActiveRoomRoster();
  const idx = roster.indexOf(petId);
  if (idx >= 0) {
    if (roster.length <= 1) {
      showPetRoomToast('Keep at least 1 pet in the sanctuary!');
      return;
    }
    roster.splice(idx, 1);
  } else {
    if (roster.length >= 10) {
      showPetRoomToast('Max 10 pets in the sanctuary at once!');
      return;
    }
    roster.push(petId);
  }
  state.petRoomRoster = roster;
  saveQuest();
  openPetRoom();
}

function renderPetRoomRosterSelector() {
  let bar = document.getElementById('pet-room-roster-selector');
  if (!bar) {
    const canvasWrap = document.getElementById('pet-room-canvas')?.parentElement;
    if (!canvasWrap) return;
    bar = document.createElement('div');
    bar.id = 'pet-room-roster-selector';
    bar.className = 'bg-slate-950/90 border border-slate-800 rounded-xl px-2.5 py-1.5 shrink-0 flex items-center justify-between gap-2 text-xs';
    canvasWrap.parentNode.insertBefore(bar, canvasWrap);
  }
  const owned = (state.cosmetics.unlockedPets || ['robson']).filter(id => id && id !== 'none');
  const activeSet = new Set(getActiveRoomRoster());
  const curId = owned.includes(window._petRoomDropdownVal) ? window._petRoomDropdownVal : (owned[0] || 'robson');
  window._petRoomDropdownVal = curId;
  const inRoom = activeSet.has(curId);

  bar.innerHTML = `
    <span class="font-bold text-pink-300 whitespace-nowrap">🐾 Room (${activeSet.size}/10):</span>
    <select onchange="window._petRoomDropdownVal=this.value; renderPetRoomRosterSelector();"
      class="flex-1 min-w-0 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-bold text-white">
      ${owned.map(id => {
        const meta = COSMETIC_CATALOG.pets.find(p => p.id === id) || { id, name: id, icon: '🐾' };
        return `<option value="${id}" ${id === curId ? 'selected' : ''}>${activeSet.has(id) ? '✓ ' : '+ '}${meta.icon || '🐾'} ${meta.name}</option>`;
      }).join('')}
    </select>
    <button type="button" onclick="togglePetInRoom(window._petRoomDropdownVal)"
      class="px-2.5 py-1 rounded-lg font-extrabold text-xs shrink-0 ${inRoom ? 'bg-rose-600/80 hover:bg-rose-500 text-white' : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'}">
      ${inRoom ? 'Remove' : '+ Add'}
    </button>
  `;
}

function openPetRoom() {
  const modal = document.getElementById('pet-room-modal');
  modal.classList.remove('hidden');

  const sel = document.getElementById('room-theme-select');
  sel.innerHTML = PET_ROOMS.map(rm => {
    const unlocked = (state.unlockedRooms || ['meadow']).includes(rm.id);
    return `<option value="${rm.id}" ${state.activePetRoom === rm.id ? 'selected' : ''}>
      ${rm.name} ${unlocked ? '' : `(🔒 ${rm.cost} 🪙)`}
    </option>`;
  }).join('');

  renderPetRoomRosterSelector();

  const roster = getActiveRoomRoster();
  roomPetActors = roster.map((id, idx) => {
    const meta = COSMETIC_CATALOG.pets.find(p => p.id === id) || { id, name: id };
    return {
      id,
      name: meta.name,
      x: 185 + ((idx * 95) % 280),
      y: 135 + ((idx * 24) % 45),
      vx: (Math.random() < 0.5 ? -1 : 1) * (0.55 + Math.random() * 0.55),
      vy: (Math.random() < 0.5 ? -1 : 1) * (0.25 + Math.random() * 0.30),
      phase: idx * 1.4,
      goal: null,
      eatTimer: 0
    };
  });

  if (!selectedRoomPetId || !roster.includes(selectedRoomPetId)) {
    selectedRoomPetId = roster.includes('robson') ? 'robson' : (roster[0] || null);
  }

  updatePetRoomUI();
  loadNextReviewQuestion();

  const prCanvas = document.getElementById('pet-room-canvas');
  prCanvas.onclick = (e) => {
    const rect = prCanvas.getBoundingClientRect();
    const scaleX = prCanvas.width / rect.width;
    const scaleY = prCanvas.height / rect.height;
    const cx = (e.clientX - rect.left) * scaleX;
    const cy = (e.clientY - rect.top) * scaleY;

    if (Math.hypot(cx - FOOD_DISH_POS.x, cy - FOOD_DISH_POS.y) < 36 && selectedRoomPetId) {
      const actor = roomPetActors.find(a => a.id === selectedRoomPetId);
      if (actor) { actor.goal = 'food'; actor.eatTimer = 0; showPetRoomToast(`🍖 ${actor.name} is heading to the food bowl!`); }
      return;
    }
    if (Math.hypot(cx - WATER_DISH_POS.x, cy - WATER_DISH_POS.y) < 36 && selectedRoomPetId) {
      const actor = roomPetActors.find(a => a.id === selectedRoomPetId);
      if (actor) { actor.goal = 'water'; actor.eatTimer = 0; showPetRoomToast(`💧 ${actor.name} is heading to the water dish!`); }
      return;
    }

    let clicked = null;
    for (const actor of roomPetActors) {
      if (Math.hypot(actor.x - cx, actor.y - cy) < 34) {
        clicked = actor;
        break;
      }
    }
    if (clicked) {
      selectedRoomPetId = clicked.id;
      petSelectedCompanion();
    }
  };

  if (typeof soundtrackEngine !== 'undefined') soundtrackEngine.syncTrack();
  if (!petRoomAnimId) renderPetRoomLoop();
}

function closePetRoom() {
  document.getElementById('pet-room-modal').classList.add('hidden');
  if (petRoomAnimId) {
    cancelAnimationFrame(petRoomAnimId);
    petRoomAnimId = null;
  }
  refreshUI();
  if (typeof soundtrackEngine !== 'undefined') soundtrackEngine.syncTrack();
}

function changePetRoom(roomId) {
  const rm = PET_ROOMS.find(r => r.id === roomId);
  if (!rm) return;
  if (!(state.unlockedRooms || []).includes(roomId)) {
    if (state.coins < rm.cost) {
      showPetRoomToast(`Need ${rm.cost} 🪙 to unlock ${rm.name}!`);
      document.getElementById('room-theme-select').value = state.activePetRoom;
      return;
    }
    state.coins -= rm.cost;
    state.unlockedRooms.push(roomId);
    audio.playLevelUp();
    showPetRoomToast(`🎉 Unlocked ${rm.name}!`);
  }
  state.activePetRoom = roomId;
  saveQuest();
  refreshUI();
  openPetRoom();
}

function showPetRoomToast(msg) {
  const el = document.getElementById('pet-room-toast');
  if (!el) return;
  el.textContent = msg;
  el.style.opacity = '1';
  clearTimeout(el._timer);
  el._timer = setTimeout(() => { el.style.opacity = '0'; }, 1800);
}

function spawnRoomHeartBurst(x, y, count = 4) {
  for (let i = 0; i < count; i++) {
    roomFloatingHearts.push({
      x: x + (Math.random() - 0.5) * 26,
      y: y - 14,
      vx: (Math.random() - 0.5) * 0.9,
      vy: -1.1 - Math.random() * 0.9,
      life: 1.0
    });
  }
}

function petSelectedCompanion() {
  if (!selectedRoomPetId) return;
  state.petsUsedThisRealm = state.petsUsedThisRealm || 0;
  if (state.petsUsedThisRealm >= 5) {
    audio.tone(180, 'sawtooth', 0.14);
    showPetRoomToast('Max 5 total pets reached! Clear/switch region to pet again.');
    updatePetRoomUI();
    return;
  }
  state.petsUsedThisRealm++;
  const ps = getPetState(selectedRoomPetId);
  ps.happiness = Math.min(100, ps.happiness + 10);
  if (ps.happiness >= 70) ps.heartsRemainingRealms = 1;
  audio.playHeal();
  const actor = roomPetActors.find(a => a.id === selectedRoomPetId);
  if (actor) spawnRoomHeartBurst(actor.x, actor.y, 4);
  showPetRoomToast(`❤️ Petted! (${5 - state.petsUsedThisRealm} total pets left this run)`);
  saveQuest();
  updatePetRoomUI();
}

function feedSelectedCompanion() {
  if (!selectedRoomPetId) return;
  if ((state.strawberries || 0) <= 0) {
    audio.tone(170, 'sawtooth', 0.14);
    showPetRoomToast('No strawberries! Answer review questions on the right.');
    return;
  }
  state.strawberries--;
  const ps = getPetState(selectedRoomPetId);
  ps.happiness = Math.min(100, ps.happiness + 25);
  if (ps.happiness >= 70) ps.heartsRemainingRealms = 1;
  audio.playLevelUp();
  const actor = roomPetActors.find(a => a.id === selectedRoomPetId);
  if (actor) {
    actor.goal = 'food';
    actor.eatTimer = 0;
    spawnRoomHeartBurst(actor.x, actor.y, 7);
  }
  showPetRoomToast(ps.happiness >= 70
    ? '🍓 Yum! Hearts will float for 1 region!'
    : '🍓 Fed 1 Strawberry! (+25 ❤️)');
  saveQuest();
  refreshUI();
  updatePetRoomUI();
}

function updatePetRoomUI() {
  document.getElementById('room-strawberry-count').textContent = `🍓 ${state.strawberries || 0}`;
  const hudStraw = document.getElementById('hud-strawberries');
  if (hudStraw) hudStraw.textContent = `🍓 ${state.strawberries || 0}`;

  if (!selectedRoomPetId) return;
  const meta = COSMETIC_CATALOG.pets.find(p => p.id === selectedRoomPetId) || { name: selectedRoomPetId, icon: '🐾' };
  const ps = getPetState(selectedRoomPetId);
  const left = Math.max(0, 5 - (state.petsUsedThisRealm || 0));
  const hasHearts = ps.happiness >= 70 && (ps.heartsRemainingRealms || 0) > 0;

  document.getElementById('selected-pet-name').textContent = `${meta.icon || '🐾'} ${meta.name}`;
  document.getElementById('selected-pet-pets-left').textContent = `Total pets left this run: ${left} / 5`;
  document.getElementById('selected-pet-mood').textContent = `Happiness: ${ps.happiness}% ${hasHearts ? '💕 (1 Region)' : ''}`;
  document.getElementById('selected-pet-bar').style.width = `${ps.happiness}%`;
}

async function loadNextReviewQuestion() {
  const unlockedUnits = [];
  for (let u = 1; u <= 12; u++) {
    if (typeof isRealmUnlocked === 'function' ? isRealmUnlocked(u) : u <= Math.max(1, state.activeRealm || 1)) {
      unlockedUnits.push(u);
    }
  }
  const unitToPull = unlockedUnits.length ? pickRandom(unlockedUnits) : 1;
  const templates = await loadUnitTemplates(unitToPull);
  currentReviewQ = pickRandom(templates).generate();
  const qEl = document.getElementById('quiz-question-text');
  renderMathText(qEl, `[Unit ${unitToPull}] ${currentReviewQ.prompt}`);

  const optsEl = document.getElementById('quiz-options');
  optsEl.innerHTML = '';
  buildUniqueChoices(currentReviewQ).forEach(choice => {
    const btn = document.createElement('button');
    btn.className = 'px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-700 border border-slate-700 text-left text-[11px] font-bold text-slate-100 transition';
    renderMathText(btn, choice.text);
    btn.onclick = () => {
      if (choice.ok) {
        state.strawberries = (state.strawberries || 0) + 2;
        audio.playChestOpen();
        showPetRoomToast('🍓 Correct! +2 Strawberries earned!');
        saveQuest();
        refreshUI();
        updatePetRoomUI();
        loadNextReviewQuestion();
      } else {
        audio.tone(150, 'sawtooth', 0.16);
        btn.classList.add('border-rose-500', 'bg-rose-950', 'opacity-60');
        btn.disabled = true;
        // Consequence: all pets lose 5% happiness per wrong answer picked!
        const allPetIds = new Set([
          ...(state.cosmetics.unlockedPets || []).filter(id => id && id !== 'none'),
          ...Object.keys(state.petStats || {})
        ]);
        allPetIds.forEach(pid => {
          const ps = getPetState(pid);
          ps.happiness = Math.max(0, (ps.happiness || 0) - 5);
          if (ps.happiness < 70) ps.heartsRemainingRealms = 0;
        });
        saveQuest();
        refreshUI();
        updatePetRoomUI();
        showPetRoomToast('💔 Wrong! All pets lost -5% happiness!');
      }
    };
    optsEl.appendChild(btn);
  });
}

function drawSanctuaryDishes(rctx, t) {
  const fx = FOOD_DISH_POS.x, fy = FOOD_DISH_POS.y;
  rctx.save();
  rctx.fillStyle = 'rgba(0,0,0,0.32)';
  rctx.beginPath(); rctx.ellipse(fx, fy + 8, 26, 6, 0, 0, Math.PI * 2); rctx.fill();
  rctx.fillStyle = '#b45309';
  rctx.beginPath(); rctx.ellipse(fx, fy - 2, 18, 7, 0, Math.PI, 0); rctx.fill();
  rctx.fillStyle = '#fb7185';
  rctx.beginPath(); rctx.arc(fx - 5, fy - 5, 3, 0, Math.PI * 2); rctx.arc(fx + 4, fy - 6, 3, 0, Math.PI * 2); rctx.fill();
  rctx.fillStyle = '#e11d48'; rctx.strokeStyle = '#881337'; rctx.lineWidth = 2;
  rctx.beginPath();
  rctx.moveTo(fx - 22, fy - 2); rctx.lineTo(fx + 22, fy - 2);
  rctx.lineTo(fx + 17, fy + 8); rctx.lineTo(fx - 17, fy + 8);
  rctx.closePath(); rctx.fill(); rctx.stroke();
  rctx.font = 'bold 10px "Fredoka", sans-serif'; rctx.textAlign = 'center'; rctx.fillStyle = '#0f172a';
  rctx.fillText('🍖 Food', fx, fy + 20);
  rctx.restore();

  const wx = WATER_DISH_POS.x, wy = WATER_DISH_POS.y;
  rctx.save();
  rctx.fillStyle = 'rgba(0,0,0,0.32)';
  rctx.beginPath(); rctx.ellipse(wx, wy + 8, 26, 6, 0, 0, Math.PI * 2); rctx.fill();
  rctx.fillStyle = '#0284c7'; rctx.strokeStyle = '#0c4a6e'; rctx.lineWidth = 2;
  rctx.beginPath();
  rctx.moveTo(wx - 22, wy - 2); rctx.lineTo(wx + 22, wy - 2);
  rctx.lineTo(wx + 17, wy + 8); rctx.lineTo(wx - 17, wy + 8);
  rctx.closePath(); rctx.fill(); rctx.stroke();
  rctx.fillStyle = '#7dd3fc';
  rctx.beginPath(); rctx.ellipse(wx, wy - 2, 19, 4.5, 0, 0, Math.PI * 2); rctx.fill();
  rctx.strokeStyle = '#ffffff'; rctx.lineWidth = 1.2;
  const rip = 4 + Math.sin(t * 0.12) * 3;
  rctx.beginPath(); rctx.ellipse(wx, wy - 2, rip, 1.4, 0, 0, Math.PI * 2); rctx.stroke();
  rctx.font = 'bold 10px "Fredoka", sans-serif'; rctx.textAlign = 'center'; rctx.fillStyle = '#0f172a';
  rctx.fillText('💧 Water', wx, wy + 20);
  rctx.restore();
}

let _lastPetRoomFrameMs = 0;
function renderPetRoomLoop(now) {
  const prCanvas = document.getElementById('pet-room-canvas');
  if (!prCanvas || document.getElementById('pet-room-modal').classList.contains('hidden')) {
    petRoomAnimId = null;
    return;
  }
  petRoomAnimId = requestAnimationFrame(renderPetRoomLoop);
  const ts = now || performance.now();
  if (_lastPetRoomFrameMs && (ts - _lastPetRoomFrameMs) < (TARGET_FRAME_MS - 1.5)) {
    return;
  }
  _lastPetRoomFrameMs = ts;
  const rctx = prCanvas.getContext('2d');
  const rw = prCanvas.width, rh = prCanvas.height;
  const room = PET_ROOMS.find(r => r.id === state.activePetRoom) || PET_ROOMS[0];

  const grad = rctx.createLinearGradient(0, 0, 0, rh * 0.55);
  grad.addColorStop(0, room.bgTop);
  grad.addColorStop(1, room.bgBot);
  rctx.fillStyle = grad;
  rctx.fillRect(0, 0, rw, rh * 0.55);

  rctx.fillStyle = room.floor;
  rctx.fillRect(0, rh * 0.55, rw, rh * 0.45);
  rctx.fillStyle = room.trim;
  rctx.fillRect(0, rh * 0.55 - 4, rw, 8);

  drawSanctuaryDishes(rctx, tick);

  roomPetActors.forEach(actor => {
    if (!actor.goal && Math.random() < 0.0025) {
      actor.goal = Math.random() < 0.5 ? 'food' : 'water';
      actor.eatTimer = 0;
    }

    if (actor.goal) {
      const target = actor.goal === 'food'
        ? { x: FOOD_DISH_POS.x + 24, y: FOOD_DISH_POS.y - 4 }
        : { x: WATER_DISH_POS.x - 24, y: WATER_DISH_POS.y - 4 };
      const dx = target.x - actor.x;
      const dy = target.y - actor.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 6) {
        actor.x += (dx / dist) * 1.15;
        actor.y += (dy / dist) * 0.85;
      } else {
        actor.eatTimer++;
        if (actor.eatTimer % 45 === 1) {
          spawnRoomHeartBurst(actor.x, actor.y - 6, 1);
        }
        if (actor.eatTimer > 130) {
          actor.goal = null;
          actor.eatTimer = 0;
        }
      }
    } else {
      actor.x += actor.vx;
      actor.y += actor.vy;
      if (actor.x < 65 || actor.x > rw - 65) actor.vx *= -1;
      if (actor.y < rh * 0.55 + 12 || actor.y > rh - 24) actor.vy *= -1;
    }

    const isSel = actor.id === selectedRoomPetId;
    if (isSel) {
      rctx.strokeStyle = '#f472b6';
      rctx.lineWidth = 2;
      rctx.beginPath();
      rctx.ellipse(actor.x, actor.y + 11, 18, 6, 0, 0, Math.PI * 2);
      rctx.stroke();
    }

    const flipActive = actor.id === selectedRoomPetId && state.petFlip && state.petFlip.active;
    if (flipActive && typeof window.stepAndApplyPetFlip === 'function') {
      rctx.save();
      rctx.translate(actor.x, actor.y);
      window.stepAndApplyPetFlip(rctx);
      drawPetCompanion(
        rctx,
        0,
        0,
        actor.id,
        actor.id === state.cosmetics.pet ? state.cosmetics.petVariant : 'classic',
        actor.id === state.cosmetics.pet ? (state.cosmetics.petPattern || 'solid') : 'solid',
        tick + actor.phase * 12
      );
      rctx.restore();
    } else {
      drawPetCompanion(
        rctx,
        actor.x,
        actor.y,
        actor.id,
        actor.id === state.cosmetics.pet ? state.cosmetics.petVariant : 'classic',
        actor.id === state.cosmetics.pet ? (state.cosmetics.petPattern || 'solid') : 'solid',
        tick + actor.phase * 12
      );
    }

    const ps = getPetState(actor.id);
    if (ps.happiness >= 70 && (ps.heartsRemainingRealms || 0) > 0) {
      drawCompanionRealmHearts(rctx, actor.x, actor.y - 16, tick + actor.phase * 10);
    }

    rctx.font = 'bold 11px "Fredoka", sans-serif';
    rctx.textAlign = 'center';
    rctx.fillStyle = isSel ? '#fdf2f8' : '#0f172a';
    const statusTag = actor.goal === 'food' && actor.eatTimer > 0 ? ' 🍖'
                    : actor.goal === 'water' && actor.eatTimer > 0 ? ' 💧' : '';
    rctx.fillText(actor.name + statusTag, actor.x, actor.y + 24);
  });

  for (let i = roomFloatingHearts.length - 1; i >= 0; i--) {
    const h = roomFloatingHearts[i];
    h.x += h.vx;
    h.y += h.vy;
    h.life -= 0.022;
    if (h.life <= 0) {
      roomFloatingHearts.splice(i, 1);
      continue;
    }
    rctx.save();
    rctx.globalAlpha = h.life;
    rctx.font = '16px sans-serif';
    rctx.fillText('❤️', h.x, h.y);
    rctx.restore();
  }

}


/* ==================== 12. COLORED SHOP & SEASONAL CHEST RENDERER ==================== */
function drawStyledTreasureChest(targetCtx, palette = null, openProgress = 0, shake = 0, scale = 0.62) {
  if (!targetCtx) return;
  const pal = palette || { body: '#78350f', lid: '#92400e', trim: '#f59e0b', glow: 'rgba(168, 85, 247, 0.24)' };
  const cw = targetCtx.canvas.width, ch = targetCtx.canvas.height;
  targetCtx.clearRect(0, 0, cw, ch);
  const cx = cw * 0.5, cy = ch * 0.64;

  const bgGlow = targetCtx.createRadialGradient(cx, cy, 4, cx, cy, Math.min(cw, ch) * 0.52);
  bgGlow.addColorStop(0, pal.glow || 'rgba(168, 85, 247, 0.25)');
  bgGlow.addColorStop(1, 'rgba(15, 23, 42, 0)');
  targetCtx.fillStyle = bgGlow;
  targetCtx.fillRect(0, 0, cw, ch);

  const sx = Math.sin((typeof tick !== 'undefined' ? tick : 0) * 0.85) * shake;
  targetCtx.save();
  targetCtx.translate(cx + sx, cy);
  targetCtx.scale(scale, scale);

  // Shadow
  targetCtx.fillStyle = 'rgba(0, 0, 0, 0.5)';
  targetCtx.beginPath(); targetCtx.ellipse(0, 44, 68, 12, 0, 0, Math.PI * 2); targetCtx.fill();

  // Base
  targetCtx.fillStyle = pal.body; targetCtx.strokeStyle = '#090d16'; targetCtx.lineWidth = 3;
  targetCtx.beginPath(); targetCtx.roundRect(-56, -12, 112, 54, [4, 4, 10, 10]); targetCtx.fill(); targetCtx.stroke();

  // Vertical straps
  targetCtx.fillStyle = pal.trim;
  targetCtx.fillRect(-52, -12, 12, 53);
  targetCtx.fillRect(40, -12, 12, 53);

  // Lid
  const lidLift = openProgress * 26;
  const lidScaleY = 1 - openProgress * 0.42;
  targetCtx.save();
  targetCtx.translate(0, -12 - lidLift);
  targetCtx.scale(1, lidScaleY);
  targetCtx.fillStyle = pal.lid; targetCtx.strokeStyle = '#090d16'; targetCtx.lineWidth = 3;
  targetCtx.beginPath();
  targetCtx.moveTo(-58, 0); targetCtx.lineTo(-58, -22);
  targetCtx.quadraticCurveTo(0, -46, 58, -22); targetCtx.lineTo(58, 0);
  targetCtx.closePath(); targetCtx.fill(); targetCtx.stroke();
  targetCtx.fillStyle = pal.trim;
  targetCtx.fillRect(-52, -26, 12, 26);
  targetCtx.fillRect(40, -26, 12, 26);
  targetCtx.fillRect(-58, -5, 116, 6);
  targetCtx.restore();

  // Lock clasp
  const lockY = -12 - lidLift * 0.55;
  targetCtx.fillStyle = '#fbbf24'; targetCtx.strokeStyle = '#78350f'; targetCtx.lineWidth = 2.2;
  targetCtx.beginPath(); targetCtx.roundRect(-13, lockY - 10, 26, 24, 5); targetCtx.fill(); targetCtx.stroke();

  // Christmas Holly Sprig & Berries for Seasonal Chest!
  if (pal.holly) {
    targetCtx.save();
    targetCtx.translate(0, -24 - lidLift * 0.8);
    targetCtx.fillStyle = '#16a34a'; targetCtx.strokeStyle = '#052e16'; targetCtx.lineWidth = 2;
    targetCtx.beginPath(); targetCtx.ellipse(-14, -2, 13, 6.5, -0.35, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.beginPath(); targetCtx.ellipse(14, -2, 13, 6.5, 0.35, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = '#ef4444';
    targetCtx.beginPath();
    targetCtx.arc(-4.5, 2, 4.8, 0, Math.PI * 2);
    targetCtx.arc(4.5, 2, 4.8, 0, Math.PI * 2);
    targetCtx.arc(0, -4, 4.8, 0, Math.PI * 2);
    targetCtx.fill(); targetCtx.stroke();
    targetCtx.restore();
  }

  targetCtx.restore();
}


/* ==================== 13. FULL-PAGE BOSS ARRIVAL & LASTING PARTICLE EFFECTS ==================== */
const bossArrivalState = {
  active: false,
  realm: 1,
  bossType: '',
  startTime: 0,
  durationMs: 3000,
  particles: [],
  meteors: [],
  shootingStars: [],
  fogBanks: [],
  gusts: [],
  lastFrameMs: 0,
  lastingSwitched: false,
  rafId: null
};

function spawnSingleBossParticle(realmUnit, bType, vw, vh, isInitialWave) {
  const leafCols = ['#22c55e', '#4ade80', '#16a34a', '#84cc16', '#15803d'];
  const faeCols = ['#f472b6', '#e879f9', '#c084fc', '#38bdf8', '#fda4af'];
  const fireCols = ['#ef4444', '#f97316', '#f59e0b', '#fde047', '#dc2626'];
  const emberCols = ['#fb923c', '#f97316', '#fde047', '#ef4444'];
  const sporeCols = ['#4ade80', '#a3e635', '#86efac', '#bef264'];

  if (realmUnit === 1 || bType === 'treant') {
    return {
      x: isInitialWave ? (Math.random() * (vw + 220) - 180) : (Math.random() < 0.5 ? -20 : Math.random() * vw),
      y: isInitialWave ? (Math.random() * -vh) : -16,
      vx: 2.2 + Math.random() * 3.4,
      vy: 2.6 + Math.random() * 3.6,
      size: 4.5 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.14,
      sway: Math.random() * 6,
      col: leafCols[Math.floor(Math.random() * leafCols.length)]
    };
  }
  if (realmUnit === 2 || bType === 'witch') {
    return {
      x: Math.random() * vw,
      y: 40 + Math.random() * (vh - 80),
      baseX: Math.random() * vw,
      baseY: 40 + Math.random() * (vh - 80),
      vx: 0.35 + Math.random() * 0.55,
      size: 1.5 + Math.random() * 1.3,
      phase: Math.random() * Math.PI * 2,
      col: Math.random() < 0.5 ? '#bef264' : '#fde047'
    };
  }
  if (realmUnit === 3 || bType === 'war_mammoth' || bType === 'wyvern') {
    return {
      x: isInitialWave ? (Math.random() * (vw + 320) - 60) : (Math.random() < 0.45 ? vw + 24 : Math.random() * vw),
      y: isInitialWave ? (Math.random() * -vh) : -24,
      vx: -(5.2 + Math.random() * 3.4),
      vy: 15.5 + Math.random() * 7.5,
      len: 22 + Math.random() * 12,
      alpha: 0.72 + Math.random() * 0.28
    };
  }
  if (realmUnit === 4 || bType === 'yeti') {
    return {
      x: isInitialWave ? (Math.random() * (vw + 320) - 260) : (Math.random() < 0.5 ? -20 : Math.random() * vw),
      y: isInitialWave ? (Math.random() * vh - vh * 0.25) : -16,
      vx: 7.5 + Math.random() * 7.0,
      vy: 4.5 + Math.random() * 4.2,
      size: 2.2 + Math.random() * 3.4,
      alpha: 0.65 + Math.random() * 0.35
    };
  }
  if (realmUnit === 5 || bType === 'warden') {
    return {
      x: isInitialWave ? (Math.random() * vw) : -24,
      y: 25 + Math.random() * (vh - 60),
      vx: 5.5 + Math.random() * 4.5,
      vy: 0.6 + Math.random() * 1.4,
      size: 4.0 + Math.random() * 3.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.16,
      sway: Math.random() * 6,
      col: Math.random() < 0.5 ? '#fde047' : '#86efac'
    };
  }
  if (realmUnit === 6 || bType === 'pirate_captain') {
    return {
      x: isInitialWave ? (Math.random() * (vw + 260) - 220) : (Math.random() < 0.45 ? -20 : Math.random() * vw),
      y: isInitialWave ? (Math.random() * vh - vh * 0.3) : -24,
      vx: 7.0 + Math.random() * 4.0,
      vy: 18.0 + Math.random() * 9.0,
      len: 14 + Math.random() * 12
    };
  }
  if (realmUnit === 7 || bType === 'magma_golem') {
    return {
      x: isInitialWave ? (Math.random() * (vw + 160) - 120) : (Math.random() < 0.4 ? -15 : Math.random() * vw),
      y: isInitialWave ? (vh + Math.random() * (vh * 0.45)) : (vh + 14),
      vx: 3.2 + Math.random() * 3.8,
      vy: -4.5 - Math.random() * 4.5,
      size: 1.5 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
      col: emberCols[Math.floor(Math.random() * emberCols.length)]
    };
  }
  if (realmUnit === 8 || bType === 'lich') {
    // Bats flying right-to-left across the screen!
    return {
      x: isInitialWave ? (vw + 30 + Math.random() * 280) : (vw + 25 + Math.random() * 90),
      y: 45 + Math.random() * (vh - 100),
      vx: -(6.5 + Math.random() * 5.5),
      vy: (Math.random() - 0.5) * 2.4,
      size: 7.0 + Math.random() * 4.5,
      phase: Math.random() * Math.PI * 2
    };
  }
  if (realmUnit === 9 || bType === 'fae_treant') {
    return {
      x: isInitialWave ? (Math.random() * (vw + 220) - 180) : (Math.random() < 0.5 ? -20 : Math.random() * vw),
      y: isInitialWave ? (Math.random() * -vh) : -16,
      vx: 2.0 + Math.random() * 3.2,
      vy: 2.4 + Math.random() * 3.4,
      size: 3.8 + Math.random() * 3.8,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.16,
      sway: Math.random() * 6,
      col: faeCols[Math.floor(Math.random() * faeCols.length)]
    };
  }
  if (realmUnit === 10 || bType === 'necromancer' || realmUnit === 12 || bType === 'balerion_kitty') {
    // Stormy diagonal crimson blood droplets falling down-and-right
    return {
      x: isInitialWave ? (Math.random() * (vw + 240) - 200) : (Math.random() < 0.45 ? -20 : Math.random() * vw),
      y: isInitialWave ? (Math.random() * -vh) : -20,
      vx: 5.5 + Math.random() * 3.8,
      vy: 13.5 + Math.random() * 8.5,
      size: 2.6 + Math.random() * 2.2,
      col: Math.random() < 0.35 ? '#dc2626' : Math.random() < 0.65 ? '#991b1b' : '#ef4444'
    };
  }
  if (realmUnit === 11 || bType === 'giant_spider') {
    return {
      x: Math.random() * vw,
      y: Math.random() * vh,
      vx: 0.6 + Math.random() * 1.4,
      vy: -0.5 - Math.random() * 1.3,
      size: 1.1 + Math.random() * 1.2,
      phase: Math.random() * Math.PI * 2,
      col: sporeCols[Math.floor(Math.random() * sporeCols.length)]
    };
  }
  return null;
}

function getBossParticleCounts(realmUnit, bType) {
  if (realmUnit === 11 || bType === 'giant_spider')   return { initial: 280, lasting: 115 };
  if (realmUnit === 4  || bType === 'yeti')           return { initial: 185, lasting: 48 };
  if (realmUnit === 6  || bType === 'pirate_captain') return { initial: 185, lasting: 46 };
  if (realmUnit === 12 || bType === 'balerion_kitty') return { initial: 175, lasting: 44 };
  if (realmUnit === 10 || bType === 'necromancer')    return { initial: 165, lasting: 42 };
  if (realmUnit === 3  || bType === 'war_mammoth' || bType === 'wyvern') return { initial: 165, lasting: 24 };
  if (realmUnit === 7  || bType === 'magma_golem')    return { initial: 135, lasting: 34 };
  if (realmUnit === 9  || bType === 'fae_treant')     return { initial: 105, lasting: 26 };
  if (realmUnit === 1  || bType === 'treant')         return { initial: 95,  lasting: 24 };
  if (realmUnit === 2  || bType === 'witch')          return { initial: 65,  lasting: 22 };
  if (realmUnit === 8  || bType === 'lich')           return { initial: 42,  lasting: 22 };
  if (realmUnit === 5  || bType === 'warden')         return { initial: 16,  lasting: 8 };
  return { initial: 0, lasting: 0 };
}

function triggerBossArrivalEffect(realmUnit, enemyObj) {
  const cv = document.getElementById('boss-arrival-canvas');
  if (!cv) return;
  const bType = (enemyObj && enemyObj.visualType) || (REALMS[realmUnit - 1] && REALMS[realmUnit - 1].bossType) || '';
  bossArrivalState.active = true;
  bossArrivalState.realm = realmUnit;
  bossArrivalState.bossType = bType;
  bossArrivalState.startTime = performance.now();
  bossArrivalState.lastFrameMs = 0;
  bossArrivalState.durationMs = 3000;
  bossArrivalState.particles = [];
  bossArrivalState.meteors = [];
  bossArrivalState.shootingStars = [];
  bossArrivalState.fogBanks = [];
  bossArrivalState.gusts = [];
  bossArrivalState.lastingSwitched = false;

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  cv.width = vw;
  cv.height = vh;
  cv.classList.remove('hidden');

  const counts = getBossParticleCounts(realmUnit, bType);
  for (let i = 0; i < counts.initial; i++) {
    const pt = spawnSingleBossParticle(realmUnit, bType, vw, vh, true);
    if (pt) bossArrivalState.particles.push(pt);
  }

  // Realm 7 (Magma Boss): Diagonal meteor shower across the page
  if (realmUnit === 7 || bType === 'magma_golem') {
    for (let m = 0; m < 10; m++) {
      bossArrivalState.meteors.push({
        x: Math.random() * (vw + 300) - 250,
        y: -40 - Math.random() * vh * 0.8,
        vx: 10.5 + Math.random() * 5.5,
        vy: 9.0 + Math.random() * 4.5,
        size: 3.5 + Math.random() * 3.0,
        tail: 55 + Math.random() * 45
      });
    }
  }

  // Realm 10 (Necromancer): Full-screen shooting stars + heavy rolling fog banks
  if (realmUnit === 10 || bType === 'necromancer') {
    for (let s = 0; s < 14; s++) {
      bossArrivalState.shootingStars.push({
        x: Math.random() * (vw + 280) - 220,
        y: -30 - Math.random() * vh * 0.85,
        vx: 12.0 + Math.random() * 6.5,
        vy: 8.5 + Math.random() * 4.5,
        tail: 65 + Math.random() * 55,
        size: 2.0 + Math.random() * 1.6
      });
    }
    for (let f = 0; f < 16; f++) {
      bossArrivalState.fogBanks.push({
        x: Math.random() * (vw + 400) - 200,
        y: vh * (0.28 + Math.random() * 0.72),
        vx: 3.5 + Math.random() * 4.5,
        rx: 180 + Math.random() * 160,
        ry: 55 + Math.random() * 45,
        alpha: 0.24 + Math.random() * 0.16
      });
    }
  }

  // Realm 1 & Realm 5: Seed whole-screen wind gust ribbons
  if (realmUnit === 1 || bType === 'treant' || realmUnit === 5 || bType === 'warden') {
    for (let gIdx = 0; gIdx < 7; gIdx++) {
      bossArrivalState.gusts.push({
        x: Math.random() * vw,
        y: 60 + ((gIdx * 130) % Math.max(120, vh - 100)),
        vx: 9.0 + Math.random() * 5.0,
        len: 110 + Math.random() * 90,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  if (bossArrivalState.rafId) cancelAnimationFrame(bossArrivalState.rafId);
  bossArrivalState.rafId = requestAnimationFrame(renderBossArrivalLoop);
}

function drawFullScreenLightningBolt(g, startX, startY, endY, alpha) {
  g.save();
  g.globalAlpha = alpha;
  g.strokeStyle = '#fef08a';
  g.shadowColor = '#facc15';
  g.shadowBlur = 18;
  g.lineWidth = 3.2;
  g.beginPath();
  let cx = startX;
  let cy = startY;
  g.moveTo(cx, cy);
  const steps = 8;
  const stepY = (endY - startY) / steps;
  for (let i = 1; i <= steps; i++) {
    cx += (Math.random() - 0.45) * 44;
    cy += stepY;
    g.lineTo(cx, cy);
  }
  g.stroke();
  g.restore();
}

function renderBossArrivalLoop(now) {
  const cv = document.getElementById('boss-arrival-canvas');
  if (!cv || !bossArrivalState.active) return;

  bossArrivalState.rafId = requestAnimationFrame(renderBossArrivalLoop);
  if (bossArrivalState.lastFrameMs && (now - bossArrivalState.lastFrameMs) < (TARGET_FRAME_MS - 1.5)) {
    return;
  }
  bossArrivalState.lastFrameMs = now;

  const elapsed = now - bossArrivalState.startTime;
  const dur = bossArrivalState.durationMs;
  const inInitialLaunch = elapsed < dur;

  const u = bossArrivalState.realm;
  const bType = bossArrivalState.bossType;
  const bossStillAlive = Boolean(
    state &&
    state.activeRealm === u &&
    state.enemyHp > 0 &&
    getEnemyForWave(state.activeRealm, state.encounterIdx).isBoss
  );
  const keepLasting = Boolean(state && state.lastingBossEffects && bossStillAlive);

  if (!inInitialLaunch && !keepLasting) {
    bossArrivalState.active = false;
    cancelAnimationFrame(bossArrivalState.rafId);
    bossArrivalState.rafId = null;
    cv.classList.add('hidden');
    return;
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (cv.width !== vw || cv.height !== vh) {
    cv.width = vw;
    cv.height = vh;
  }
  const g = cv.getContext('2d');
  g.clearRect(0, 0, vw, vh);

  if (!inInitialLaunch && keepLasting && !bossArrivalState.lastingSwitched) {
    bossArrivalState.lastingSwitched = true;
    const counts = getBossParticleCounts(u, bType);
    if (bossArrivalState.particles.length > counts.lasting) {
      bossArrivalState.particles.length = counts.lasting;
    }
    if (bossArrivalState.meteors.length > 3) {
      bossArrivalState.meteors.length = 3;
    }
    if (bossArrivalState.shootingStars.length > 4) {
      bossArrivalState.shootingStars.length = 4;
    }
    if (bossArrivalState.gusts.length > 3) {
      bossArrivalState.gusts.length = 3;
    }
  }

  const p = Math.min(1, elapsed / dur);
  const launchEnvelope = inInitialLaunch
    ? (p < 0.12 ? (p / 0.12) : p > 0.78 ? Math.max(0, (1 - p) / 0.22) : 1)
    : 0;
  const particleEnvelope = inInitialLaunch
    ? (p < 0.12 ? (p / 0.12) : (!keepLasting && p > 0.78 ? Math.max(0, (1 - p) / 0.22) : 1))
    : 0.85;

  const drawWindGusts = (strokeColor) => {
    g.save();
    g.strokeStyle = strokeColor;
    g.lineWidth = 2.0;
    g.lineCap = 'round';
    bossArrivalState.gusts.forEach(gs => {
      gs.x += gs.vx;
      if (gs.x - gs.len > vw + 40) {
        gs.x = -40;
        gs.y = 50 + Math.random() * (vh - 90);
      }
      const wy = gs.y + Math.sin(now * 0.005 + gs.phase) * 10;
      g.beginPath();
      g.moveTo(gs.x - gs.len, wy);
      g.quadraticCurveTo(gs.x - gs.len * 0.5, wy - 12, gs.x, wy);
      g.stroke();
    });
    g.restore();
  };

  if (u === 1 || bType === 'treant' || u === 9 || bType === 'fae_treant') {
    if (u === 1) drawWindGusts(`rgba(187, 247, 208, ${(0.28 * particleEnvelope).toFixed(3)})`);
    bossArrivalState.particles.forEach(pt => {
      pt.x += pt.vx + Math.sin(now * 0.005 + pt.sway) * 1.1;
      pt.y += pt.vy;
      pt.rot += pt.vrot;
      if (pt.y > vh + 20) { pt.y = -18; pt.x = Math.random() * vw; }
      if (pt.x > vw + 30) pt.x = -25;
      g.save();
      g.globalAlpha = 0.85 * particleEnvelope;
      g.translate(pt.x, pt.y);
      g.rotate(pt.rot);
      g.fillStyle = pt.col;
      g.beginPath();
      g.ellipse(0, 0, pt.size, pt.size * 0.5, 0, 0, Math.PI * 2);
      g.fill();
      if (u === 9) {
        g.fillStyle = 'rgba(255,255,255,0.65)';
        g.beginPath(); g.arc(0, 0, pt.size * 0.24, 0, Math.PI * 2); g.fill();
      }
      g.restore();
    });
  } else if (u === 2 || bType === 'witch') {
    if (inInitialLaunch) {
      const darkAlpha = 0.80 * Math.max(0, 1 - Math.pow(p, 1.15));
      g.fillStyle = `rgba(6, 12, 8, ${darkAlpha.toFixed(3)})`;
      g.fillRect(0, 0, vw, vh);
    }

    bossArrivalState.particles.forEach(pt => {
      pt.baseX += pt.vx;
      if (pt.baseX > vw + 40) pt.baseX = -40;
      pt.x = pt.baseX + Math.sin(now * 0.0018 + pt.phase) * 28;
      pt.y = pt.baseY + Math.cos(now * 0.0026 + pt.phase) * 10;
      const pulse = 0.45 + 0.55 * Math.sin(now * 0.007 + pt.phase);
      const glowRad = pt.size * 4.5;
      const rad = g.createRadialGradient(pt.x, pt.y, 0.5, pt.x, pt.y, glowRad);
      rad.addColorStop(0, `rgba(254, 240, 138, ${(0.95 * pulse * particleEnvelope).toFixed(3)})`);
      rad.addColorStop(0.5, `rgba(163, 230, 53, ${(0.38 * pulse * particleEnvelope).toFixed(3)})`);
      rad.addColorStop(1, 'rgba(163, 230, 53, 0)');
      g.fillStyle = rad;
      g.beginPath(); g.arc(pt.x, pt.y, glowRad, 0, Math.PI * 2); g.fill();
      g.fillStyle = `rgba(254, 249, 195, ${(0.95 * pulse * particleEnvelope).toFixed(3)})`;
      g.beginPath(); g.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2); g.fill();
    });
  } else if (u === 3 || bType === 'war_mammoth' || bType === 'wyvern') {
    bossArrivalState.particles.forEach(pt => {
      pt.x += pt.vx;
      pt.y += pt.vy;
      if (pt.y > vh + 30) { pt.y = -30; pt.x = Math.random() * (vw + 260) - 40; }
      if (pt.x < -40) pt.x = vw + 30;

      const ang = Math.atan2(pt.vy, pt.vx);
      g.save();
      g.globalAlpha = pt.alpha * particleEnvelope;
      g.translate(pt.x, pt.y);
      g.rotate(ang);

      // Wooden arrow shaft
      g.strokeStyle = '#cbd5e1';
      g.lineWidth = 2.0;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-pt.len * 0.65, 0);
      g.lineTo(pt.len * 0.35, 0);
      g.stroke();

      // Steel arrowhead tip
      g.fillStyle = '#f8fafc';
      g.beginPath();
      g.moveTo(pt.len * 0.35 + 6, 0);
      g.lineTo(pt.len * 0.35 - 1, -3);
      g.lineTo(pt.len * 0.35 - 1, 3);
      g.closePath();
      g.fill();

      // Fletching feathers at tail
      g.fillStyle = '#38bdf8';
      g.fillRect(-pt.len * 0.65 - 2, -2.5, 5, 1.8);
      g.fillRect(-pt.len * 0.65 - 2, 0.7, 5, 1.8);

      g.restore();
    });
  } else if (u === 4 || bType === 'yeti') {
    if (inInitialLaunch) {
      g.fillStyle = `rgba(224, 242, 254, ${(0.20 * launchEnvelope).toFixed(3)})`;
      g.fillRect(0, 0, vw, vh);
    }
    bossArrivalState.particles.forEach(pt => {
      pt.x += pt.vx;
      pt.y += pt.vy;
      if (pt.x > vw + 30) pt.x = -30;
      if (pt.y > vh + 20) { pt.y = -20; pt.x = Math.random() * (vw + 220) - 180; }
      g.save();
      g.globalAlpha = pt.alpha * particleEnvelope;
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });
  } else if (u === 5 || bType === 'warden') {
    if (inInitialLaunch) {
      g.save();
      g.globalAlpha = launchEnvelope;
      const sunGlow = g.createRadialGradient(vw, 0, 15, vw, 0, Math.max(vw, vh) * 0.85);
      sunGlow.addColorStop(0, 'rgba(254, 240, 138, 0.72)');
      sunGlow.addColorStop(0.4, 'rgba(250, 204, 21, 0.26)');
      sunGlow.addColorStop(1, 'rgba(250, 204, 21, 0)');
      g.fillStyle = sunGlow;
      g.fillRect(0, 0, vw, vh);

      const rayAngles = [0.36, 0.45, 0.54, 0.63, 0.72, 0.82, 0.92];
      rayAngles.forEach((ang, idx) => {
        const sway = Math.sin(now * 0.003 + idx) * 0.025;
        const a1 = ang + sway - 0.04;
        const a2 = ang + sway + 0.04;
        const reach = Math.hypot(vw, vh) * 1.15;
        const rayGrad = g.createLinearGradient(vw, 0, vw - Math.cos(ang) * reach, Math.sin(ang) * reach);
        rayGrad.addColorStop(0, 'rgba(254, 249, 195, 0.58)');
        rayGrad.addColorStop(0.65, 'rgba(250, 204, 21, 0.20)');
        rayGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
        g.fillStyle = rayGrad;
        g.beginPath();
        g.moveTo(vw, 0);
        g.lineTo(vw - Math.cos(a1) * reach, Math.sin(a1) * reach);
        g.lineTo(vw - Math.cos(a2) * reach, Math.sin(a2) * reach);
        g.closePath();
        g.fill();
      });
      g.restore();
    }

    drawWindGusts(`rgba(254, 249, 195, ${(0.34 * particleEnvelope).toFixed(3)})`);
    bossArrivalState.particles.forEach(pt => {
      pt.x += pt.vx;
      pt.y += pt.vy + Math.sin(now * 0.005 + pt.sway) * 1.2;
      pt.rot += pt.vrot;
      if (pt.x > vw + 30) { pt.x = -25; pt.y = 25 + Math.random() * (vh - 60); }
      g.save();
      g.globalAlpha = 0.85 * particleEnvelope;
      g.translate(pt.x, pt.y);
      g.rotate(pt.rot);
      g.fillStyle = pt.col;
      g.beginPath();
      g.ellipse(0, 0, pt.size, pt.size * 0.48, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });
  } else if (u === 6 || bType === 'pirate_captain') {
    g.save();
    g.strokeStyle = `rgba(186, 230, 253, ${(0.75 * particleEnvelope).toFixed(3)})`;
    g.lineWidth = 2.0;
    g.lineCap = 'round';
    bossArrivalState.particles.forEach(pt => {
      pt.x += pt.vx;
      pt.y += pt.vy;
      if (pt.y > vh + 30) { pt.y = -30; pt.x = Math.random() * (vw + 240) - 200; }
      if (pt.x > vw + 40) pt.x = -30;
      const mag = Math.hypot(pt.vx, pt.vy) || 1;
      const dx = (pt.vx / mag) * pt.len;
      const dy = (pt.vy / mag) * pt.len;
      g.beginPath();
      g.moveTo(pt.x, pt.y);
      g.lineTo(pt.x + dx, pt.y + dy);
      g.stroke();
    });
    g.restore();
  } else if (u === 7 || bType === 'magma_golem') {
    bossArrivalState.particles.forEach(pt => {
      pt.x += pt.vx + Math.sin(now * 0.008 + pt.phase) * 1.0;
      pt.y += pt.vy;
      if (pt.y < -20 || pt.x > vw + 30) {
        pt.y = vh + 15;
        pt.x = Math.random() * (vw + 140) - 100;
      }
      g.save();
      g.globalAlpha = 0.90 * particleEnvelope;
      const eg = g.createRadialGradient(pt.x, pt.y, 0.5, pt.x, pt.y, pt.size * 2.2);
      eg.addColorStop(0, '#fef08a');
      eg.addColorStop(0.5, pt.col);
      eg.addColorStop(1, 'rgba(239, 68, 68, 0)');
      g.fillStyle = eg;
      g.beginPath(); g.arc(pt.x, pt.y, pt.size * 2.2, 0, Math.PI * 2); g.fill();
      g.restore();
    });

    bossArrivalState.meteors.forEach(mt => {
      mt.x += mt.vx;
      mt.y += mt.vy;
      if (mt.y > vh + 80 || mt.x > vw + 120) {
        mt.x = Math.random() * (vw + 260) - 220;
        mt.y = -50 - Math.random() * 140;
      }
      const mag = Math.hypot(mt.vx, mt.vy) || 1;
      const tx = mt.x - (mt.vx / mag) * mt.tail;
      const ty = mt.y - (mt.vy / mag) * mt.tail;
      g.save();
      g.globalAlpha = 0.88 * particleEnvelope;
      const mGrad = g.createLinearGradient(mt.x, mt.y, tx, ty);
      mGrad.addColorStop(0, '#fef08a');
      mGrad.addColorStop(0.4, '#f97316');
      mGrad.addColorStop(1, 'rgba(220, 38, 38, 0)');
      g.strokeStyle = mGrad;
      g.lineWidth = mt.size * 1.7;
      g.lineCap = 'round';
      g.beginPath(); g.moveTo(mt.x, mt.y); g.lineTo(tx, ty); g.stroke();
      g.fillStyle = '#fef9c3';
      g.beginPath(); g.arc(mt.x, mt.y, mt.size, 0, Math.PI * 2); g.fill();
      g.restore();
    });
  } else if (u === 8 || bType === 'lich') {
    if (inInitialLaunch) {
      const darkCover = p < 0.35
        ? (p / 0.35) * 0.88
        : Math.max(0, 0.88 * (1 - (p - 0.35) / 0.65));
      g.fillStyle = `rgba(2, 4, 10, ${darkCover.toFixed(3)})`;
      g.fillRect(0, 0, vw, vh);

      if (p >= 0.25) {
        const lichWave = Math.min(1, (p - 0.25) / 0.35) * (1 - Math.max(0, (p - 0.72) / 0.28));
        const lx = vw * 0.45;
        const ly = vh * 0.38;
        const specGrad = g.createRadialGradient(lx, ly, 12, lx, ly, Math.max(vw, vh) * 0.75);
        specGrad.addColorStop(0, `rgba(163, 230, 53, ${(0.52 * lichWave).toFixed(3)})`);
        specGrad.addColorStop(0.45, `rgba(45, 212, 191, ${(0.24 * lichWave).toFixed(3)})`);
        specGrad.addColorStop(1, 'rgba(45, 212, 191, 0)');
        g.fillStyle = specGrad;
        g.fillRect(0, 0, vw, vh);
      }
    }

    // Bats flying right-to-left across the screen!
    bossArrivalState.particles.forEach((pt, idx) => {
      pt.x += pt.vx;
      pt.y += pt.vy + Math.sin(now * 0.015 + pt.phase) * 1.2;
      if (pt.x < -50 && keepLasting) {
        pt.x = vw + 35 + Math.random() * 120;
        pt.y = 45 + Math.random() * (vh - 100);
      }
      const flap = Math.sin(now * 0.03 + idx) * (pt.size * 0.65);
      g.save();
      g.globalAlpha = particleEnvelope;
      g.fillStyle = '#090d16';
      g.strokeStyle = '#a3e635';
      g.lineWidth = 1.1;
      g.beginPath();
      g.moveTo(pt.x, pt.y);
      g.lineTo(pt.x - pt.size * 1.3, pt.y - pt.size * 0.5 + flap);
      g.lineTo(pt.x - pt.size * 0.5, pt.y + pt.size * 0.35);
      g.lineTo(pt.x + pt.size * 0.5, pt.y + pt.size * 0.35);
      g.lineTo(pt.x + pt.size * 1.3, pt.y - pt.size * 0.5 + flap);
      g.closePath();
      g.fill(); g.stroke();
      g.fillStyle = '#ef4444';
      g.fillRect(pt.x - 2.5, pt.y - 1, 1.8, 1.8);
      g.fillRect(pt.x + 1.2, pt.y - 1, 1.8, 1.8);
      g.restore();
    });
  } else if (u === 10 || bType === 'necromancer') {
    // 1. Shining moonlight streaming down across the screen (initial 3s launch)
    if (inInitialLaunch) {
      g.save();
      g.globalAlpha = launchEnvelope;
      const moonOriginX = vw * 0.85;
      const moonOriginY = 0;
      const moonGlow = g.createRadialGradient(moonOriginX, moonOriginY, 15, moonOriginX, moonOriginY, Math.max(vw, vh) * 0.85);
      moonGlow.addColorStop(0, 'rgba(254, 249, 195, 0.58)');
      moonGlow.addColorStop(0.45, 'rgba(186, 230, 253, 0.22)');
      moonGlow.addColorStop(1, 'rgba(186, 230, 253, 0)');
      g.fillStyle = moonGlow;
      g.fillRect(0, 0, vw, vh);

      [0.42, 0.58, 0.75, 0.92].forEach((ang, idx) => {
        const sway = Math.sin(now * 0.003 + idx) * 0.025;
        const reach = Math.hypot(vw, vh) * 1.15;
        const mGrad = g.createLinearGradient(moonOriginX, 0, moonOriginX - Math.cos(ang) * reach, Math.sin(ang) * reach);
        mGrad.addColorStop(0, 'rgba(254, 249, 195, 0.42)');
        mGrad.addColorStop(0.65, 'rgba(224, 242, 254, 0.14)');
        mGrad.addColorStop(1, 'rgba(224, 242, 254, 0)');
        g.fillStyle = mGrad;
        g.beginPath();
        g.moveTo(moonOriginX, 0);
        g.lineTo(moonOriginX - Math.cos(ang + sway - 0.045) * reach, Math.sin(ang + sway - 0.045) * reach);
        g.lineTo(moonOriginX - Math.cos(ang + sway + 0.045) * reach, Math.sin(ang + sway + 0.045) * reach);
        g.closePath();
        g.fill();
      });
      g.restore();

      // 2. HEAVY fog rolling across the full screen (temporary during 3s launch)
      bossArrivalState.fogBanks.forEach(fb => {
        fb.x += fb.vx;
        if (fb.x - fb.rx > vw + 60) fb.x = -fb.rx - 40;
        g.save();
        g.globalAlpha = fb.alpha * launchEnvelope;
        const fg = g.createRadialGradient(fb.x, fb.y, 12, fb.x, fb.y, fb.rx);
        fg.addColorStop(0, 'rgba(226, 232, 240, 0.85)');
        fg.addColorStop(0.55, 'rgba(148, 163, 184, 0.48)');
        fg.addColorStop(1, 'rgba(148, 163, 184, 0)');
        g.fillStyle = fg;
        g.beginPath();
        g.ellipse(fb.x, fb.y, fb.rx, fb.ry, 0, 0, Math.PI * 2);
        g.fill();
        g.restore();
      });
    }

    // 3. Shooting stars falling all across the full screen
    bossArrivalState.shootingStars.forEach(ss => {
      ss.x += ss.vx;
      ss.y += ss.vy;
      if (ss.y > vh + 80 || ss.x > vw + 120) {
        ss.x = Math.random() * (vw + 260) - 220;
        ss.y = -40 - Math.random() * 140;
      }
      const mag = Math.hypot(ss.vx, ss.vy) || 1;
      const tx = ss.x - (ss.vx / mag) * ss.tail;
      const ty = ss.y - (ss.vy / mag) * ss.tail;
      g.save();
      g.globalAlpha = 0.90 * particleEnvelope;
      const sGrad = g.createLinearGradient(ss.x, ss.y, tx, ty);
      sGrad.addColorStop(0, '#ffffff');
      sGrad.addColorStop(0.45, '#bae6fd');
      sGrad.addColorStop(1, 'rgba(186, 230, 253, 0)');
      g.strokeStyle = sGrad;
      g.lineWidth = ss.size * 1.4;
      g.lineCap = 'round';
      g.beginPath(); g.moveTo(ss.x, ss.y); g.lineTo(tx, ty); g.stroke();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(ss.x, ss.y, ss.size, 0, Math.PI * 2); g.fill();
      g.restore();
    });

    // 4. Stormy diagonal crimson droplets falling down-and-right
    bossArrivalState.particles.forEach(pt => {
      pt.x += pt.vx;
      pt.y += pt.vy;
      if (pt.y > vh + 24) { pt.y = -24; pt.x = Math.random() * (vw + 220) - 180; }
      if (pt.x > vw + 30) pt.x = -25;
      const angle = Math.atan2(pt.vy, pt.vx) - Math.PI * 0.5;
      g.save();
      g.globalAlpha = 0.88 * particleEnvelope;
      g.translate(pt.x, pt.y);
      g.rotate(angle);
      g.fillStyle = pt.col;
      g.beginPath();
      g.moveTo(0, -pt.size * 1.7);
      g.quadraticCurveTo(pt.size * 0.85, 0, 0, pt.size);
      g.quadraticCurveTo(-pt.size * 0.85, 0, 0, -pt.size * 1.7);
      g.fill();
      g.restore();
    });
  } else if (u === 11 || bType === 'giant_spider') {
    bossArrivalState.particles.forEach(pt => {
      pt.x += pt.vx + Math.sin(now * 0.004 + pt.phase) * 0.9;
      pt.y += pt.vy;
      if (pt.y < -15) { pt.y = vh + 15; pt.x = Math.random() * vw; }
      if (pt.x > vw + 15) pt.x = -15;
      const pulse = 0.45 + 0.55 * Math.sin(now * 0.006 + pt.phase);
      g.save();
      g.globalAlpha = pulse * particleEnvelope;
      g.fillStyle = pt.col;
      g.beginPath();
      g.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });
  } else if (u === 12 || bType === 'balerion_kitty') {
    // 1. FULL-SCREEN BLACKOUT with HUGE feline cat eyes opening in the center of the screen, then fading out!
    if (inInitialLaunch) {
      const blackoutAlpha = p < 0.45
        ? 0.98
        : Math.max(0, 0.98 * (1 - (p - 0.45) / 0.55));
      g.fillStyle = `rgba(0, 0, 0, ${blackoutAlpha.toFixed(3)})`;
      g.fillRect(0, 0, vw, vh);

      // Lightning flashes during the blackout!
      const boltPhase = Math.floor(elapsed / 260);
      if ((elapsed % 260) < 65 && (boltPhase === 1 || boltPhase === 4 || boltPhase === 7)) {
        g.fillStyle = 'rgba(254, 240, 138, 0.22)';
        g.fillRect(0, 0, vw, vh);
        drawFullScreenLightningBolt(g, vw * (0.22 + (boltPhase % 3) * 0.28), 0, vh * 0.78, 0.92);
      }

      // Huge cat eyes opening in the center of the screen (0..0.32 opens wide, then holds & fades with blackout)
      const eyeOpenRatio = Math.min(1, p / 0.30);
      const eyeAlpha = p < 0.50 ? 1 : Math.max(0, 1 - (p - 0.50) / 0.50);
      if (eyeAlpha > 0.02) {
        const cx = vw * 0.5;
        const cy = vh * 0.45;
        const eyeSpanX = Math.min(220, vw * 0.18);
        const eyeW = Math.min(105, vw * 0.09);
        const eyeH = Math.max(3, Math.min(54, vh * 0.075) * Math.sin(eyeOpenRatio * (Math.PI / 2)));

        [-eyeSpanX, eyeSpanX].forEach((dx, sideIdx) => {
          const ex = cx + dx;
          const tilt = sideIdx === 0 ? 0.16 : -0.16;
          g.save();
          g.globalAlpha = eyeAlpha;
          g.translate(ex, cy);
          g.rotate(tilt);

          // Intense emerald-gold feline aura
          const aura = g.createRadialGradient(0, 0, 4, 0, 0, eyeW * 1.45);
          aura.addColorStop(0, 'rgba(74, 222, 128, 0.85)');
          aura.addColorStop(0.5, 'rgba(250, 204, 21, 0.35)');
          aura.addColorStop(1, 'rgba(74, 222, 128, 0)');
          g.fillStyle = aura;
          g.beginPath();
          g.ellipse(0, 0, eyeW * 1.45, eyeH * 1.65, 0, 0, Math.PI * 2);
          g.fill();

          // Almond-shaped glowing cat iris
          g.fillStyle = '#4ade80';
          g.strokeStyle = '#fef08a';
          g.lineWidth = 3;
          g.beginPath();
          g.moveTo(-eyeW, 0);
          g.quadraticCurveTo(0, -eyeH * 1.35, eyeW, 0);
          g.quadraticCurveTo(0, eyeH * 1.35, -eyeW, 0);
          g.closePath();
          g.fill();
          g.stroke();

          // Vertical slit pupil
          g.fillStyle = '#020617';
          g.beginPath();
          g.ellipse(0, 0, Math.max(4, eyeW * 0.13), eyeH * 0.92, 0, 0, Math.PI * 2);
          g.fill();

          // Eye glint
          g.fillStyle = '#ffffff';
          g.beginPath();
          g.arc(-eyeW * 0.24, -eyeH * 0.25, Math.max(2.5, eyeH * 0.14), 0, Math.PI * 2);
          g.fill();

          g.restore();
        });
      }
    }

    // 2. Diagonal rain of blood droplets across the screen!
    bossArrivalState.particles.forEach(pt => {
      pt.x += pt.vx;
      pt.y += pt.vy;
      if (pt.y > vh + 24) { pt.y = -24; pt.x = Math.random() * (vw + 220) - 180; }
      if (pt.x > vw + 30) pt.x = -25;
      const angle = Math.atan2(pt.vy, pt.vx) - Math.PI * 0.5;
      g.save();
      g.globalAlpha = 0.90 * particleEnvelope;
      g.translate(pt.x, pt.y);
      g.rotate(angle);
      g.fillStyle = pt.col;
      g.beginPath();
      g.moveTo(0, -pt.size * 1.8);
      g.quadraticCurveTo(pt.size * 0.9, 0, 0, pt.size * 1.05);
      g.quadraticCurveTo(-pt.size * 0.9, 0, 0, -pt.size * 1.8);
      g.fill();
      g.restore();
    });
  }
}
