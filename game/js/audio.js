(function () {
'use strict';
var ctx = null;
var master = null;
var muted = false;

function ensureContext() {
if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
var AC = window.AudioContext || window.webkitAudioContext;
if (!AC) return null;
ctx = new AC();
master = ctx.createGain();
master.gain.value = 0.5;
master.connect(ctx.destination);
return ctx;
}

function tone(freq, startOffset, dur, type, vol, glideTo) {
if (muted || !ensureContext()) return;
var t0 = ctx.currentTime + startOffset;
var osc = ctx.createOscillator();
var g = ctx.createGain();
osc.type = type || 'sine';
osc.frequency.setValueAtTime(freq, t0);
if (glideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, glideTo), t0 + dur);
g.gain.setValueAtTime(0.0001, t0);
g.gain.exponentialRampToValueAtTime(vol || 0.25, t0 + 0.015);
g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
osc.connect(g); g.connect(master);
osc.start(t0); osc.stop(t0 + dur + 0.05);
}

var LADDER = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];

function playCorrectChime(combo) {
var step = Math.min(Math.max((combo || 1) - 1, 0), LADDER.length - 1);
var base = LADDER[step];
tone(base, 0, 0.34, 'sine', 0.30);
tone(base * 2, 0.02, 0.26, 'triangle', 0.14);
tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
tone(base * 3, 0.04, 0.18, 'sine', 0.05);
}

function playWrongBuzz() {
tone(150, 0, 0.22, 'sawtooth', 0.16, 72);
tone(96, 0.02, 0.2, 'square', 0.07, 60);
}

function playHintShimmer() {
tone(880, 0, 0.3, 'sine', 0.14);
tone(1318.5, 0.09, 0.34, 'sine', 0.11);
tone(1760, 0.18, 0.3, 'triangle', 0.06);
}

function playLevelCompleteFanfare() {
var seq = [523.25, 659.25, 783.99, 1046.5, 1318.5];
for (var i = 0; i < seq.length; i++) {
tone(seq[i], i * 0.11, 0.42, 'triangle', 0.22);
tone(seq[i] * 2, i * 0.11, 0.3, 'sine', 0.07);
}
}

function playTimeUpTone() {
tone(392, 0, 0.25, 'square', 0.12);
tone(311, 0.22, 0.25, 'square', 0.12);
tone(233, 0.44, 0.45, 'square', 0.12);
}

function playUiClick() { tone(660, 0, 0.09, 'triangle', 0.12); }

function playTickSecond() { tone(1174.7, 0, 0.06, 'sine', 0.08); }

window.Snd = {
unlock: ensureContext,
setMuted: function (value) { muted = !!value; },
isMuted: function () { return muted; },
correct: playCorrectChime,
wrong: playWrongBuzz,
hint: playHintShimmer,
fanfare: playLevelCompleteFanfare,
timeUp: playTimeUpTone,
click: playUiClick,
tick: playTickSecond
};
})();
