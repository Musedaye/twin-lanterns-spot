(function () {
'use strict';

var SCENE_W = 600;
var canvasLeft = document.getElementById('canvasLeft');
var canvasRight = document.getElementById('canvasRight');
var BACKING_SCALE = canvasLeft.width / SCENE_W;
function applySceneTransform(ctx) {
ctx.setTransform(BACKING_SCALE, 0, 0, BACKING_SCALE, 0, 0);
}
var ctxLeft = canvasLeft.getContext('2d');
var ctxRight = canvasRight.getContext('2d');
var fitWrap = document.getElementById('fitWrap');
var appEl = document.getElementById('app');

var progress = window.GameState.loadProgress();
var state = window.GameState.createState();
var elapsed = { lastFrame: 0 };

function fitAppToWindow() {
var scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720, 1.6);
if (scale <= 0) scale = 1;
appEl.style.transform = 'scale(' + scale.toFixed(4) + ')';
}
window.addEventListener('resize', fitAppToWindow);

function levelRng(levelIndex, dailyMode) {
if (dailyMode) {
var seed = window.Diffs.hashSeedString(window.Diffs.dailySeedString() + ':L' + levelIndex);
return window.Paint.makeRng(seed);
}
return window.Paint.makeRng(7919 + levelIndex * 104729);
}

function startLevel(levelIndex, opts) {
opts = opts || {};
var level = window.Diffs.levels[levelIndex];
state.levelIndex = levelIndex;
state.dailyMode = !!opts.daily;
state.shotMode = !!opts.shotMode;
var rng = levelRng(levelIndex, state.dailyMode);
state.diffs = window.Diffs.pickDifferences(levelIndex, level.diffCount, rng);
state.mutations = window.Diffs.buildMutations(state.diffs);
state.foundIds = {};
state.foundCount = 0;
state.score = 0;
state.combo = 0;
state.comboExpiresAt = 0;
state.mistakes = 0;
state.attempts = 0;
state.timeLimitMs = level.timeLimit * 1000;
state.timeLeftMs = state.timeLimitMs;
state.hintsLeft = window.GameState.hintsPerLevel;
state.hintCooldownUntil = 0;
state.hintRipple = null;
state.paused = false;
state.finished = false;
state.timedOut = false;
state.particles = [];
state.wrongMarks = [];
state.foundBursts = [];
state.lastTickSecond = -1;
state.startedAt = performance.now();
state.seedLabel = state.dailyMode ? window.Diffs.dailySeedString() : '';
window.Hud.hideOverlayCards();
if (opts.crosshair) {
window.Input.setCrosshair(opts.crosshair.x, opts.crosshair.y, opts.crosshair.onRight, true);
} else {
window.Input.setCrosshair(300, 300, false, false);
}
window.Hud.renderHud(state, progress);
drawBothPanels(performance.now());
}

function markDifferenceAt(x, y) {
if (state.paused || state.finished || state.timedOut) return;
var now = performance.now();
state.attempts += 1;
var nearest = window.GameState.findNearestUnfound(state, x, y);
var hit = nearest.diff && nearest.distance <= window.Diffs.markRadius;
if (hit) {
handleCorrectFind(nearest.diff, now);
} else {
handleWrongMark(x, y, now);
}
window.Hud.renderHud(state, progress);
drawBothPanels(now);
}

function handleCorrectFind(diff, now) {
state.foundIds[diff.key] = true;
state.foundCount += 1;
var points = window.GameState.scoreForFind(state, now);
window.Hud.popComboBadge();
window.Snd.correct(state.combo);
spawnFoundBurst(diff.x, diff.y, now);
state.foundBursts.push({ x: diff.x, y: diff.y, bornAt: now, key: diff.key });
if (state.foundCount >= state.diffs.length) {
completeLevel(now);
}
}

function handleWrongMark(x, y, now) {
state.mistakes += 1;
state.combo = 0;
state.comboExpiresAt = 0;
state.timeLeftMs = Math.max(0, state.timeLeftMs - window.GameState.wrongPenaltyMs);
state.wrongMarks.push({ x: x, y: y, bornAt: now });
window.Snd.wrong();
if (state.timeLeftMs <= 0 && state.foundCount < state.diffs.length) {
triggerTimeout();
}
}

function completeLevel(now) {
state.finished = true;
var stars = window.GameState.starsForRun(state);
var prevStars = progress.stars[state.levelIndex] || 0;
if (stars > prevStars) progress.stars[state.levelIndex] = stars;
if (state.score > (progress.bestScore[state.levelIndex] || 0)) progress.bestScore[state.levelIndex] = state.score;
if (state.levelIndex + 1 < 6 && progress.unlocked < state.levelIndex + 2) progress.unlocked = state.levelIndex + 2;
window.GameState.saveProgress(progress);
window.Snd.fanfare();
window.Hud.showCompleteCard(state, stars);
}

function triggerTimeout() {
if (state.finished) return;
state.timedOut = true;
state.timeLeftMs = 0;
window.Snd.timeUp();
window.Hud.showTimeoutCard(state);
}

function useHint(now) {
if (state.paused || state.finished || state.timedOut || state.shotModeHintLock) return;
if (state.hintsLeft <= 0) return;
if (state.hintCooldownUntil > now) return;
var remaining = window.GameState.remainingDiffs(state);
if (!remaining.length) return;
var pick = remaining[Math.floor(Math.random() * remaining.length)];
state.hintsLeft -= 1;
state.score = Math.max(0, state.score - window.GameState.hintCost);
state.hintCooldownUntil = now + window.GameState.hintCooldownMs;
var center = window.GameState.quadrantCenter(pick.quadrant);
state.hintRipple = { x: center[0], y: center[1], bornAt: now, quadrant: pick.quadrant };
window.Snd.hint();
window.Hud.renderHud(state, progress);
drawBothPanels(now);
}

function togglePause() {
if (state.finished || state.timedOut) return;
state.paused = !state.paused;
window.Hud.showPauseCard(state.paused);
window.Hud.renderHud(state, progress);
drawBothPanels(performance.now());
}

function spawnFoundBurst(x, y, now) {
var colors = ['#ffd23e', '#ffb347', '#fff3da', '#ff8ac2', '#7be495'];
for (var i = 0; i < 16; i++) {
var ang = (i / 16) * Math.PI * 2 + (i % 3) * 0.2;
var speed = 60 + (i * 37) % 110;
state.particles.push({
x: x, y: y,
vx: Math.cos(ang) * speed,
vy: Math.sin(ang) * speed - 40,
bornAt: now,
lifeMs: 520 + (i * 29) % 260,
color: colors[i % colors.length],
size: 3 + (i % 4),
star: i % 3 === 0
});
}
}

function updateTimer(dtMs) {
if (state.paused || state.finished || state.timedOut || state.shotMode) return;
state.timeLeftMs -= dtMs;
var sec = Math.ceil(state.timeLeftMs / 1000);
if (sec <= 10 && sec >= 1 && sec !== state.lastTickSecond && state.timeLeftMs > 0) {
state.lastTickSecond = sec;
window.Snd.tick();
}
if (state.timeLeftMs <= 0) {
triggerTimeout();
}
}

function pruneEffects(now) {
state.wrongMarks = state.wrongMarks.filter(function (m) { return now - m.bornAt < 650; });
state.foundBursts = state.foundBursts.filter(function (b) { return now - b.bornAt < 700; });
state.particles = state.particles.filter(function (p) { return now - p.bornAt < p.lifeMs; });
if (state.hintRipple && now - state.hintRipple.bornAt > 3600) state.hintRipple = null;
if (state.combo > 0 && now > state.comboExpiresAt) state.combo = 0;
}

function drawBothPanels(now) {
drawPanel(ctxLeft, false, now);
drawPanel(ctxRight, true, now);
}

function drawPanel(ctx, isRight, now) {
var rng = window.Paint.makeRng(5000 + state.levelIndex * 131);
applySceneTransform(ctx);
ctx.clearRect(0, 0, SCENE_W, SCENE_W);
var muts = isRight ? state.mutations : {};
window.Scenes.paintScene(ctx, state.levelIndex, muts, rng);
drawFoundMarkers(ctx, now);
drawHintRipple(ctx, now);
drawWrongMarks(ctx, now);
drawParticles(ctx, now);
if (isRight) drawCrosshair(ctx);
else drawCrosshairMirrored(ctx);
}

function drawFoundMarkers(ctx, now) {
for (var i = 0; i < state.diffs.length; i++) {
var d = state.diffs[i];
if (!state.foundIds[d.key]) continue;
var burst = null;
for (var b = 0; b < state.foundBursts.length; b++) {
if (state.foundBursts[b].key === d.key) burst = state.foundBursts[b];
}
var age = burst ? (now - burst.bornAt) / 220 : 1;
var grow = burst ? Math.min(1, age) : 1;
var r1 = 30 * (0.55 + 0.45 * grow);
var r2 = 22 * (0.55 + 0.45 * grow);
ctx.save();
ctx.translate(d.x, d.y);
ctx.lineWidth = 5;
ctx.strokeStyle = 'rgba(120,72,8,0.85)';
ctx.beginPath(); ctx.arc(0, 0, r1 + 2.5, 0, Math.PI * 2); ctx.stroke();
ctx.strokeStyle = '#ffd23e';
ctx.beginPath(); ctx.arc(0, 0, r1, 0, Math.PI * 2); ctx.stroke();
ctx.strokeStyle = '#fff3da'; ctx.lineWidth = 3.4;
ctx.beginPath(); ctx.arc(0, 0, r2, 0, Math.PI * 2); ctx.stroke();
// four ticks
ctx.strokeStyle = '#ffd23e'; ctx.lineWidth = 4; ctx.lineCap = 'round';
var tickSpan = 34;
[[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(function (dir) {
ctx.beginPath();
ctx.moveTo(dir[0] * r1, dir[1] * r1);
ctx.lineTo(dir[0] * (r1 + 7), dir[1] * (r1 + 7));
ctx.stroke();
});
ctx.restore();
}
}

function drawHintRipple(ctx, now) {
if (!state.hintRipple) return;
var age = now - state.hintRipple.bornAt;
if (age < 0 || age > 3600) return;
var cx = state.hintRipple.x, cy = state.hintRipple.y;
ctx.save();
ctx.strokeStyle = 'rgba(255,210,62,0.9)';
for (var k = 0; k < 3; k++) {
var phase = ((age / 1200) + k / 3) % 1;
var r = 24 + phase * 150;
ctx.lineWidth = 4 * (1 - phase) + 1;
ctx.globalAlpha = 0.9 * (1 - phase);
ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
}
ctx.globalAlpha = 1;
ctx.fillStyle = '#ffd23e';
ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
ctx.restore();
}

function drawWrongMarks(ctx, now) {
state.wrongMarks.forEach(function (m) {
var age = (now - m.bornAt) / 650;
if (age < 0 || age >= 1) return;
var shake = Math.sin(age * 28) * 5 * (1 - age);
var alpha = 1 - Math.max(0, age - 0.65) / 0.35;
ctx.save();
ctx.translate(m.x + shake, m.y);
ctx.globalAlpha = Math.max(0, alpha);
ctx.strokeStyle = '#e8442e'; ctx.lineWidth = 6; ctx.lineCap = 'round';
ctx.beginPath();
ctx.moveTo(-13, -13); ctx.lineTo(13, 13);
ctx.moveTo(13, -13); ctx.lineTo(-13, 13);
ctx.stroke();
ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.6;
ctx.beginPath(); ctx.arc(0, 0, 21, 0, Math.PI * 2); ctx.stroke();
ctx.restore();
});
}

function drawParticles(ctx, now) {
state.particles.forEach(function (p) {
var age = (now - p.bornAt) / 1000;
var x = p.x + p.vx * age;
var y = p.y + p.vy * age + 90 * age * age;
var alpha = Math.max(0, 1 - (now - p.bornAt) / p.lifeMs);
ctx.save();
ctx.globalAlpha = alpha;
if (p.star) window.Paint.drawStar(ctx, x, y, p.size + 3, p.color);
else { ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(x, y, p.size, 0, Math.PI * 2); ctx.fill(); }
ctx.restore();
});
}

function drawOneCrosshair(ctx, onRight) {
var ch = window.Input.getCrosshair();
if (!ch.visible || ch.onRight !== onRight) return;
ctx.save();
ctx.translate(ch.x, ch.y);
ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.stroke();
ctx.strokeStyle = '#ffd23e'; ctx.lineWidth = 2;
ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.stroke();
ctx.beginPath();
ctx.moveTo(-26, 0); ctx.lineTo(-19, 0);
ctx.moveTo(19, 0); ctx.lineTo(26, 0);
ctx.moveTo(0, -26); ctx.lineTo(0, -19);
ctx.moveTo(0, 19); ctx.lineTo(0, 26);
ctx.stroke();
ctx.fillStyle = '#e8442e';
ctx.beginPath(); ctx.arc(0, 0, 3.4, 0, Math.PI * 2); ctx.fill();
ctx.restore();
}
function drawCrosshair(ctx) { drawOneCrosshair(ctx, true); }

function drawCrosshairMirrored(ctx) { drawOneCrosshair(ctx, false); }

function gameLoop(timestamp) {
requestAnimationFrame(gameLoop);
if (!elapsed.lastFrame) elapsed.lastFrame = timestamp;
var dt = Math.min(100, timestamp - elapsed.lastFrame);
elapsed.lastFrame = timestamp;
var now = performance.now();
updateTimer(dt);
// combo expiry refresh
var prevCombo = state.combo;
if (state.combo > 0 && now > state.comboExpiresAt) state.combo = 0;
pruneEffects(now);
window.Hud.renderHud(state, progress);
drawBothPanels(now);
if (prevCombo !== state.combo) window.Hud.renderHud(state, progress);
}

function applyShotPreset(name) {
var now = performance.now();
if (name === 'cover') {
startLevel(0, { shotMode: true, crosshair: { x: 190, y: 352, onRight: false, visible: true } });
state.diffs.forEach(function (d, idx) {
if (idx < 4) { state.foundIds[d.key] = true; }
});
state.foundCount = 4;
state.attempts = 5;
state.mistakes = 1;
state.score = 740;
state.combo = 3;
state.comboExpiresAt = now + 60000;
state.timeLeftMs = Math.round(state.timeLimitMs * 0.6);
state.hintCooldownUntil = now + 3500;
state.hintsLeft = 2;
state.foundBursts = state.diffs.slice(0, 4).map(function (d) { return { x: d.x, y: d.y, bornAt: now - 900, key: d.key }; });
window.Input.setCrosshair(190, 352, false, true);
} else if (name === 'harbor') {
startLevel(1, { shotMode: true, crosshair: { x: 150, y: 430, onRight: false, visible: true } });
state.diffs.forEach(function (d, idx) { if (idx < 1) state.foundIds[d.key] = true; });
state.foundCount = 1;
state.attempts = 2;
state.mistakes = 1;
state.score = 140;
state.combo = 1;
state.comboExpiresAt = now + 60000;
state.timeLeftMs = Math.round(state.timeLimitMs * 0.78);
state.hintsLeft = 3;
window.Input.setCrosshair(150, 430, false, true);
} else if (name === 'hint') {
startLevel(2, { shotMode: true });
state.diffs.forEach(function (d, idx) { if (idx < 2) state.foundIds[d.key] = true; });
state.foundCount = 2;
state.attempts = 2;
state.mistakes = 0;
state.score = 260;
state.combo = 2;
state.comboExpiresAt = now + 60000;
state.timeLeftMs = Math.round(state.timeLimitMs * 0.82);
state.hintsLeft = 2;
state.hintCooldownUntil = now + 5200;
var rem = window.GameState.remainingDiffs(state);
var target = rem[0] || state.diffs[0];
var center = window.GameState.quadrantCenter(target.quadrant);
state.hintRipple = { x: center[0], y: center[1], bornAt: now - 500, quadrant: target.quadrant };
window.Input.setCrosshair(300, 300, false, true);
} else if (name === 'complete') {
startLevel(0, { shotMode: true });
state.diffs.forEach(function (d) { state.foundIds[d.key] = true; });
state.foundCount = state.diffs.length;
state.attempts = state.diffs.length + 1;
state.mistakes = 1;
state.score = 1850;
state.combo = 0;
state.timeLeftMs = Math.round(state.timeLimitMs * 0.42);
state.foundBursts = state.diffs.map(function (d) { return { x: d.x, y: d.y, bornAt: now - 900, key: d.key }; });
progress.stars[0] = 3;
window.GameState.saveProgress(progress);
state.finished = true;
window.Hud.showCompleteCard(state, 3);
window.Input.setCrosshair(300, 300, false, false);
}
window.Hud.renderHud(state, progress);
drawBothPanels(performance.now());
}

function readShotParam() {
try {
var params = new URLSearchParams(window.location.search);
return params.get('shot');
} catch (err) { return null; }
}

function wireButtons() {
document.getElementById('hintBtn').addEventListener('click', function () {
window.Snd.unlock();
useHint(performance.now());
});
document.getElementById('pauseBtn').addEventListener('click', function () {
window.Snd.unlock(); togglePause();
});
document.getElementById('resumeBtn').addEventListener('click', function () {
window.Snd.unlock(); if (state.paused) togglePause();
});
document.getElementById('pauseRestartBtn').addEventListener('click', function () {
window.Hud.hideOverlayCards(); startLevel(state.levelIndex, { daily: state.dailyMode });
});
document.getElementById('restartBtn').addEventListener('click', function () {
window.Snd.unlock(); startLevel(state.levelIndex, { daily: state.dailyMode });
});
document.getElementById('dailyBtn').addEventListener('click', function () {
window.Snd.unlock();
var nextDaily = !state.dailyMode;
startLevel(state.levelIndex, { daily: nextDaily });
});
document.getElementById('soundBtn').addEventListener('click', function () {
var muted = !window.Snd.isMuted();
window.Snd.setMuted(muted);
progress.soundOn = !muted;
window.GameState.saveProgress(progress);
window.Hud.renderHud(state, progress);
if (!muted) window.Snd.click();
});
document.getElementById('nextLevelBtn').addEventListener('click', function () {
window.Snd.unlock();
var next = state.levelIndex + 1;
if (next > 5) next = 0;
startLevel(next, { daily: state.dailyMode });
});
document.getElementById('replayLevelBtn').addEventListener('click', function () {
startLevel(state.levelIndex, { daily: state.dailyMode });
});
document.getElementById('retryLevelBtn').addEventListener('click', function () {
startLevel(state.levelIndex, { daily: state.dailyMode });
});
document.addEventListener('pointerdown', function () { window.Snd.unlock(); }, { once: false });
}

function jumpToLevel(levelIndex) {
if (levelIndex < 0 || levelIndex > 5) return;
startLevel(levelIndex, { daily: state.dailyMode });
}
window.__twinJumpToLevel = jumpToLevel;

window.__twinGame = {
state: state,
progress: progress,
startLevel: startLevel,
markDifferenceAt: markDifferenceAt,
useHint: useHint,
togglePause: togglePause,
applyShotPreset: applyShotPreset
};

window.Input.bindInput({
onMark: function (x, y) { markDifferenceAt(x, y); },
onHint: function () { useHint(performance.now()); },
onPauseToggle: function () { togglePause(); },
onRestart: function () { startLevel(state.levelIndex, { daily: state.dailyMode }); },
onJumpToLevel: function (idx) { jumpToLevel(idx); },
isKeyboardActive: function () { return window.Input.isKeyboardActive(); }
});

wireButtons();
fitAppToWindow();

if (progress.soundOn === false) window.Snd.setMuted(true);

var shot = readShotParam();
if (shot) {
applyShotPreset(shot);
state.shotMode = true;
} else {
startLevel(0, {});
}
requestAnimationFrame(gameLoop);
})();
