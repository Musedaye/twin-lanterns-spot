(function () {
'use strict';

function el(id) { return document.getElementById(id); }

function formatTimeMs(ms) {
var totalSec = Math.max(0, Math.ceil(ms / 1000));
var m = Math.floor(totalSec / 60);
var s = totalSec % 60;
return m + ':' + (s < 10 ? '0' : '') + s;
}

function renderHud(state, progress) {
var level = window.Diffs.levels[state.levelIndex];
el('levelName').textContent = level.name;
el('levelSub').textContent = 'Level ' + (state.levelIndex + 1) + ' of 6' + (state.dailyMode ? ' · Daily' : '');
var left = state.diffs.length - state.foundCount;
el('leftCount').textContent = String(left);
el('scoreVal').textContent = String(state.score);
var badge = el('comboBadge');
if (state.combo >= 2 && !state.paused) {
badge.textContent = 'COMBO ×' + state.combo;
badge.classList.remove('hidden');
} else {
badge.classList.add('hidden');
}
var frac = state.timeLimitMs > 0 ? Math.max(0, Math.min(1, state.timeLeftMs / state.timeLimitMs)) : 0;
var bar = el('timerBar');
bar.style.width = (frac * 100).toFixed(1) + '%';
bar.className = frac < 0.2 ? 'danger' : (frac < 0.65 ? 'amber' : '');
el('timeText').textContent = formatTimeMs(state.timeLeftMs);
// progress dots
var dotsWrap = el('progressDots');
if (dotsWrap.children.length !== state.diffs.length) {
dotsWrap.innerHTML = '';
for (var i = 0; i < state.diffs.length; i++) {
var dot = document.createElement('span');
dot.className = 'progressDot';
dotsWrap.appendChild(dot);
}
}
for (var d = 0; d < dotsWrap.children.length; d++) {
var isFound = d < state.foundCount;
dotsWrap.children[d].className = 'progressDot' + (isFound ? ' found' : '');
}
// hint button state
var hintBtn = el('hintBtn');
var now = performance.now();
var cooling = state.hintCooldownUntil > now;
el('hintCount').textContent = '×' + state.hintsLeft;
var ring = el('hintRing');
var readyFrac = 1;
if (state.hintCooldownUntil > now) {
var total = window.GameState.hintCooldownMs;
readyFrac = 1 - Math.min(1, (state.hintCooldownUntil - now) / total);
}
ring.style.strokeDashoffset = String((1 - readyFrac) * 100.5);
hintBtn.classList.toggle('cooling', cooling);
hintBtn.classList.toggle('spent', state.hintsLeft <= 0);
// level badges
var badgesWrap = el('levelBadges');
if (!badgesWrap.children.length) {
for (var b = 0; b < 6; b++) {
var btn = document.createElement('button');
btn.type = 'button';
btn.className = 'levelBadge';
btn.dataset.level = String(b);
btn.innerHTML = '<span class="badgeNum">' + (b + 1) + '</span><span class="badgeStars"></span>';
btn.addEventListener('click', function (ev) {
var idx = parseInt(ev.currentTarget.dataset.level, 10);
if (window.__twinJumpToLevel) window.__twinJumpToLevel(idx);
});
badgesWrap.appendChild(btn);
}
}
for (var bb = 0; bb < badgesWrap.children.length; bb++) {
var badgeBtn = badgesWrap.children[bb];
badgeBtn.classList.toggle('activeLevel', bb === state.levelIndex);
var stars = progress.stars[bb] || 0;
var starText = '';
for (var s2 = 0; s2 < 3; s2++) starText += '<span' + (s2 < stars ? ' class="litStar"' : '') + '>★</span>';
badgeBtn.children[1].innerHTML = starText;
}
// daily button
el('dailyBtn').classList.toggle('activeDaily', !!state.dailyMode);
el('soundBtn').textContent = window.Snd && window.Snd.isMuted() ? '♪̸' : '♪';
el('pauseBtn').textContent = state.paused ? '▶' : '❚❚';
}

function popComboBadge() {
var badge = el('comboBadge');
badge.classList.remove('pop');
void badge.offsetWidth;
badge.classList.add('pop');
}

function showCompleteCard(state, stars) {
el('statTime').textContent = formatTimeMs(state.timeLeftMs);
el('statAccuracy').textContent = Math.round(window.GameState.accuracyOf(state) * 100) + '%';
el('statMistakes').textContent = String(state.mistakes);
el('statScore').textContent = String(state.score);
var starEls = document.querySelectorAll('#starRow .starBig');
starEls.forEach(function (node, idx) {
node.classList.toggle('earned', idx < stars);
});
el('completeTitle').textContent = window.Diffs.levels[state.levelIndex].name + ' Mapped!';
el('nextLevelBtn').textContent = state.levelIndex >= 5 ? 'Play Again ↺' : 'Next Level →';
el('completeCard').classList.remove('hidden');
}

function hideOverlayCards() {
el('completeCard').classList.add('hidden');
el('timeoutCard').classList.add('hidden');
el('pauseCard').classList.add('hidden');
}

function showTimeoutCard(state) {
var left = state.diffs.length - state.foundCount;
el('timeoutText').textContent = left + ' difference' + (left === 1 ? '' : 's') + ' still hiding in ' + window.Diffs.levels[state.levelIndex].name + ' — take another look.';
el('timeoutCard').classList.remove('hidden');
}

function showPauseCard(show) {
el('pauseCard').classList.toggle('hidden', !show);
}

window.Hud = {
renderHud: renderHud,
popComboBadge: popComboBadge,
showCompleteCard: showCompleteCard,
hideOverlayCards: hideOverlayCards,
showTimeoutCard: showTimeoutCard,
showPauseCard: showPauseCard,
formatTimeMs: formatTimeMs
};
})();
