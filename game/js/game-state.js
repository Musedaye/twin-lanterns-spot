(function () {
'use strict';

var STORAGE_KEY = 'twinLanternsProgressV1';
var HINT_COST = 150;
var WRONG_PENALTY_SECONDS = 5;
var HINT_COOLDOWN_MS = 8000;
var HINTS_PER_LEVEL = 3;
var COMBO_WINDOW_MS = 6000;

function defaultProgress() {
return { stars: [0, 0, 0, 0, 0, 0], bestScore: [0, 0, 0, 0, 0, 0], unlocked: 1, soundOn: true };
}

function loadProgress() {
try {
var raw = localStorage.getItem(STORAGE_KEY);
if (!raw) return defaultProgress();
var parsed = JSON.parse(raw);
var base = defaultProgress();
if (parsed && typeof parsed === 'object') {
if (Array.isArray(parsed.stars)) base.stars = parsed.stars.slice(0, 6).map(function (v) { return Math.max(0, Math.min(3, v | 0)); });
while (base.stars.length < 6) base.stars.push(0);
if (Array.isArray(parsed.bestScore)) base.bestScore = parsed.bestScore.slice(0, 6).map(function (v) { return Math.max(0, v | 0); });
while (base.bestScore.length < 6) base.bestScore.push(0);
if (typeof parsed.unlocked === 'number') base.unlocked = Math.max(1, Math.min(6, parsed.unlocked | 0));
if (typeof parsed.soundOn === 'boolean') base.soundOn = parsed.soundOn;
}
return base;
} catch (err) {
return defaultProgress();
}
}

function saveProgress(progress) {
try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (err) {  }
}

function createState() {
return {
levelIndex: 0,
diffs: [],
mutations: {},
foundIds: {},
foundCount: 0,
score: 0,
combo: 0,
comboExpiresAt: 0,
mistakes: 0,
attempts: 0,
timeLeftMs: 150000,
timeLimitMs: 150000,
hintsLeft: HINTS_PER_LEVEL,
hintCooldownUntil: 0,
hintRipple: null,
paused: false,
finished: false,
timedOut: false,
dailyMode: false,
shotMode: false,
seedLabel: '',
particles: [],
wrongMarks: [],
foundBursts: [],
lastTickSecond: -1,
startedAt: 0
};
}

function findNearestUnfound(state, x, y) {
var best = null, bestDist = Infinity;
for (var i = 0; i < state.diffs.length; i++) {
var d = state.diffs[i];
if (state.foundIds[d.key]) continue;
var dx = d.x - x, dy = d.y - y;
var dist = Math.sqrt(dx * dx + dy * dy);
if (dist < bestDist) { bestDist = dist; best = d; }
}
return { diff: best, distance: bestDist };
}

function remainingDiffs(state) {
return state.diffs.filter(function (d) { return !state.foundIds[d.key]; });
}

function accuracyOf(state) {
if (state.attempts === 0) return 1;
return state.foundCount / state.attempts;
}

function starsForRun(state) {
var acc = accuracyOf(state);
var timeFrac = state.timeLimitMs > 0 ? state.timeLeftMs / state.timeLimitMs : 0;
if (acc >= 0.95 && timeFrac >= 0.2) return 3;
if (acc >= 0.75) return 2;
return 1;
}

function scoreForFind(state, nowMs) {
if (nowMs > state.comboExpiresAt) state.combo = 0;
state.combo += 1;
state.comboExpiresAt = nowMs + COMBO_WINDOW_MS;
var base = 100;
var comboBonus = Math.min(state.combo - 1, 7) * 25;
var points = base + comboBonus;
state.score += points;
return points;
}

function quadrantCenter(quadrant) {
var centers = [[150, 150], [450, 150], [150, 450], [450, 450]];
return centers[quadrant] || centers[0];
}

window.GameState = {
storageKey: STORAGE_KEY,
hintCost: HINT_COST,
wrongPenaltyMs: WRONG_PENALTY_SECONDS * 1000,
hintCooldownMs: HINT_COOLDOWN_MS,
hintsPerLevel: HINTS_PER_LEVEL,
comboWindowMs: COMBO_WINDOW_MS,
loadProgress: loadProgress,
saveProgress: saveProgress,
createState: createState,
findNearestUnfound: findNearestUnfound,
remainingDiffs: remainingDiffs,
accuracyOf: accuracyOf,
starsForRun: starsForRun,
scoreForFind: scoreForFind,
quadrantCenter: quadrantCenter
};
})();
