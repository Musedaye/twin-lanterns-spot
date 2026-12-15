(function () {
'use strict';

function makeRng(seed) {
var s = (seed >>> 0) || 1;
return function () {
s = (s * 1664525 + 1013904223) >>> 0;
return s / 4294967296;
};
}

function shadeColor(hex, factor) {
var n = parseInt(hex.slice(1), 16);
var r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 255) * factor)));
var g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 255) * factor)));
var b = Math.min(255, Math.max(0, Math.round((n & 255) * factor)));
return 'rgb(' + r + ',' + g + ',' + b + ')';
}

function fillCircle(ctx, x, y, r, color) {
ctx.fillStyle = color;
ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

function fillEllipse(ctx, x, y, rx, ry, color) {
ctx.fillStyle = color;
ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
}

function strokeLine(ctx, x1, y1, x2, y2, color, width) {
ctx.strokeStyle = color; ctx.lineWidth = width || 2; ctx.lineCap = 'round';
ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}

function roundedRect(ctx, x, y, w, h, r) {
ctx.beginPath();
ctx.moveTo(x + r, y);
ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
ctx.closePath();
}

function fillRoundedRect(ctx, x, y, w, h, r, color) {
ctx.fillStyle = color; roundedRect(ctx, x, y, w, h, r); ctx.fill();
}

function starPath(ctx, cx, cy, spikes, outerR, innerR, rot) {
var step = Math.PI / spikes;
var a = (rot || 0) - Math.PI / 2;
ctx.beginPath();
for (var i = 0; i < spikes * 2; i++) {
var r = i % 2 === 0 ? outerR : innerR;
var px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
a += step;
}
ctx.closePath();
}

function drawStarBurst(ctx, cx, cy, r, color) {
ctx.fillStyle = color;
starPath(ctx, cx, cy, 5, r, r * 0.48, 0); ctx.fill();
}

function gradientSky(ctx, y0, y1, stops) {
var g = ctx.createLinearGradient(0, y0, 0, y1);
for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
return g;
}

function radialGlow(ctx, x, y, r, inner, outer) {
var g = ctx.createRadialGradient(x, y, 0, x, y, r);
g.addColorStop(0, inner); g.addColorStop(1, outer);
ctx.fillStyle = g;
ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

function paintLanternBody(ctx, x, y, s, bodyColor, glowColor, lit) {
var w = 30 * s, h = 40 * s;
if (lit) radialGlow(ctx, x, y, 40 * s, glowColor || 'rgba(255,190,90,0.34)', 'rgba(255,170,70,0)');
ctx.fillStyle = '#8a5a1e';
ctx.fillRect(x - 9 * s, y - h / 2 - 6 * s, 18 * s, 5 * s);
ctx.fillRect(x - 9 * s, y + h / 2 + 1 * s, 18 * s, 5 * s);
ctx.fillStyle = bodyColor;
ctx.beginPath();
ctx.moveTo(x, y - h / 2);
ctx.bezierCurveTo(x + w / 2, y - h * 0.22, x + w / 2, y + h * 0.22, x, y + h / 2);
ctx.bezierCurveTo(x - w / 2, y + h * 0.22, x - w / 2, y - h * 0.22, x, y - h / 2);
ctx.fill();
ctx.strokeStyle = 'rgba(90,30,10,0.55)'; ctx.lineWidth = 1.4 * s;
ctx.beginPath(); ctx.moveTo(x, y - h / 2); ctx.lineTo(x, y + h / 2); ctx.stroke();
ctx.beginPath();
ctx.moveTo(x - w * 0.3, y - h * 0.42);
ctx.quadraticCurveTo(x - w * 0.42, y, x - w * 0.3, y + h * 0.42); ctx.stroke();
ctx.beginPath();
ctx.moveTo(x + w * 0.3, y - h * 0.42);
ctx.quadraticCurveTo(x + w * 0.42, y, x + w * 0.3, y + h * 0.42); ctx.stroke();
if (lit) fillEllipse(ctx, x, y, w * 0.2, h * 0.3, 'rgba(255,240,190,0.85)');
strokeLine(ctx, x, y + h / 2 + 6 * s, x, y + h / 2 + 14 * s, '#f2c14e', 2 * s);
fillCircle(ctx, x, y + h / 2 + 17 * s, 3 * s, '#e8442e');
}

function paintPottedPlant(ctx, x, y, s, potColor, leafColor, leafCount, rng) {
var potW = 34 * s, potH = 26 * s;
ctx.fillStyle = potColor;
ctx.beginPath();
ctx.moveTo(x - potW / 2, y - potH);
ctx.lineTo(x + potW / 2, y - potH);
ctx.lineTo(x + potW * 0.36, y);
ctx.lineTo(x - potW * 0.36, y);
ctx.closePath(); ctx.fill();
fillRoundedRect(ctx, x - potW / 2 - 3 * s, y - potH - 6 * s, potW + 6 * s, 8 * s, 2 * s, shadeColor(potColor, 0.82));
ctx.strokeStyle = shadeColor(leafColor, 0.75); ctx.lineWidth = 2 * s; ctx.lineCap = 'round';
for (var i = 0; i < leafCount; i++) {
var ang = -Math.PI / 2 + (rng() - 0.5) * 1.7;
var len = (20 + rng() * 22) * s;
var ex = x + Math.cos(ang) * len, ey = y - potH - 4 * s + Math.sin(ang) * len;
ctx.beginPath(); ctx.moveTo(x, y - potH - 3 * s);
ctx.quadraticCurveTo(x + Math.cos(ang) * len * 0.5, y - potH - 3 * s + Math.sin(ang) * len * 0.55, ex, ey);
ctx.stroke();
fillEllipse(ctx, ex, ey, 8 * s, 4.5 * s, leafColor);
ctx.save(); ctx.translate(ex, ey); ctx.rotate(ang + 0.5);
ctx.fillStyle = shadeColor(leafColor, 1.25);
ctx.beginPath(); ctx.ellipse(0, 0, 6 * s, 3 * s, 0, 0, Math.PI * 2); ctx.fill();
ctx.restore();
}
}

function paintBookRow(ctx, x, y, count, heights, colors, leanIndex) {
var cx = x;
for (var i = 0; i < count; i++) {
var h = heights[i % heights.length];
var w = 11 + ((i * 7) % 3) * 3;
var col = colors[i % colors.length];
ctx.save();
if (i === leanIndex) { ctx.translate(cx, y); ctx.rotate(-0.22); ctx.translate(-cx, -y); }
fillRoundedRect(ctx, cx, y - h, w, h, 2, col);
ctx.fillStyle = 'rgba(255,244,210,0.85)';
ctx.fillRect(cx + 1.5, y - h + 4, w - 3, 2.2);
ctx.fillRect(cx + 1.5, y - 9, w - 3, 2.2);
ctx.restore();
cx += w + 1.5;
}
return cx - x;
}

function paintClock(ctx, x, y, r, hourAngle, minuteAngle, faceColor, rimColor) {
fillCircle(ctx, x, y, r, faceColor);
ctx.strokeStyle = rimColor; ctx.lineWidth = Math.max(3, r * 0.14);
ctx.beginPath(); ctx.arc(x, y, r - 2, 0, Math.PI * 2); ctx.stroke();
ctx.fillStyle = shadeColor(rimColor, 0.7);
for (var i = 0; i < 12; i++) {
var a = i * Math.PI / 6;
fillCircle(ctx, x + Math.sin(a) * r * 0.78, y - Math.cos(a) * r * 0.78, Math.max(1.4, r * 0.07), shadeColor(rimColor, 0.7));
}
strokeLine(ctx, x, y, x + Math.sin(hourAngle) * r * 0.5, y - Math.cos(hourAngle) * r * 0.5, '#2a1c10', Math.max(2, r * 0.13));
strokeLine(ctx, x, y, x + Math.sin(minuteAngle) * r * 0.72, y - Math.cos(minuteAngle) * r * 0.72, '#2a1c10', Math.max(1.5, r * 0.09));
fillCircle(ctx, x, y, Math.max(2, r * 0.09), rimColor);
}

function paintGull(ctx, x, y, s, flap) {
ctx.strokeStyle = '#f4f6fb'; ctx.lineWidth = 2.2 * s; ctx.lineCap = 'round';
var lift = flap ? 5 * s : -1 * s;
ctx.beginPath();
ctx.moveTo(x - 13 * s, y - lift);
ctx.quadraticCurveTo(x - 5 * s, y + 5 * s, x, y);
ctx.quadraticCurveTo(x + 5 * s, y + 5 * s, x + 13 * s, y - lift);
ctx.stroke();
}

window.Paint = {
makeRng: makeRng,
shade: shadeColor,
circle: fillCircle,
ellipse: fillEllipse,
line: strokeLine,
roundedRect: roundedRect,
fillRoundedRect: fillRoundedRect,
starPath: starPath,
drawStar: drawStarBurst,
sky: gradientSky,
glow: radialGlow,
lantern: paintLanternBody,
pottedPlant: paintPottedPlant,
bookRow: paintBookRow,
clock: paintClock,
gull: paintGull
};
})();
