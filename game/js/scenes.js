(function () {
'use strict';
var P = window.Paint;

function paintMarket(ctx, mut, rng) {var MP=Math.PI;var qq=ctx;function fs(v){qq.fillStyle=v;}function ss(v){qq.strokeStyle=v;}
var W = 600;
fs(P.sky(ctx, 0, 600, [[0, '#131a3d'], [0.45, '#2a2150'], [0.72, '#5b2a4a'], [1, '#8a3b4d']]));
qq.fillRect(0, 0, W, 600);
// crescent moon + stars
if (!(mut.moonHidden)) {
P.circle(ctx, 520, 72, 34, '#ffd98a');
fs('#131a3d'); qq.beginPath(); qq.arc(536, 64, 30, 0, MP * 2); qq.fill();
P.circle(ctx, 520, 72, 34, 'rgba(255,217,138,0)');
}
fs('#efe8ff');
var starPos = [[40,30],[90,66],[150,24],[210,52],[300,30],[360,60],[430,26],[470,90],[70,110],[250,88],[330,110],[555,130],[180,120],[500,150]];
starPos.forEach(function (sp, i) {
var r = 1.6 + (i % 3) * 0.7;
qq.globalAlpha = 0.55 + (i % 4) * 0.12;
qq.beginPath(); qq.arc(sp[0], sp[1], r, 0, MP * 2); qq.fill();
});
qq.globalAlpha = 1;
// far rooftops silhouette
fs('#1d1836');
qq.beginPath();
qq.moveTo(0, 300); qq.lineTo(70, 252); qq.lineTo(140, 300); qq.lineTo(210, 262);
qq.lineTo(290, 300); qq.lineTo(370, 256); qq.lineTo(450, 300); qq.lineTo(520, 268); qq.lineTo(600, 300);
qq.lineTo(600, 360); qq.lineTo(0, 360); qq.closePath(); qq.fill();
// string light catenaries (back row)
function stringLights(y0, sag, bulbs, colors) {
ss('rgba(10,8,20,0.8)'); qq.lineWidth = 2;
qq.beginPath(); qq.moveTo(0, y0);
qq.quadraticCurveTo(W / 2, y0 + sag * 2, W, y0); qq.stroke();
for (var i = 0; i < bulbs; i++) {
var t = (i + 0.5) / bulbs;
var bx = t * W;
var by = y0 + sag * 2 * 2 * t * (1 - t) * 1.0 + 4;
var col = colors[i % colors.length];
P.glow(ctx, bx, by + 7, 15, 'rgba(255,205,120,0.4)', 'rgba(255,180,90,0)');
P.circle(ctx, bx, by + 7, 4.2, col);
ss('rgba(10,8,20,0.8)'); qq.lineWidth = 1.4;
qq.beginPath(); qq.moveTo(bx, by - 3); qq.lineTo(bx, by + 3); qq.stroke();
}
}
stringLights(150, 26, 14, ['#ffd98a', '#ff9a8a', '#9ae6ff', '#c8ff9a']);
stringLights(196, 20, 12, ['#ffb347', '#ff7ab0', '#ffe28a', '#8affd1']);
// ---- stalls ----
function stall(x, w, bodyCol, canopyCol, canopyStripe, glyph, glyphCol, signShown) {
var baseY = 470, topY = 300;
fs(bodyCol); qq.fillRect(x, topY + 58, w, baseY - topY - 58);
fs('rgba(0,0,0,0.22)'); qq.fillRect(x, baseY - 26, w, 26);
// counter goods
fs('#5a3a22'); qq.fillRect(x + 8, topY + 96, w - 16, 10);
var goods = ['#ffd23e', '#ff6b5e', '#7be495', '#9ac8ff', '#ffb347', '#ff8ac2'];
for (var gi = 0; gi < 6; gi++) {
P.circle(ctx, x + 16 + gi * (w - 32) / 5, topY + 90, 6, goods[(gi + x) % goods.length]);
}
// crates at feet
fs('#7a5230'); qq.fillRect(x + 6, baseY - 20, 30, 20); qq.fillRect(x + w - 36, baseY - 16, 28, 16);
ss('rgba(0,0,0,0.35)'); qq.lineWidth = 1.4;
qq.strokeRect(x + 6, baseY - 20, 30, 20); qq.strokeRect(x + w - 36, baseY - 16, 28, 16);
// canopy with scalloped edge + stripes
var canTop = topY - 8;
fs(canopyCol);
qq.beginPath();
qq.moveTo(x - 12, canTop + 46); qq.lineTo(x - 4, canTop); qq.lineTo(x + w + 4, canTop); qq.lineTo(x + w + 12, canTop + 46);
qq.closePath(); qq.fill();
qq.save();
qq.beginPath();
qq.moveTo(x - 12, canTop + 46); qq.lineTo(x - 4, canTop); qq.lineTo(x + w + 4, canTop); qq.lineTo(x + w + 12, canTop + 46);
qq.closePath(); qq.clip();
fs(canopyStripe);
for (var sx = x - 8; sx < x + w + 12; sx += 34) qq.fillRect(sx, canTop - 2, 16, 52);
qq.restore();
fs(canopyCol);
for (var sc = 0; sc < Math.floor(w / 22); sc++) {
qq.beginPath(); qq.arc(x + 2 + sc * 22, canTop + 46, 11, 0, MP); qq.fill();
}
// hanging sign
if (signShown) {
fs('#2a1a12');
qq.fillRect(x + w / 2 - 34, topY + 62, 68, 34);
ss('#f2c14e'); qq.lineWidth = 2; qq.strokeRect(x + w / 2 - 34, topY + 62, 68, 34);
fs(glyphCol);
qq.font = 'bold 20px Georgia, serif'; qq.textAlign = 'center'; qq.textBaseline = 'middle';
qq.fillText(glyph, x + w / 2, topY + 80);
qq.textBaseline = 'alphabetic';
}
// posts
fs('#4a2c18'); qq.fillRect(x - 2, topY + 40, 7, baseY - topY - 40); qq.fillRect(x + w - 5, topY + 40, 7, baseY - topY - 40);
}
stall(14, 168, '#5e2f63', '#c93a4b', '#f6e3c5', mut.signGlyphA || '★', '#ffd98a', !mut.signAHidden);
stall(196, 196, '#175263', '#1f8a7a', '#ffe9a8', mut.signGlyphB || '☾', '#bdefff', true);
stall(406, 180, '#6e3a1a', '#e07b2a', '#fff3da', mut.signGlyphC || '✿', '#ffe28a', true);
// lantern strings between stalls
ss('rgba(10,8,20,0.75)'); qq.lineWidth = 2;
qq.beginPath(); qq.moveTo(182, 296); qq.quadraticCurveTo(190, 340, 196, 300); qq.stroke();
qq.beginPath(); qq.moveTo(392, 296); qq.quadraticCurveTo(400, 342, 406, 300); qq.stroke();
var lanternCols = ['#e8442e', '#f28c28', '#ffd23e', '#e84a8a', '#3ec6e0', '#7be495'];
var lanternSpots = [
[190, 352], [388, 352], [70, 438], [294, 442], [530, 438], [182, 428], [398, 428]
];
lanternSpots.forEach(function (sp, i) {
var removed = (i === 2 && mut.lanternA) || (i === 5 && mut.lanternB) || mut[`lanternHide${i}`];
if (removed) return;
var col = i === 0 ? (mut.lanternColorA || lanternCols[i]) : (i === 4 ? (mut.lanternColorB || lanternCols[i]) : lanternCols[i]);
var scale = (i === 6 && mut.lanternBig) ? 1.45 : 1.0;
P.lantern(ctx, sp[0], sp[1], scale, col, 'rgba(255,190,90,0.32)', true);
});
// extra small lantern on right stall pole
P.lantern(ctx, 578, 330, 0.72, '#ff5e8a', 'rgba(255,160,200,0.3)', true);
// foreground: fans, stools, baskets, scooter-ish cart, flags
// paper fans on wall
function fan(x, y, r, colA, colB) {
qq.save(); qq.translate(x, y);
for (var i = 0; i < 9; i++) {
var a0 = -MP + i * (MP / 9);
fs(i % 2 ? colA : colB);
qq.beginPath(); qq.moveTo(0, 0);
qq.arc(0, 0, r, a0, a0 + MP / 9); qq.closePath(); qq.fill();
}
qq.restore();
}
fan(60, 520, 34, '#e8442e', '#ffe9c9');
if (!mut.fanHidden) fan(540, 516, 30, '#1f8a7a', '#ffe9a8');
// stools
function stool(x, y, col) {
fs(col); P.fillRoundedRect(ctx, x - 16, y - 10, 32, 8, 3, col);
fs(P.shade(col, 0.7));
qq.fillRect(x - 13, y - 2, 5, 16); qq.fillRect(x + 8, y - 2, 5, 16);
}
stool(150, 530, '#3ec6e0'); stool(310, 540, '#e8442e'); stool(460, 528, '#ffd23e');
// baskets with fruit
function basket(x, y, fruitCol) {
fs('#8a5a2e');
qq.beginPath(); qq.moveTo(x - 20, y - 14); qq.lineTo(x + 20, y - 14); qq.lineTo(x + 14, y + 8); qq.lineTo(x - 14, y + 8); qq.closePath(); qq.fill();
ss('rgba(60,35,10,0.5)'); qq.lineWidth = 1.4;
qq.beginPath(); qq.moveTo(x - 18, y - 4); qq.lineTo(x + 18, y - 4); qq.stroke();
for (var i = -1; i <= 1; i++) P.circle(ctx, x + i * 11, y - 18, 7, fruitCol);
P.circle(ctx, x - 5, y - 26, 6.5, fruitCol); P.circle(ctx, x + 6, y - 26, 6.5, fruitCol);
}
basket(215, 548, mut.basketFruit || '#ff9a2e');
basket(385, 552, '#b7e26b');
// foreground bunting flags bottom
var flagCols = ['#e8442e', '#ffd23e', '#3ec6e0', '#7be495', '#ff8ac2', '#ffb347'];
ss('rgba(10,8,20,0.7)'); qq.lineWidth = 2;
qq.beginPath(); qq.moveTo(0, 552); qq.quadraticCurveTo(300, 596, 600, 552); qq.stroke();
for (var fi = 0; fi < 11; fi++) {
var ft = (fi + 0.5) / 11;
var fx = ft * 600, fy = 552 + 44 * 2 * ft * (1 - ft) * 0.92 + 2;
fs(flagCols[fi % flagCols.length]);
qq.beginPath(); qq.moveTo(fx - 9, fy); qq.lineTo(fx + 9, fy); qq.lineTo(fx, fy + 17); qq.closePath(); qq.fill();
}
// ground
fs('#241a30'); qq.fillRect(0, 566, W, 34);
fs('rgba(255,200,120,0.10)');
for (var gx = 8; gx < 600; gx += 44) qq.fillRect(gx, 574, 26, 3);
return 40;
}

function paintHarbor(ctx, mut, rng) {var MP=Math.PI;var qq=ctx;function fs(v){qq.fillStyle=v;}function ss(v){qq.strokeStyle=v;}
var W = 600;
fs(P.sky(ctx, 0, 600, [[0, '#31457e'], [0.35, '#7a5a8e'], [0.6, '#e07b4e'], [0.78, '#ffb37a'], [1, '#f7c873']]));
qq.fillRect(0, 0, W, 600);
// sun low
P.glow(ctx, 300, 330, 92, 'rgba(255,205,120,0.38)', 'rgba(255,160,80,0)');
P.circle(ctx, 300, 330, 42, '#ffdf9a');
P.circle(ctx, 300, 330, 34, '#fff3cf');
// clouds
fs('rgba(255,190,150,0.5)');
[[90, 90, 66], [180, 70, 50], [430, 80, 74], [510, 120, 54], [250, 120, 44]].forEach(function (c) {
qq.beginPath(); qq.ellipse(c[0], c[1], c[2], 16, 0, 0, MP * 2); qq.fill();
qq.beginPath(); qq.ellipse(c[0] + 22, c[1] + 9, c[2] * 0.7, 12, 0, 0, MP * 2); qq.fill();
});
// distant hills + headland
fs('#4a3a63');
qq.beginPath(); qq.moveTo(0, 350); qq.quadraticCurveTo(120, 300, 240, 348); qq.lineTo(240, 380); qq.lineTo(0, 380); qq.closePath(); qq.fill();
qq.beginPath(); qq.moveTo(600, 356); qq.quadraticCurveTo(500, 312, 420, 352); qq.lineTo(420, 384); qq.lineTo(600, 384); qq.closePath(); qq.fill();
// lighthouse on right headland
var lhX = 528, lhBase = 398;
fs('#6b4a73');
qq.beginPath(); qq.moveTo(lhX - 52, lhBase); qq.lineTo(lhX + 40, lhBase); qq.lineTo(lhX + 20, lhBase - 34); qq.lineTo(lhX - 30, lhBase - 34); qq.closePath(); qq.fill();
if (!mut.lighthouseHidden) {
fs('#f4f1e8');
qq.beginPath(); qq.moveTo(lhX - 17, lhBase - 26); qq.lineTo(lhX + 17, lhBase - 26); qq.lineTo(lhX + 12, lhBase - 118); qq.lineTo(lhX - 12, lhBase - 118); qq.closePath(); qq.fill();
fs('#d63b2e');
qq.beginPath(); qq.moveTo(lhX - 15.4, lhBase - 58); qq.lineTo(lhX + 15.4, lhBase - 58); qq.lineTo(lhX + 13.6, lhBase - 84); qq.lineTo(lhX - 13.6, lhBase - 84); qq.closePath(); qq.fill();
qq.beginPath(); qq.moveTo(lhX - 16.6, lhBase - 34); qq.lineTo(lhX + 16.6, lhBase - 34); qq.lineTo(lhX + 15.4, lhBase - 52); qq.lineTo(lhX - 15.4, lhBase - 52); qq.closePath(); qq.fill();
// lamp room
var lampLit = !mut.lampOff;
if (lampLit) P.glow(ctx, lhX, lhBase - 130, 46, 'rgba(255,225,150,0.5)', 'rgba(255,200,110,0)');
fs(lampLit ? '#ffe28a' : '#8a8f9e');
qq.fillRect(lhX - 11, lhBase - 142, 22, 20);
fs('#2e2a3a');
qq.beginPath(); qq.moveTo(lhX - 16, lhBase - 142); qq.lineTo(lhX + 16, lhBase - 142); qq.lineTo(lhX, lhBase - 160); qq.closePath(); qq.fill();
fs('#2e2a3a'); qq.fillRect(lhX - 5, lhBase - 46, 10, 16);
// beam
if (lampLit) {
qq.save(); qq.globalAlpha = 0.22; fs('#ffe9a8');
qq.beginPath(); qq.moveTo(lhX - 8, lhBase - 132); qq.lineTo(lhX - 300, lhBase - 176); qq.lineTo(lhX - 300, lhBase - 110); qq.closePath(); qq.fill();
qq.restore();
}
}
// water
fs(P.sky(ctx, 380, 600, [[0, '#e8945a'], [0.2, '#7a5a8e'], [0.55, '#2c3f7d'], [1, '#1c2a5e']]));
qq.fillRect(0, 380, W, 220);
// sun reflection column (flippable for subtle diff)
var reflFlip = !!mut.sunReflFlip;
qq.save();
if (reflFlip) qq.translate(600, 0), qq.scale(-1, 1);
fs('rgba(255,214,140,0.55)');
for (var ri = 0; ri < 9; ri++) {
var rw = 26 + ri * 7 + ((ri * 13) % 9);
qq.fillRect(300 - rw / 2 + ((ri % 3) - 1) * 8, 386 + ri * 17, rw, 5);
}
qq.restore();
// wave strokes
ss('rgba(255,230,200,0.28)'); qq.lineWidth = 2; qq.lineCap = 'round';
for (var wi = 0; wi < 26; wi++) {
var wx = (wi * 97) % 580 + 8, wy = 400 + (wi * 53) % 180;
qq.beginPath(); qq.moveTo(wx, wy); qq.quadraticCurveTo(wx + 12, wy - 4, wx + 24, wy); qq.stroke();
}
function sailboat(x, y, s, hullCol, sailCol, withFlag, flagCol, hullStripe) {
// reflection
qq.save(); qq.globalAlpha = 0.3;
fs(hullCol);
qq.beginPath(); qq.moveTo(x - 30 * s, y + 16 * s); qq.lineTo(x + 30 * s, y + 16 * s); qq.lineTo(x + 20 * s, y + 26 * s); qq.lineTo(x - 20 * s, y + 26 * s); qq.closePath(); qq.fill();
fs(sailCol);
qq.beginPath(); qq.moveTo(x, y + 14 * s); qq.lineTo(x + 4 * s, y - 26 * s); qq.lineTo(x + 22 * s, y + 12 * s); qq.closePath(); qq.fill();
qq.restore();
// mast + sails
ss('#3a2a1c'); qq.lineWidth = 3 * s;
qq.beginPath(); qq.moveTo(x, y + 12 * s); qq.lineTo(x, y - 62 * s); qq.stroke();
fs(sailCol);
qq.beginPath(); qq.moveTo(x + 3 * s, y - 58 * s); qq.lineTo(x + 3 * s, y + 6 * s); qq.lineTo(x + 34 * s, y + 6 * s); qq.closePath(); qq.fill();
fs(P.shade(sailCol, 0.82));
qq.beginPath(); qq.moveTo(x - 3 * s, y - 50 * s); qq.lineTo(x - 3 * s, y + 6 * s); qq.lineTo(x - 26 * s, y + 6 * s); qq.closePath(); qq.fill();
if (withFlag) {
fs(flagCol);
qq.beginPath(); qq.moveTo(x, y - 62 * s); qq.lineTo(x + 13 * s, y - 58 * s); qq.lineTo(x, y - 54 * s); qq.closePath(); qq.fill();
}
// hull
fs(hullCol);
qq.beginPath(); qq.moveTo(x - 34 * s, y + 8 * s); qq.lineTo(x + 34 * s, y + 8 * s); qq.lineTo(x + 24 * s, y + 22 * s); qq.lineTo(x - 24 * s, y + 22 * s); qq.closePath(); qq.fill();
fs(hullStripe || '#f4f1e8');
qq.fillRect(x - 31 * s, y + 9 * s, 62 * s, 4.5 * s);
P.circle(ctx, x, y + 3 * s, 3.4 * s, '#ffd98a');
}
sailboat(150, 430, 1.0, '#2e7d6b', '#fdf6e3', true, mut.flagColor || '#e8442e');
sailboat(360, 452, 0.78, '#b8452e', mut.sailColor || '#ffe9c9', false, '#e8442e');
if (!mut.boatCHidden) sailboat(452, 500, 0.55, '#31528f', '#fdf6e3', true, '#ffd23e');
// distant tiny boat
fs('#5a466e');
qq.beginPath(); qq.moveTo(70, 408); qq.lineTo(96, 408); qq.lineTo(90, 416); qq.lineTo(76, 416); qq.closePath(); qq.fill();
qq.beginPath(); qq.moveTo(83, 408); qq.lineTo(83, 392); qq.lineTo(92, 406); qq.closePath(); qq.fill();
// gulls
var gullSpots = [[120, 150], [190, 120], [300, 160], [410, 130], [470, 190], [350, 210]];
gullSpots.forEach(function (gp, i) {
if (i === 3 && mut.gullHidden) return;
if (i === 1 && mut.gullShift) { P.gull(ctx, gp[0] + 26, gp[1] + 14, 1.05, i % 2 === 0); return; }
P.gull(ctx, gp[0], gp[1], 1.0, i % 2 === 0);
});
// foreground pier left-bottom
fs('#4a3220');
qq.fillRect(0, 512, 210, 18);
for (var px = 6; px < 210; px += 26) { fs('#5d4028'); qq.fillRect(px, 512, 4, 18); fs('#4a3220'); }
fs('#38251a');
qq.fillRect(18, 530, 9, 44); qq.fillRect(96, 530, 9, 44); qq.fillRect(172, 530, 9, 44);
// barrels + crates + rope coils on pier
function barrel(x, y, col) {
fs(col);
qq.beginPath(); qq.moveTo(x - 13, y - 26); qq.lineTo(x + 13, y - 26); qq.lineTo(x + 11, y); qq.lineTo(x - 11, y); qq.closePath(); qq.fill();
ss('rgba(30,20,10,0.6)'); qq.lineWidth = 2;
qq.beginPath(); qq.moveTo(x - 12.4, y - 17); qq.lineTo(x + 12.4, y - 17); qq.stroke();
qq.beginPath(); qq.moveTo(x - 11.6, y - 7); qq.lineTo(x + 11.6, y - 7); qq.stroke();
}
barrel(42, 512, mut.barrelColor || '#8a5a2e');
barrel(76, 512, '#31528f');
fs('#a8763e'); qq.fillRect(150, 486, 34, 26);
ss('rgba(40,25,8,0.6)'); qq.lineWidth = 1.6; qq.strokeRect(150, 486, 34, 26);
qq.beginPath(); qq.moveTo(150, 486); qq.lineTo(184, 512); qq.moveTo(184, 486); qq.lineTo(150, 512); qq.stroke();
// rope coil
ss('#c9a86a'); qq.lineWidth = 3;
qq.beginPath(); qq.arc(120, 503, 10, 0, MP * 2); qq.stroke();
qq.beginPath(); qq.arc(120, 503, 5.5, 0, MP * 2); qq.stroke();
// buoys in water foreground
function buoy(x, y, colA, colB) {
P.circle(ctx, x, y, 11, colA);
fs(colB); qq.fillRect(x - 11, y - 3, 22, 6);
P.circle(ctx, x, y - 13, 4, '#f4f1e8');
ss('rgba(255,230,200,0.35)'); qq.lineWidth = 1.6;
qq.beginPath(); qq.ellipse(x, y + 9, 17, 4, 0, 0, MP * 2); qq.stroke();
}
buoy(288, 540, mut.buoyColor || '#e8442e', '#f7f3e8');
buoy(470, 556, '#ffb347', '#2c4a7d');
if (!mut.buoyExtraHidden) buoy(545, 522, '#3ec6e0', '#f7f3e8');
// foreground right rocks
fs('#3d2c4d');
qq.beginPath(); qq.moveTo(500, 600); qq.lineTo(516, 552); qq.lineTo(548, 538); qq.lineTo(578, 556); qq.lineTo(600, 548); qq.lineTo(600, 600); qq.closePath(); qq.fill();
fs('#57406f');
qq.beginPath(); qq.moveTo(516, 552); qq.lineTo(548, 538); qq.lineTo(556, 560); qq.lineTo(528, 566); qq.closePath(); qq.fill();
return 40;
}

function paintGreenhouse(ctx, mut, rng) {var MP=Math.PI;var qq=ctx;function fs(v){qq.fillStyle=v;}function ss(v){qq.strokeStyle=v;}
var W = 600;
fs(P.sky(ctx, 0, 600, [[0, '#bfe3d8'], [0.5, '#dff2e2'], [1, '#cde8c0']]));
qq.fillRect(0, 0, W, 600);
// sun glow through glass top-left
P.glow(ctx, 110, 80, 170, 'rgba(255,246,200,0.5)', 'rgba(255,246,200,0)');
// back wall foliage blobs
fs('rgba(90,160,95,0.35)');
[[80,180,70],[220,140,84],[380,160,76],[520,180,66],[300,210,70]].forEach(function (b) {
qq.beginPath(); qq.ellipse(b[0], b[1], b[2], b[2] * 0.62, 0, 0, MP * 2); qq.fill();
});
// glasshouse frame: arched roof + panes
ss('#3f6b57'); qq.lineWidth = 7;
qq.beginPath(); qq.moveTo(18, 300);
qq.quadraticCurveTo(18, 60, 300, 44);
qq.quadraticCurveTo(582, 60, 582, 300); qq.stroke();
qq.lineWidth = 5;
qq.beginPath(); qq.moveTo(18, 300); qq.lineTo(582, 300); qq.stroke();
qq.lineWidth = 4;
[118, 218, 318, 418, 518].forEach(function (x) {
qq.beginPath(); qq.moveTo(x, 300); qq.lineTo(x, 92 - Math.abs(x - 300) * 0.06); qq.stroke();
});
qq.beginPath(); qq.moveTo(18, 190); qq.lineTo(582, 190); qq.stroke();
// glass shine diagonal
qq.save(); qq.globalAlpha = 0.16; fs('#ffffff');
qq.beginPath(); qq.moveTo(60, 300); qq.lineTo(210, 60); qq.lineTo(280, 60); qq.lineTo(140, 300); qq.closePath(); qq.fill();
qq.restore();
// hanging plants from roof beams
function hangingPlant(x, y, potCol) {
ss('#3f6b57'); qq.lineWidth = 2;
qq.beginPath(); qq.moveTo(x, y - 34); qq.lineTo(x - 12, y); qq.moveTo(x, y - 34); qq.lineTo(x + 12, y); qq.stroke();
fs(potCol);
qq.beginPath(); qq.moveTo(x - 15, y); qq.lineTo(x + 15, y); qq.lineTo(x + 10, y + 18); qq.lineTo(x - 10, y + 18); qq.closePath(); qq.fill();
fs('#4d9954');
for (var i = -2; i <= 2; i++) {
qq.beginPath(); qq.ellipse(x + i * 9, y + 20 + Math.abs(i) * 3, 9, 13, i * 0.3, 0, MP * 2); qq.fill();
}
}
hangingPlant(140, 128, '#c25a3a');
if (!mut.hangingHidden) hangingPlant(330, 108, '#2e7d8f');
hangingPlant(478, 132, '#7a4a9e');
// back shelf with small pots
fs('#7a5230'); qq.fillRect(24, 352, 552, 10);
fs('#5d3d24'); qq.fillRect(24, 362, 552, 6);
var shelfPots = ['#c25a3a', '#2e7d8f', '#d9a441', '#7a4a9e', '#4d9954', '#c2437a', '#31528f', mut.shelfPotColor || '#c25a3a'];
shelfPots.forEach(function (col, i) {
var x = 52 + i * 68;
if (i === 5 && mut.shelfPotHidden) return;
var potCol = i === 0 && mut.shelfPotColor0 ? mut.shelfPotColor0 : col;
P.pottedPlant(ctx, x, 352, 0.72, potCol, i % 2 ? '#2f8f3e' : '#1f6b38', 3 + (i % 2), rng);
});
// tall back plants (monstera-ish leaves)
function tallPlant(x, y, s, col) {
ss(P.shade(col, 0.7)); qq.lineWidth = 3.4 * s; qq.lineCap = 'round';
for (var i = 0; i < 5; i++) {
var ang = -MP / 2 + (i - 2) * 0.42;
var len = (64 - Math.abs(i - 2) * 10) * s;
var ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len;
qq.beginPath(); qq.moveTo(x, y); qq.quadraticCurveTo(x + Math.cos(ang) * len * 0.5, y + Math.sin(ang) * len * 0.6, ex, ey); qq.stroke();
qq.save(); qq.translate(ex, ey); qq.rotate(ang + MP / 2);
fs(col);
qq.beginPath(); qq.ellipse(0, 0, 17 * s, 23 * s, 0, 0, MP * 2); qq.fill();
ss('rgba(20,60,30,0.45)'); qq.lineWidth = 1.6 * s;
qq.beginPath(); qq.moveTo(0, -20 * s); qq.lineTo(0, 20 * s); qq.stroke();
qq.restore();
}
}
tallPlant(96, 470, 1.05, '#2e8f4e');
tallPlant(500, 474, 1.0, '#3aa655');
// watering cans
function wateringCan(x, y, col) {
fs(col);
P.fillRoundedRect(ctx, x - 20, y - 26, 40, 30, 6, col);
fs(P.shade(col, 0.8)); qq.fillRect(x - 8, y - 33, 16, 8);
ss(col); qq.lineWidth = 6; qq.lineCap = 'round';
qq.beginPath(); qq.moveTo(x + 16, y - 18); qq.lineTo(x + 38, y - 30);
qq.lineTo(x + 46, y - 24); qq.stroke();
qq.beginPath(); qq.arc(x + 47, y - 24, 5, 0, MP * 2); fs(P.shade(col, 0.75)); qq.fill();
ss(col); qq.lineWidth = 4;
qq.beginPath(); qq.arc(x - 22, y - 12, 10, MP * 0.5, MP * 1.6); qq.stroke();
}
wateringCan(196, 492, mut.canColor || '#c2437a');
wateringCan(430, 496, mut.canColor2 || '#2e8f9e');
// centre bench with orchid + succulents
fs('#8a5a2e'); qq.fillRect(206, 452, 190, 12);
fs('#6e4522'); qq.fillRect(216, 464, 10, 52); qq.fillRect(376, 464, 10, 52);
ss('#5d3d24'); qq.lineWidth = 2;
qq.beginPath(); qq.moveTo(216, 490); qq.lineTo(386, 490); qq.stroke();
// orchid
ss('#4d7a3a'); qq.lineWidth = 3;
qq.beginPath(); qq.moveTo(300, 452); qq.quadraticCurveTo(296, 410, 314, 384); qq.stroke();
var blooms = [[314, 380], [300, 392], [322, 398], [292, 406], [328, 414], [306, 418]];
blooms.forEach(function (bm, bi) {
var col = bi === 2 ? (mut.orchidColor || '#ff8ac2') : '#ff8ac2';
for (var pi = 0; pi < 5; pi++) {
var a = pi * MP * 2 / 5 + bi;
P.ellipse(ctx, bm[0] + Math.cos(a) * 7, bm[1] + Math.sin(a) * 7, 6.5, 4.5, col);
}
P.circle(ctx, bm[0], bm[1], 3.4, '#ffd23e');
});
P.pottedPlant(ctx, 240, 452, 0.8, '#d9a441', '#57b06a', 4, rng);
P.pottedPlant(ctx, 360, 452, 0.8, '#31528f', '#3f9e4d', 4, rng);
// succulent tray on bench
fs('#a8763e'); qq.fillRect(262, 440, 76, 12);
for (var si = 0; si < 4; si++) {
var sx = 274 + si * 18;
fs('#6fb98a');
for (var sj = 0; sj < 5; sj++) {
var sa = sj * MP * 2 / 5;
qq.beginPath(); qq.ellipse(sx + Math.cos(sa) * 5, 438 + Math.sin(sa) * 3.4, 5, 3.2, sa, 0, MP * 2); qq.fill();
}
}
// floor pots row + seedlings foreground
P.pottedPlant(ctx, 78, 560, 1.15, '#b85c38', '#2e8f4e', 5, rng);
if (!mut.floorPotHidden) P.pottedPlant(ctx, 176, 566, 1.0, mut.floorPotColor || '#2e7d8f', '#3f9e4d', 4, rng);
P.pottedPlant(ctx, 520, 562, 1.12, '#7a4a9e', '#57b06a', 5, rng);
// seedling tray foreground centre
fs('#5d3d24'); qq.fillRect(258, 540, 92, 20);
fs('#3a2a18'); qq.fillRect(262, 536, 84, 7);
for (var ti = 0; ti < 5; ti++) {
var tx = 272 + ti * 16;
ss('#57b06a'); qq.lineWidth = 2;
qq.beginPath(); qq.moveTo(tx, 538); qq.lineTo(tx, 524); qq.stroke();
P.ellipse(ctx, tx - 5, 522, 6, 3.4, '#6fc483'); P.ellipse(ctx, tx + 5, 522, 6, 3.4, '#6fc483');
}
// butterflies + watering droplets sparkle
function butterfly(x, y, col, rot) {
qq.save(); qq.translate(x, y); qq.rotate(rot || 0);
fs(col);
qq.beginPath(); qq.ellipse(-8, -4, 9, 5.5, -0.6, 0, MP * 2); qq.fill();
qq.beginPath(); qq.ellipse(8, -4, 9, 5.5, 0.6, 0, MP * 2); qq.fill();
qq.beginPath(); qq.ellipse(-6, 5, 7, 4.5, 0.5, 0, MP * 2); qq.fill();
qq.beginPath(); qq.ellipse(6, 5, 7, 4.5, -0.5, 0, MP * 2); qq.fill();
fs('#2a1c10'); qq.fillRect(-1.6, -7, 3.2, 15);
qq.restore();
}
butterfly(150, 238, mut.butterflyColor || '#ff9a2e', 0.3);
butterfly(448, 272, '#3ec6e0', -0.25);
// floor tiles + path
fs('#9db894'); qq.fillRect(0, 566, W, 34);
fs('rgba(70,110,80,0.35)');
for (var fx = 10; fx < 600; fx += 52) qq.fillRect(fx, 572, 40, 4);
// shadow under bench (subtle diff flips this)
fs(mut.benchShadowFlip ? 'rgba(40,70,50,0.22)' : 'rgba(40,70,50,0.10)');
qq.beginPath(); qq.ellipse(mut.benchShadowFlip ? 330 : 272, 524, 80, 12, 0, 0, MP * 2); qq.fill();
return 40;
}

function paintStation(ctx, mut, rng) {var MP=Math.PI;var qq=ctx;function fs(v){qq.fillStyle=v;}function ss(v){qq.strokeStyle=v;}
var W = 600;
fs(P.sky(ctx, 0, 600, [[0, '#7fa8d8'], [0.45, '#bcd6ee'], [0.75, '#e8f0e4'], [1, '#f2ecd8']]));
qq.fillRect(0, 0, W, 600);
P.glow(ctx, 500, 78, 90, 'rgba(255,250,210,0.75)', 'rgba(255,250,210,0)');
P.circle(ctx, 500, 78, 30, '#fff6cf');
// clouds
fs('rgba(255,255,255,0.85)');
[[110, 84, 62], [200, 62, 46], [340, 100, 56], [60, 130, 40]].forEach(function (c) {
qq.beginPath(); qq.ellipse(c[0], c[1], c[2], 15, 0, 0, MP * 2); qq.fill();
qq.beginPath(); qq.ellipse(c[0] + 26, c[1] + 8, c[2] * 0.66, 11, 0, 0, MP * 2); qq.fill();
});
// snow peaks (3 layers)
function peakLayer(baseY, col, snowCol, peaks) {
fs(col);
qq.beginPath(); qq.moveTo(0, baseY);
peaks.forEach(function (pk) { qq.lineTo(pk[0], pk[1]); qq.lineTo(pk[2], baseY); });
qq.lineTo(W, baseY); qq.closePath(); qq.fill();
fs(snowCol);
peaks.forEach(function (pk) {
qq.beginPath();
qq.moveTo(pk[0], pk[1]);
qq.lineTo(pk[0] + 20, pk[1] + 26); qq.lineTo(pk[0] + 7, pk[1] + 20);
qq.lineTo(pk[0] - 4, pk[1] + 30); qq.lineTo(pk[0] - 18, pk[1] + 24);
qq.closePath(); qq.fill();
});
}
peakLayer(330, '#8fa8c8', '#ffffff', [[90, 150, 210], [300, 120, 430], [510, 170, 600]]);
peakLayer(380, '#5f7fa8', '#ffffff', [[150, 210, 300], [420, 190, 560]]);
// pine forest band
fs('#2e5d46');
qq.fillRect(0, 356, W, 40);
function pine(x, y, s, col) {
fs('#5a4028'); qq.fillRect(x - 3 * s, y - 4, 6 * s, 10 * s);
fs(col);
for (var tI = 0; tI < 3; tI++) {
var tw = (26 - tI * 6) * s, ty = y - 8 - tI * 13 * s;
qq.beginPath(); qq.moveTo(x - tw / 2, ty); qq.lineTo(x + tw / 2, ty); qq.lineTo(x, ty - 20 * s); qq.closePath(); qq.fill();
}
fs('rgba(255,255,255,0.5)');
qq.beginPath(); qq.moveTo(x - 4 * s, y - 52 * s); qq.lineTo(x + 4 * s, y - 52 * s); qq.lineTo(x, y - 62 * s); qq.closePath(); qq.fill();
}
var pineXs = [26, 62, 104, 146, 196, 238, 286, 330, 378, 420, 468, 512, 552, 584];
pineXs.forEach(function (x, i) { pine(x, 372 + (i % 3) * 4, 0.85 + (i % 3) * 0.14, i % 2 ? '#2e5d46' : '#35684c'); });
// station building left
var stX = 18, stY = 300;
fs('#7a4a2e'); qq.fillRect(stX, stY + 70, 196, 130);
fs('rgba(0,0,0,0.14)'); qq.fillRect(stX, stY + 176, 196, 24);
// roof
fs('#4a3a3a');
qq.beginPath(); qq.moveTo(stX - 10, stY + 74); qq.lineTo(stX + 98, stY + 16); qq.lineTo(stX + 206, stY + 74); qq.closePath(); qq.fill();
fs('#ffffff');
qq.beginPath(); qq.moveTo(stX + 78, stY + 27); qq.lineTo(stX + 98, stY + 16); qq.lineTo(stX + 118, stY + 27); qq.lineTo(stX + 110, stY + 38); qq.lineTo(stX + 98, stY + 30); qq.lineTo(stX + 86, stY + 38); qq.closePath(); qq.fill();
// chimney with smoke
fs('#8a8a92'); qq.fillRect(stX + 150, stY + 6, 16, 30);
fs('rgba(240,244,248,0.75)');
qq.beginPath(); qq.ellipse(stX + 160, stY - 10, 12, 8, 0, 0, MP * 2); qq.fill();
qq.beginPath(); qq.ellipse(stX + 172, stY - 20, 16, 10, 0, 0, MP * 2); qq.fill();
// windows: lit/unlit is a classic diff on window index 1
var winLit = [!mut.windowOff0, !mut.windowOff, true];
for (var wi = 0; wi < 3; wi++) {
var wx = stX + 26 + wi * 58, wy = stY + 92;
fs('#3a2a1c'); qq.fillRect(wx - 3, wy - 3, 40, 50);
fs(winLit[wi] ? '#ffd98a' : '#6b7f96');
qq.fillRect(wx, wy, 34, 44);
if (winLit[wi]) { fs('rgba(255,240,200,0.6)'); qq.fillRect(wx + 4, wy + 4, 10, 16); }
ss('#3a2a1c'); qq.lineWidth = 3;
qq.beginPath(); qq.moveTo(wx + 17, wy); qq.lineTo(wx + 17, wy + 44); qq.moveTo(wx, wy + 22); qq.lineTo(wx + 34, wy + 22); qq.stroke();
// snow on sill
fs('#ffffff'); qq.fillRect(wx - 4, wy + 46, 42, 5);
}
// door + station sign
fs('#31528f'); qq.fillRect(stX + 82, stY + 148, 32, 52);
P.circle(ctx, stX + 106, stY + 176, 3, '#ffd98a');
fs('#2a1c10'); qq.fillRect(stX + 40, stY + 52, 116, 22);
fs('#ffd98a'); qq.font = 'bold 13px Georgia, serif'; qq.textAlign = 'center';
qq.fillText(mut.stationSign || 'SUMMIT', stX + 98, stY + 68);
qq.textAlign = 'left';
// hanging lantern by door
P.lantern(ctx, stX + 128, stY + 126, 0.52, '#e8442e', 'rgba(255,170,80,0.3)', true);
// platform
fs('#9a948a'); qq.fillRect(0, 488, W, 16);
fs('#8a8478'); qq.fillRect(0, 504, W, 10);
fs('#e8e2d4');
for (var px = 12; px < 600; px += 54) qq.fillRect(px, 492, 26, 4);
// benches + luggage
function bench(x, y) {
fs('#6e4522');
qq.fillRect(x - 26, y - 14, 52, 5); qq.fillRect(x - 26, y - 24, 52, 5);
qq.fillRect(x - 22, y - 9, 6, 14); qq.fillRect(x + 16, y - 9, 6, 14);
}
bench(252, 502); bench(508, 502);
fs('#b85c38'); qq.fillRect(288, 478, 26, 20);
ss('#7a3a20'); qq.lineWidth = 1.6; qq.strokeRect(288, 478, 26, 20);
fs('#31528f'); qq.fillRect(316, 484, 20, 14);
// lamp posts on platform
function lampPost(x, y, lit) {
fs('#2c4a3e'); qq.fillRect(x - 2.5, y - 62, 5, 62);
fs('#2c4a3e'); qq.fillRect(x - 9, y - 66, 18, 5);
if (lit) P.glow(ctx, x, y - 78, 34, 'rgba(255,205,120,0.45)', 'rgba(255,190,100,0)');
P.circle(ctx, x, y - 78, 8.5, lit ? '#ffd98a' : '#9fb4c4');
ss('#2c4a3e'); qq.lineWidth = 2;
qq.beginPath(); qq.arc(x, y - 78, 11, 0, MP * 2); qq.stroke();
}
lampPost(238, 488, !mut.lampOff2);
lampPost(452, 488, !mut.lampOff);
// signal gantry right
fs('#3a4a5a'); qq.fillRect(548, 330, 8, 158);
qq.fillRect(508, 330, 48, 8);
P.fillRoundedRect(ctx, 534, 340, 26, 58, 5, '#1c242e');
var sigCols = [mut.signalRedOff ? '#4a3436' : '#e8442e', mut.signalGreenOff ? '#33523d' : '#3ddc97', '#3a3a3a'];
sigCols.forEach(function (c, i) { P.circle(ctx, 547, 352 + i * 17, 6.5, c); });
// ---- train (loco + 2 cars) ----
var trainY = 500;
function trainCar(x, w, col, stripeCol, winCount) {
fs(col); P.fillRoundedRect(ctx, x, trainY - 64, w, 52, 6, col);
fs(stripeCol); qq.fillRect(x, trainY - 34, w, 9);
fs('#1c242e');
for (var ci = 0; ci < winCount; ci++) {
var cxw = x + 12 + ci * (w - 24) / Math.max(1, winCount - 0.4);
fs('#ffe9a8'); P.fillRoundedRect(ctx, cxw, trainY - 56, 20, 16, 3, '#ffe9a8');
fs('#1c242e');
}
// wheels
[x + 22, x + w - 30].forEach(function (wx2) {
P.circle(ctx, wx2, trainY - 6, 11, '#1c242e');
P.circle(ctx, wx2, trainY - 6, 5, '#8a93a4');
});
fs('#1c242e'); qq.fillRect(x + 4, trainY - 12, w - 8, 7);
}
// far car
trainCar(360, 92, '#31528f', '#ffd98a', 3);
trainCar(452, 92, '#8a3324', '#f2e3c9', 3);
// locomotive
var locoX = 228;
fs('#1f6b4a');
P.fillRoundedRect(ctx, locoX, trainY - 66, 128, 54, 8, '#1f6b4a');
fs('#173d2c'); qq.fillRect(locoX, trainY - 30, 128, 10);
// cab
fs('#1f6b4a'); qq.fillRect(locoX + 88, trainY - 104, 44, 52);
fs('#2c2c34'); qq.fillRect(locoX + 84, trainY - 112, 52, 10);
fs('#ffe9a8'); qq.fillRect(locoX + 96, trainY - 96, 26, 24);
ss('#173d2c'); qq.lineWidth = 2.5; qq.strokeRect(locoX + 96, trainY - 96, 26, 24);
// boiler bands
fs('#c9a86a');
[26, 52, 78].forEach(function (bx) { qq.fillRect(locoX + bx, trainY - 64, 4, 44); });
// chimney + dome
fs('#1c242e');
qq.beginPath(); qq.moveTo(locoX + 14, trainY - 64); qq.lineTo(locoX + 20, trainY - 96); qq.lineTo(locoX + 34, trainY - 96); qq.lineTo(locoX + 40, trainY - 64); qq.closePath(); qq.fill();
fs('#c9a86a');
qq.beginPath(); qq.arc(locoX + 62, trainY - 64, 12, MP, 0); qq.fill();
// cowcatcher + headlamp
fs('#b8452e');
qq.beginPath(); qq.moveTo(locoX - 16, trainY - 22); qq.lineTo(locoX + 6, trainY - 20); qq.lineTo(locoX + 2, trainY - 4); qq.lineTo(locoX - 14, trainY - 6); qq.closePath(); qq.fill();
if (!mut.headlampOff) P.glow(ctx, locoX - 6, trainY - 44, 30, 'rgba(255,220,140,0.55)', 'rgba(255,200,110,0)');
P.circle(ctx, locoX - 4, trainY - 44, 8, mut.headlampOff ? '#8a93a4' : '#ffe28a');
// steam puffs
fs('rgba(248,250,252,0.85)');
qq.beginPath(); qq.ellipse(locoX + 26, trainY - 112, 15, 10, 0, 0, MP * 2); qq.fill();
qq.beginPath(); qq.ellipse(locoX + 8, trainY - 126, 19, 12, 0, 0, MP * 2); qq.fill();
qq.beginPath(); qq.ellipse(locoX - 14, trainY - 138, 23, 14, 0, 0, MP * 2); qq.fill();
// loco wheels big drivers
[locoX + 30, locoX + 62, locoX + 104].forEach(function (wx3, wi2) {
var r = wi2 === 1 ? 14 : 12;
P.circle(ctx, wx3, trainY - 4, r, '#1c242e');
P.circle(ctx, wx3, trainY - 4, 6, '#c9a86a');
ss('#8a93a4'); qq.lineWidth = 2;
qq.beginPath(); qq.arc(wx3, trainY - 4, r - 2, 0, MP * 2); qq.stroke();
});
// number plate on loco (glyph diff target)
fs('#f2e3c9'); P.fillRoundedRect(ctx, locoX + 48, trainY - 52, 30, 18, 3, '#f2e3c9');
fs('#7a1f1f'); qq.font = 'bold 13px Georgia, serif'; qq.textAlign = 'center';
qq.fillText(mut.locoNumber || '7', locoX + 63, trainY - 38);
qq.textAlign = 'left';
// tracks foreground
fs('#6e5a44'); qq.fillRect(0, 514, W, 22);
fs('#5a4a38');
for (var tx2 = 4; tx2 < 600; tx2 += 26) qq.fillRect(tx2, 516, 15, 18);
fs('#a8b2bc'); qq.fillRect(0, 518, W, 4); qq.fillRect(0, 530, W, 4);
// snow foreground strip
fs('#eef3f8'); qq.fillRect(0, 540, W, 60);
fs('#dbe7f2');
qq.beginPath(); qq.moveTo(0, 540);
for (var sx2 = 0; sx2 <= 600; sx2 += 60) qq.lineTo(sx2, 540 + ((sx2 / 60) % 2) * 7);
qq.lineTo(600, 600); qq.lineTo(0, 600); qq.closePath(); qq.fill();
// snowman foreground left on platform edge (cute diff target)
if (!mut.snowmanHidden) {
var smx = 120, smy = 548;
P.circle(ctx, smx, smy, 17, '#ffffff'); P.circle(ctx, smx, smy - 24, 12, '#ffffff');
P.circle(ctx, smx - 4, smy - 28, 2, '#1c242e'); P.circle(ctx, smx + 4, smy - 28, 2, '#1c242e');
fs('#e07830');
qq.beginPath(); qq.moveTo(smx, smy - 24); qq.lineTo(smx + 12, smy - 21); qq.lineTo(smx, smy - 19); qq.closePath(); qq.fill();
ss('#5a4028'); qq.lineWidth = 2.4; qq.lineCap = 'round';
qq.beginPath(); qq.moveTo(smx - 10, smy - 8); qq.lineTo(smx - 22, smy - 18); qq.moveTo(smx + 10, smy - 8); qq.lineTo(smx + 22, smy - 18); qq.stroke();
fs('#b8452e');
qq.fillRect(smx - 9, smy - 42, 18, 4);
qq.fillRect(smx - 7, smy - 54, 14, 13);
}
// small birds on wire
ss('#3a4a5a'); qq.lineWidth = 1.6;
qq.beginPath(); qq.moveTo(0, 236); qq.quadraticCurveTo(180, 262, 360, 238); qq.stroke();
[[120, 248], [150, 253], [205, 256], [260, 250]].forEach(function (bp, bi) {
if (bi === 1 && mut.birdHidden) return;
fs('#2c3a4a');
qq.beginPath(); qq.ellipse(bp[0], bp[1], 7, 5, 0.3, 0, MP * 2); qq.fill();
P.circle(ctx, bp[0] + 6, bp[1] - 4, 3.6, '#2c3a4a');
});
return 40;
}

function paintLibrary(ctx, mut, rng) {var MP=Math.PI;var qq=ctx;function fs(v){qq.fillStyle=v;}function ss(v){qq.strokeStyle=v;}
var W = 600;
fs(P.sky(ctx, 0, 600, [[0, '#3a2c3e'], [0.6, '#4a3444'], [1, '#2c2030']]));
qq.fillRect(0, 0, W, 600);
// wall panels + trim
fs('#4a3040'); qq.fillRect(0, 0, W, 470);
ss('#2c1e28'); qq.lineWidth = 3;
for (var px = 20; px < 600; px += 145) qq.strokeRect(px, 18, 118, 210);
ss('rgba(242,193,78,0.18)'); qq.lineWidth = 1.5;
for (var px2 = 26; px2 < 600; px2 += 145) qq.strokeRect(px2, 24, 106, 198);
// arched window centre-top with night sky + moon
qq.save();
qq.beginPath();
qq.moveTo(228, 196); qq.lineTo(228, 96); qq.quadraticCurveTo(300, 34, 372, 96); qq.lineTo(372, 196); qq.closePath(); qq.clip();
fs('#16204a'); qq.fillRect(220, 20, 160, 190);
if (!mut.libMoonHidden) { P.circle(ctx, 336, 72, 17, '#f2ecd8'); fs('#16204a'); qq.beginPath(); qq.arc(344, 66, 14, 0, MP * 2); qq.fill(); }
fs('#e8e4ff');
[[250, 70], [272, 98], [318, 56], [356, 116], [288, 128], [250, 140]].forEach(function (st) {
qq.beginPath(); qq.arc(st[0], st[1], 1.8, 0, MP * 2); qq.fill();
});
fs('#232a4a'); qq.fillRect(220, 168, 160, 40);
qq.restore();
ss('#1e141c'); qq.lineWidth = 5;
qq.beginPath(); qq.moveTo(228, 196); qq.lineTo(228, 96); qq.quadraticCurveTo(300, 34, 372, 96); qq.lineTo(372, 196); qq.stroke();
qq.beginPath(); qq.moveTo(300, 48); qq.lineTo(300, 196); qq.moveTo(228, 130); qq.lineTo(372, 130); qq.stroke();
// curtain sides
fs('#7a2334');
qq.beginPath(); qq.moveTo(214, 44); qq.quadraticCurveTo(236, 120, 228, 210); qq.lineTo(206, 210); qq.quadraticCurveTo(200, 110, 214, 44); qq.closePath(); qq.fill();
qq.beginPath(); qq.moveTo(386, 44); qq.quadraticCurveTo(364, 120, 372, 210); qq.lineTo(394, 210); qq.quadraticCurveTo(400, 110, 386, 44); qq.closePath(); qq.fill();
var bookPalette = ['#8a3324', '#31528f', '#2e6b4a', '#7a4a9e', '#b85c38', '#2e7d8f', '#a8762e', '#5d2e4a'];
var bookHeights = [52, 62, 56, 66, 58, 64];
// left bookcase (3 shelves)
function bookcase(x, y, w, shelves, leanShelf, leanIdx) {
fs('#4a2c18'); qq.fillRect(x - 6, y - 8, w + 12, shelves * 86 + 22);
fs('#3a2110');
for (var si = 0; si < shelves; si++) {
var sy = y + si * 86;
fs('#5d3a20'); qq.fillRect(x, sy + 66, w, 8);
fs('#3a2110'); qq.fillRect(x, sy + 74, w, 12);
var lean = si === leanShelf ? leanIdx : -1;
var cols = bookPalette.slice(si % 3);
var hh = bookHeights.slice(si);
P.bookRow(ctx, x + 6, sy + 66, 9, hh, cols, lean);
fs('#3a2110');
}
fs('#5d3a20');
qq.fillRect(x - 8, y - 14, w + 16, 10);
}
bookcase(24, 252, 176, 3, mut.bookLean ? 1 : -1, 6);
bookcase(400, 252, 176, 3, -1, -1);
// stacked books on right shelf middle (count diff)
fs('#8a3324'); qq.fillRect(566, 252 + 86 + 34, 22, 9);
fs('#31528f'); qq.fillRect(568, 252 + 86 + 25, 20, 9);
if (!mut.stackBookHidden) { fs('#2e6b4a'); qq.fillRect(567, 252 + 86 + 16, 21, 9); }
// centre-bottom desk with lamps, globe, clock
fs('#5d3a20'); qq.fillRect(180, 452, 240, 14);
fs('#4a2c18'); qq.fillRect(190, 466, 12, 62); qq.fillRect(398, 466, 12, 62);
fs('#3a2110'); qq.fillRect(212, 482, 176, 38);
fs('#c9a86a'); qq.fillRect(180, 452, 240, 4);
// desk lamp left (green shade)
function deskLamp(x, y, shadeCol, lit, shadeR) {
if (lit) P.glow(ctx, x, y - 34, 58, 'rgba(255,200,110,0.4)', 'rgba(255,180,90,0)');
ss('#2c2c34'); qq.lineWidth = 4;
qq.beginPath(); qq.moveTo(x, y); qq.lineTo(x, y - 30); qq.lineTo(x + 14, y - 38); qq.stroke();
fs('#c9a86a'); P.fillRoundedRect(ctx, x - 14, y - 3, 28, 6, 3, '#c9a86a');
fs(shadeCol);
qq.beginPath(); qq.moveTo(x + 2, y - 48); qq.lineTo(x + 30, y - 26); qq.lineTo(x + 14, y - 24); qq.lineTo(x - 2, y - 34); qq.closePath(); qq.fill();
if (lit) P.circle(ctx, x + 15, y - 30, 5, '#ffd98a');
return shadeR;
}
deskLamp(222, 452, mut.lampShade || '#2e7d5b', !mut.deskLampOff);
// globe right of centre
var gx = 378, gy = 420;
fs('#5d3a20');
qq.beginPath(); qq.moveTo(gx - 16, 452); qq.lineTo(gx + 16, 452); qq.lineTo(gx + 8, 440); qq.lineTo(gx - 8, 440); qq.closePath(); qq.fill();
ss('#c9a86a'); qq.lineWidth = 3;
qq.beginPath(); qq.arc(gx, gy, 27, 0, MP * 2); qq.stroke();
fs(mut.globeOcean || '#7ab8d8'); qq.beginPath(); qq.arc(gx, gy, 24, 0, MP * 2); qq.fill();
fs('#6fae6a');
qq.beginPath(); qq.ellipse(gx - 9, gy - 6, 11, 8, 0.4, 0, MP * 2); qq.fill();
qq.beginPath(); qq.ellipse(gx + 10, gy + 8, 9, 7, -0.3, 0, MP * 2); qq.fill();
qq.beginPath(); qq.ellipse(gx + 2, gy + 15, 6, 4, 0.2, 0, MP * 2); qq.fill();
ss('rgba(40,70,110,0.5)'); qq.lineWidth = 1.4;
qq.beginPath(); qq.moveTo(gx - 24, gy); qq.lineTo(gx + 24, gy); qq.stroke();
// clock on desk centre (hands diff)
var hourA = mut.clockHands ? (10.4 * MP / 6) : (3.1 * MP / 6);
var minA = mut.clockHands ? (0.9 * MP / 6) : (11.0 * MP / 6);
P.clock(ctx, 300, 424, 24, hourA, minA, '#f2e8d0', mut.clockRim || '#7a4a1e');
// open book + papers + mug + spectacles on desk
fs('#f2e3c9');
qq.beginPath(); qq.moveTo(268, 448); qq.quadraticCurveTo(284, 438, 300, 446); qq.quadraticCurveTo(316, 438, 332, 448); qq.lineTo(332, 456); qq.quadraticCurveTo(316, 448, 300, 454); qq.quadraticCurveTo(284, 448, 268, 456); qq.closePath(); qq.fill();
ss('#b8a888'); qq.lineWidth = 1.2;
qq.beginPath(); qq.moveTo(284, 446); qq.lineTo(284, 452); qq.moveTo(300, 448); qq.lineTo(300, 454); qq.moveTo(316, 446); qq.lineTo(316, 452); qq.stroke();
fs('#e8dcc0'); qq.fillRect(344, 442, 26, 13);
fs('#e8dcc0'); qq.fillRect(232, 444, 22, 11);
// mug
fs(mut.mugColor || '#b8452e'); P.fillRoundedRect(ctx, 332, 430, 16, 18, 3, mut.mugColor || '#b8452e');
ss(mut.mugColor || '#b8452e'); qq.lineWidth = 3;
qq.beginPath(); qq.arc(352, 439, 6, -MP / 2, MP / 2); qq.stroke();
// rolling ladder leaning on right case
qq.save();
qq.translate(438, 526); qq.rotate(0.16);
fs('#7a5230');
qq.fillRect(-16, -196, 6, 196); qq.fillRect(16, -196, 6, 196);
fs('#9a6b3d');
for (var ri = 0; ri < 7; ri++) qq.fillRect(-16, -182 + ri * 27, 38, 6);
qq.restore();
// picture frames left wall over case? small framed print centre-left
if (!mut.pictureHidden) {
fs('#2c1e28'); qq.fillRect(206, 240, 44, 36);
fs('#c9d8e8'); qq.fillRect(210, 244, 36, 28);
fs('#7a9e6a'); qq.beginPath(); qq.moveTo(210, 272); qq.lineTo(228, 254); qq.lineTo(246, 272); qq.closePath(); qq.fill();
P.circle(ctx, 238, 252, 5, '#ffd98a');
}
// floor + rug + armchair hint + floor lamp
fs('#2c1c14'); qq.fillRect(0, 528, W, 72);
fs('#5d3a20');
for (var fx3 = 0; fx3 < 600; fx3 += 60) qq.fillRect(fx3, 532, 3, 68);
fs('#7a2334');
qq.beginPath(); qq.ellipse(300, 566, 150, 26, 0, 0, MP * 2); qq.fill();
fs('#a83a4a');
qq.beginPath(); qq.ellipse(300, 566, 118, 19, 0, 0, MP * 2); qq.fill();
if (!mut.rugRingOff) { ss('#e8c98a'); qq.lineWidth = 2; qq.beginPath(); qq.ellipse(300, 566, 132, 22.5, 0, 0, MP * 2); qq.stroke(); }
// floor lamp right
function floorLamp(x, y, lit) {
if (lit) P.glow(ctx, x, y - 96, 62, 'rgba(255,205,120,0.38)', 'rgba(255,190,100,0)');
ss('#2c2c34'); qq.lineWidth = 4;
qq.beginPath(); qq.moveTo(x, y); qq.lineTo(x, y - 78); qq.stroke();
fs('#c9a86a'); qq.beginPath(); qq.ellipse(x, y + 2, 15, 5, 0, 0, MP * 2); qq.fill();
fs(lit ? '#ffe3a8' : '#cbb896');
qq.beginPath(); qq.moveTo(x - 20, y - 76); qq.lineTo(x - 14, y - 112); qq.lineTo(x + 14, y - 112); qq.lineTo(x + 20, y - 76); qq.closePath(); qq.fill();
}
floorLamp(556, 528, !mut.floorLampOff);
if (!mut.floorLampHidden) floorLamp(52, 528, true);
// cat sleeping on rug (cute anchor)
fs('#3a3a44');
qq.beginPath(); qq.ellipse(150, 552, 26, 13, 0, 0, MP * 2); qq.fill();
P.circle(ctx, 172, 544, 10, '#3a3a44');
qq.beginPath(); qq.moveTo(166, 536); qq.lineTo(169, 528); qq.lineTo(174, 535); qq.closePath(); qq.fill();
qq.beginPath(); qq.moveTo(176, 535); qq.lineTo(181, 528); qq.lineTo(182, 536); qq.closePath(); qq.fill();
ss('#3a3a44'); qq.lineWidth = 5; qq.lineCap = 'round';
qq.beginPath(); qq.moveTo(126, 550); qq.quadraticCurveTo(106, 544, 108, 532); qq.stroke();
// wall sconce flames left top
if (!mut.sconceHidden) P.lantern(ctx, 300, 232, 0.5, '#ffb347', 'rgba(255,190,90,0.3)', true);
return 40;
}

function paintDesert(ctx, mut, rng) {var MP=Math.PI;var qq=ctx;function fs(v){qq.fillStyle=v;}function ss(v){qq.strokeStyle=v;}
var W = 600;
fs(P.sky(ctx, 0, 600, [[0, '#141038'], [0.4, '#2a1850'], [0.68, '#5c2a54'], [0.85, '#a34a3e'], [1, '#e07b4e']]));
qq.fillRect(0, 0, W, 600);
// stars (count diff removes/shifts one cluster member)
var starField = [];
var srng = P.makeRng(4242);
for (var si = 0; si < 46; si++) starField.push([20 + srng() * 560, 18 + srng() * 220]);
starField[17] = [300, 120]; starField[30] = [470, 90];
starField.forEach(function (sp, i) {
if (i === 17 && mut.starHidden) return;
if (i === 17 && mut.starShift) sp = [sp[0] + 22, sp[1] + 10];
if (i === 30 && mut.starExtraHidden) return;
var r = 1.2 + (i % 3) * 0.6;
fs(i % 5 === 0 ? '#ffe9a8' : '#e8e4ff');
qq.globalAlpha = 0.5 + (i % 4) * 0.13;
qq.beginPath(); qq.arc(sp[0], sp[1], r, 0, MP * 2); qq.fill();
if (i % 9 === 0) {
qq.globalAlpha = 0.8; ss('#fff3da'); qq.lineWidth = 1.2;
qq.beginPath(); qq.moveTo(sp[0] - 7, sp[1]); qq.lineTo(sp[0] + 7, sp[1]); qq.moveTo(sp[0], sp[1] - 7); qq.lineTo(sp[0], sp[1] + 7); qq.stroke();
}
qq.globalAlpha = 1;
});
// shooting star (removable diff)
if (!mut.shootHidden) {
ss('rgba(255,243,218,0.9)'); qq.lineWidth = 2.4; qq.lineCap = 'round';
qq.beginPath(); qq.moveTo(120, 74); qq.lineTo(176, 98); qq.stroke();
P.circle(ctx, 178, 99, 3, '#fff3da');
ss('rgba(255,243,218,0.4)'); qq.lineWidth = 4;
qq.beginPath(); qq.moveTo(104, 66); qq.lineTo(120, 74); qq.stroke();
}
// moon crescent top right
P.circle(ctx, 522, 66, 26, '#f2ecd8');
fs('#141038'); qq.beginPath(); qq.arc(533, 58, 22, 0, MP * 2); qq.fill();
// milky way band
qq.save(); qq.globalAlpha = 0.12; ss('#cfd8ff'); qq.lineWidth = 34; qq.lineCap = 'round';
qq.beginPath(); qq.moveTo(40, 220); qq.quadraticCurveTo(260, 120, 560, 160); qq.stroke();
qq.restore();
// far mesas
if (!mut.mesaHidden) {
fs('#7a3a4a');
qq.beginPath(); qq.moveTo(0, 360); qq.lineTo(0, 322); qq.lineTo(90, 322); qq.lineTo(112, 296); qq.lineTo(210, 296); qq.lineTo(228, 322); qq.lineTo(300, 322); qq.lineTo(300, 360); qq.closePath(); qq.fill();
}
fs('#8a4452');
qq.beginPath(); qq.moveTo(600, 368); qq.lineTo(600, 330); qq.lineTo(512, 330); qq.lineTo(492, 306); qq.lineTo(414, 306); qq.lineTo(398, 330); qq.lineTo(350, 330); qq.lineTo(350, 368); qq.closePath(); qq.fill();
// dunes mid
fs('#c97a4a');
qq.beginPath(); qq.moveTo(0, 400); qq.quadraticCurveTo(160, 352, 320, 398); qq.quadraticCurveTo(470, 438, 600, 392); qq.lineTo(600, 470); qq.lineTo(0, 470); qq.closePath(); qq.fill();
fs('rgba(255,190,120,0.5)');
qq.beginPath(); qq.moveTo(0, 400); qq.quadraticCurveTo(160, 352, 320, 398); qq.quadraticCurveTo(470, 438, 600, 392); qq.lineTo(600, 404); qq.quadraticCurveTo(470, 450, 320, 410); qq.quadraticCurveTo(160, 364, 0, 412); qq.closePath(); qq.fill();
// observatory dome centre
var domeCx = 300, domeBase = 404;
fs('#e8ddc8'); qq.fillRect(domeCx - 104, domeBase - 78, 208, 78);
fs('#d8cbb2'); qq.fillRect(domeCx - 104, domeBase - 16, 208, 16);
ss('#8a7a5e'); qq.lineWidth = 2;
for (var dx = -80; dx <= 80; dx += 40) { qq.beginPath(); qq.moveTo(domeCx + dx, domeBase - 78); qq.lineTo(domeCx + dx, domeBase); qq.stroke(); }
// door + round window
fs('#7a4a2e'); P.fillRoundedRect(ctx, domeCx - 18, domeBase - 44, 36, 44, 4, '#7a4a2e');
P.circle(ctx, domeCx + 10, domeBase - 22, 3, '#ffd98a');
var domeWinLit = !mut.domeWindowOff;
if (domeWinLit) P.glow(ctx, domeCx - 62, domeBase - 52, 24, 'rgba(255,210,120,0.5)', 'rgba(255,200,110,0)');
P.circle(ctx, domeCx - 62, domeBase - 52, 11, domeWinLit ? '#ffd98a' : '#4a4a66');
ss('#8a7a5e'); qq.lineWidth = 2.4; qq.beginPath(); qq.arc(domeCx - 62, domeBase - 52, 11, 0, MP * 2); qq.stroke();
P.circle(ctx, domeCx + 66, domeBase - 52, 11, '#ffd98a');
ss('#8a7a5e'); qq.beginPath(); qq.arc(domeCx + 66, domeBase - 52, 11, 0, MP * 2); qq.stroke();
// dome cap
fs('#b8c8d8');
qq.beginPath(); qq.arc(domeCx, domeBase - 78, 104, MP, 0); qq.closePath(); qq.fill();
ss('#7a8a9e'); qq.lineWidth = 2;
qq.beginPath(); qq.arc(domeCx, domeBase - 78, 104, MP, 0); qq.stroke();
qq.beginPath(); qq.moveTo(domeCx - 104, domeBase - 78); qq.lineTo(domeCx + 104, domeBase - 78); qq.stroke();
ss('rgba(90,110,140,0.5)');
for (var ai = -60; ai <= 60; ai += 30) {
qq.beginPath(); qq.moveTo(domeCx + ai * 0.4, domeBase - 78 - Math.sqrt(Math.max(0, 104 * 104 - ai * ai)) + 8);
qq.lineTo(domeCx + ai, domeBase - 78); qq.stroke();
}
// slit opening (dark wedge, rotate for diff)
var slitTilt = mut.slitMoved ? 0.5 : 0.18;
qq.save(); qq.translate(domeCx, domeBase - 78); qq.rotate(slitTilt);
fs('#141038');
qq.beginPath(); qq.moveTo(-17, 0); qq.lineTo(-9, -96); qq.lineTo(17, -96); qq.lineTo(13, 0); qq.closePath(); qq.fill();
qq.restore();
// telescope tube emerging from slit
qq.save(); qq.translate(domeCx + 8, domeBase - 150); qq.rotate(mut.scopeTilted ? -0.78 : -1.08);
fs('#e8ddc8');
P.fillRoundedRect(ctx, -11, -96, 22, 104, 6, '#e8ddc8');
fs('#8a7a5e'); qq.fillRect(-11, -96, 22, 12);
fs('#2c3a6e'); qq.beginPath(); qq.ellipse(0, -96, 11, 5, 0, 0, MP * 2); qq.fill();
fs('#c9a86a'); qq.fillRect(-13, -30, 26, 8);
fs('#5d4a34'); qq.fillRect(-5, 6, 10, 18);
qq.restore();
// beacon light on dome side
if (mut.beaconOff) P.circle(ctx, domeCx + 96, domeBase - 96, 5, '#7a3a3a');
else { P.glow(ctx, domeCx + 96, domeBase - 96, 22, 'rgba(255,90,90,0.55)', 'rgba(255,80,80,0)'); P.circle(ctx, domeCx + 96, domeBase - 96, 5.5, '#ff5e5e'); }
// cacti
function cactus(x, y, s, col) {
fs(col);
P.fillRoundedRect(ctx, x - 10 * s, y - 62 * s, 20 * s, 62 * s, 10 * s, col);
P.fillRoundedRect(ctx, x - 26 * s, y - 48 * s, 12 * s, 26 * s, 6 * s, col);
P.fillRoundedRect(ctx, x + 14 * s, y - 54 * s, 12 * s, 30 * s, 6 * s, col);
fs(P.shade(col, 1.3));
qq.fillRect(x - 3 * s, y - 58 * s, 4 * s, 52 * s);
fs('#ff8ac2');
qq.beginPath(); qq.arc(x, y - 64 * s, 5 * s, 0, MP * 2); qq.fill();
}
cactus(84, 470, 1.0, '#2e8f5b');
if (!mut.cactusHidden) cactus(516, 462, 0.86, '#3aa655');
cactus(150, 452, 0.62, '#2e7d4f');
// small rocks + shrubs foreground
fs('#9e5a3e');
[[60, 540, 22], [200, 556, 16], [420, 548, 20], [560, 552, 18], [300, 566, 14]].forEach(function (rk) {
qq.beginPath(); qq.ellipse(rk[0], rk[1], rk[2], rk[2] * 0.55, 0, 0, MP * 2); qq.fill();
});
fs('#6b7a4a');
[[130, 528], [270, 540], [470, 534], [540, 516]].forEach(function (sh) {
qq.beginPath(); qq.ellipse(sh[0], sh[1], 20, 10, 0, 0, MP * 2); qq.fill();
qq.beginPath(); qq.ellipse(sh[0] - 12, sh[1] + 2, 12, 7, 0, 0, MP * 2); qq.fill();
});
// foreground sand + footprints path to dome
fs('#d98e54'); qq.fillRect(0, 486, W, 114);
fs('rgba(255,205,150,0.35)');
qq.beginPath(); qq.moveTo(0, 486); qq.quadraticCurveTo(300, 462, 600, 486); qq.lineTo(600, 498); qq.quadraticCurveTo(300, 474, 0, 498); qq.closePath(); qq.fill();
fs('rgba(120,60,30,0.45)');
for (var fp = 0; fp < 5; fp++) {
qq.beginPath(); qq.ellipse(282 + (fp % 2) * 18, 500 + fp * 18, 5, 3.2, 0.3, 0, MP * 2); qq.fill();
}
// shadow of dome on sand (subtle flip diff)
fs(mut.domeShadowFlip ? 'rgba(90,40,50,0.30)' : 'rgba(90,40,50,0.16)');
qq.beginPath(); qq.ellipse(mut.domeShadowFlip ? 268 : 332, 416, 108, 13, 0, 0, MP * 2); qq.fill();
// satellite dish small left of dome
if (!mut.dishHidden) { qq.save(); qq.translate(430, 430);
ss('#cbbfa8'); qq.lineWidth = 4;
qq.beginPath(); qq.moveTo(0, 26); qq.lineTo(0, 2); qq.stroke();
fs('#e8ddc8');
qq.beginPath(); qq.arc(0, -6, 24, MP * 1.15, MP * 1.95); qq.lineTo(0, -6); qq.closePath(); qq.fill();
ss('#8a7a5e'); qq.lineWidth = 2;
qq.beginPath(); qq.arc(0, -6, 24, MP * 1.15, MP * 1.95); qq.stroke();
P.circle(ctx, -8, -20, 3.4, '#b8452e');
qq.restore(); }
// flag on pole by path
ss('#e8ddc8'); qq.lineWidth = 3;
qq.beginPath(); qq.moveTo(222, 496); qq.lineTo(222, 452); qq.stroke();
fs(mut.flagColor || '#3ec6e0');
qq.beginPath(); qq.moveTo(222, 452); qq.lineTo(222 + (mut.flagFlipped ? -20 : 20), 459); qq.lineTo(222, 466); qq.closePath(); qq.fill();
return 40;
}
var PAINTERS = [paintMarket, paintHarbor, paintGreenhouse, paintStation, paintLibrary, paintDesert];
window.Scenes = {
painters: PAINTERS,
paintScene: function (ctx, levelIndex, mutations, rng) {
ctx.save();
PAINTERS[levelIndex](ctx, mutations || {}, rng || P.makeRng(1000 + levelIndex * 77));
ctx.restore();
}
};
})();