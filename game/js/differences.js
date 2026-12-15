(function () {
'use strict';

var MARK_RADIUS = 34;

var CATALOG = [

{ level: 0, key: 'market-lantern-a', x: 190, y: 352, quadrant: 0, apply: function (m) { m.lanternA = true; } },
{ level: 0, key: 'market-lantern-color', x: 70, y: 438, quadrant: 0, apply: function (m) { m.lanternColorA = '#3ec6e0'; } },
{ level: 0, key: 'market-sign-a', x: 98, y: 379, quadrant: 0, apply: function (m) { m.signGlyphA = '♦'; } },
{ level: 0, key: 'market-moon', x: 522, y: 72, quadrant: 1, apply: function (m) { m.moonHidden = true; } },
{ level: 0, key: 'market-lantern-right', x: 530, y: 438, quadrant: 1, apply: function (m) { m.lanternColorB = '#7be495'; } },
{ level: 0, key: 'market-fan', x: 540, y: 516, quadrant: 3, apply: function (m) { m.fanHidden = true; } },
{ level: 0, key: 'market-basket', x: 215, y: 532, quadrant: 2, apply: function (m) { m.basketFruit = '#c2437a'; } },
{ level: 0, key: 'market-sign-b', x: 294, y: 379, quadrant: 2, apply: function (m) { m.signGlyphB = '☀'; } },
{ level: 0, key: 'market-lantern-b', x: 182, y: 428, quadrant: 2, apply: function (m) { m.lanternB = true; } },
{ level: 0, key: 'market-lantern-size', x: 398, y: 428, quadrant: 3, apply: function (m) { m.lanternBig = true; } },

{ level: 1, key: 'harbor-lamp', x: 528, y: 266, quadrant: 1, apply: function (m) { m.lampOff = true; } },
{ level: 1, key: 'harbor-flag', x: 156, y: 368, quadrant: 0, apply: function (m) { m.flagColor = '#3ec6e0'; } },
{ level: 1, key: 'harbor-sail', x: 370, y: 438, quadrant: 2, apply: function (m) { m.sailColor = '#ff9a8a'; } },
{ level: 1, key: 'harbor-boat-c', x: 452, y: 488, quadrant: 3, apply: function (m) { m.boatCHidden = true; } },
{ level: 1, key: 'harbor-gull', x: 410, y: 130, quadrant: 1, apply: function (m) { m.gullHidden = true; } },
{ level: 1, key: 'harbor-buoy', x: 288, y: 540, quadrant: 2, apply: function (m) { m.buoyColor = '#ffd23e'; } },
{ level: 1, key: 'harbor-barrel', x: 42, y: 499, quadrant: 2, apply: function (m) { m.barrelColor = '#b8452e'; } },
{ level: 1, key: 'harbor-gull-shift', x: 202, y: 128, quadrant: 0, apply: function (m) { m.gullShift = true; } },
{ level: 1, key: 'harbor-buoy-extra', x: 545, y: 522, quadrant: 3, apply: function (m) { m.buoyExtraHidden = true; } },
{ level: 1, key: 'harbor-sun-refl', x: 300, y: 440, quadrant: 2, subtle: true, apply: function (m) { m.sunReflFlip = true; } },

{ level: 2, key: 'green-can', x: 196, y: 480, quadrant: 2, apply: function (m) { m.canColor = '#2e8f4e'; } },
{ level: 2, key: 'green-hanging', x: 330, y: 120, quadrant: 1, apply: function (m) { m.hangingHidden = true; } },
{ level: 2, key: 'green-butterfly', x: 150, y: 238, quadrant: 0, apply: function (m) { m.butterflyColor = '#c2437a'; } },
{ level: 2, key: 'green-shelf-pot', x: 528, y: 340, quadrant: 3, apply: function (m) { m.shelfPotColor = '#ffd23e'; } },
{ level: 2, key: 'green-shelf-missing', x: 392, y: 340, quadrant: 1, apply: function (m) { m.shelfPotHidden = true; } },
{ level: 2, key: 'green-orchid', x: 322, y: 398, quadrant: 1, apply: function (m) { m.orchidColor = '#ffd23e'; } },
{ level: 2, key: 'green-floor-pot', x: 176, y: 554, quadrant: 2, apply: function (m) { m.floorPotHidden = true; } },
{ level: 2, key: 'green-floor-color', x: 520, y: 550, quadrant: 3, apply: function (m) { m.floorPotColor = '#b85c38'; } },
{ level: 2, key: 'green-bench-shadow', x: 301, y: 524, quadrant: 2, subtle: true, apply: function (m) { m.benchShadowFlip = true; } },
{ level: 2, key: 'green-can-b', x: 430, y: 484, quadrant: 3, apply: function (m) { m.canColor2 = '#e07b2a'; } },
{ level: 2, key: 'green-shelf-pot2', x: 52, y: 340, quadrant: 0, apply: function (m) { m.shelfPotColor0 = '#7be495'; } },

{ level: 3, key: 'station-window', x: 118, y: 414, quadrant: 0, apply: function (m) { m.windowOff = true; } },
{ level: 3, key: 'station-snowman', x: 120, y: 524, quadrant: 2, apply: function (m) { m.snowmanHidden = true; } },
{ level: 3, key: 'station-signal', x: 547, y: 369, quadrant: 3, apply: function (m) { m.signalGreenOff = true; } },
{ level: 3, key: 'station-lamp', x: 452, y: 412, quadrant: 3, apply: function (m) { m.lampOff = true; } },
{ level: 3, key: 'station-loco-num', x: 291, y: 456, quadrant: 2, apply: function (m) { m.locoNumber = '9'; } },
{ level: 3, key: 'station-sign', x: 116, y: 363, quadrant: 0, apply: function (m) { m.stationSign = 'NORTH'; } },
{ level: 3, key: 'station-headlamp', x: 224, y: 456, quadrant: 2, apply: function (m) { m.headlampOff = true; } },
{ level: 3, key: 'station-bird', x: 150, y: 253, quadrant: 0, apply: function (m) { m.birdHidden = true; } },
{ level: 3, key: 'station-lamp-shadow', x: 238, y: 412, quadrant: 2, subtle: true, apply: function (m) { m.lampOff2 = true; } },
{ level: 3, key: 'station-signal-red', x: 547, y: 352, quadrant: 3, apply: function (m) { m.signalRedOff = true; } },
{ level: 3, key: 'station-window2', x: 60, y: 414, quadrant: 0, apply: function (m) { m.windowOff0 = true; } },

{ level: 4, key: 'lib-clock', x: 300, y: 424, quadrant: 2, apply: function (m) { m.clockHands = true; } },
{ level: 4, key: 'lib-globe', x: 378, y: 420, quadrant: 3, apply: function (m) { m.globeOcean = '#4a6fd8'; } },
{ level: 4, key: 'lib-mug', x: 340, y: 439, quadrant: 2, apply: function (m) { m.mugColor = '#31528f'; } },
{ level: 4, key: 'lib-lamp-shade', x: 237, y: 422, quadrant: 2, apply: function (m) { m.lampShade = '#b8452e'; } },
{ level: 4, key: 'lib-book-lean', x: 116, y: 372, quadrant: 0, apply: function (m) { m.bookLean = true; } },
{ level: 4, key: 'lib-stack-book', x: 577, y: 363, quadrant: 1, apply: function (m) { m.stackBookHidden = true; } },
{ level: 4, key: 'lib-floor-lamp', x: 52, y: 440, quadrant: 2, apply: function (m) { m.floorLampHidden = true; } },
{ level: 4, key: 'lib-picture', x: 228, y: 258, quadrant: 0, apply: function (m) { m.pictureHidden = true; } },
{ level: 4, key: 'lib-lamp-off', x: 556, y: 434, quadrant: 3, apply: function (m) { m.floorLampOff = true; } },
{ level: 4, key: 'lib-rug-ring', x: 430, y: 566, quadrant: 3, subtle: true, apply: function (m) { m.rugRingOff = true; } },
{ level: 4, key: 'lib-moon', x: 336, y: 72, quadrant: 1, apply: function (m) { m.libMoonHidden = true; } },
{ level: 4, key: 'lib-sconce', x: 300, y: 232, quadrant: 1, apply: function (m) { m.sconceHidden = true; } },

{ level: 5, key: 'desert-star', x: 300, y: 120, quadrant: 1, apply: function (m) { m.starHidden = true; } },
{ level: 5, key: 'desert-shooting', x: 148, y: 86, quadrant: 0, apply: function (m) { m.shootHidden = true; } },
{ level: 5, key: 'desert-cactus', x: 516, y: 432, quadrant: 3, apply: function (m) { m.cactusHidden = true; } },
{ level: 5, key: 'desert-slit', x: 308, y: 268, quadrant: 1, apply: function (m) { m.slitMoved = true; } },
{ level: 5, key: 'desert-scope', x: 266, y: 232, quadrant: 0, apply: function (m) { m.scopeTilted = true; } },
{ level: 5, key: 'desert-window', x: 238, y: 352, quadrant: 2, apply: function (m) { m.domeWindowOff = true; } },
{ level: 5, key: 'desert-beacon', x: 396, y: 308, quadrant: 1, apply: function (m) { m.beaconOff = true; } },
{ level: 5, key: 'desert-flag', x: 232, y: 459, quadrant: 2, apply: function (m) { m.flagColor = '#e8442e'; } },
{ level: 5, key: 'desert-dish', x: 430, y: 424, quadrant: 3, apply: function (m) { m.dishHidden = true; } },
{ level: 5, key: 'desert-star-extra', x: 470, y: 90, quadrant: 1, apply: function (m) { m.starExtraHidden = true; } },
{ level: 5, key: 'desert-shadow', x: 300, y: 416, quadrant: 2, subtle: true, apply: function (m) { m.domeShadowFlip = true; } },
{ level: 5, key: 'desert-mesa', x: 105, y: 310, quadrant: 0, apply: function (m) { m.mesaHidden = true; } }
];

function poolForLevel(levelIndex) {
return CATALOG.filter(function (entry) { return entry.level === levelIndex; });
}

function seededShuffle(items, rng) {
var arr = items.slice();
for (var i = arr.length - 1; i > 0; i--) {
var j = Math.floor(rng() * (i + 1));
var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
}
return arr;
}

function buildMutations(diffs) {
var mut = {};
diffs.forEach(function (d) { d.apply(mut); });
return mut;
}

function dailySeedString() {
var now = new Date();
return now.getUTCFullYear() + '-' + (now.getUTCMonth() + 1) + '-' + now.getUTCDate();
}

function hashSeedString(text) {
var h = 2166136261 >>> 0;
for (var i = 0; i < text.length; i++) {
h ^= text.charCodeAt(i);
h = Math.imul(h, 16777619);
}
return h >>> 0;
}

function pickDifferences(levelIndex, count, rng) {
var rawPool = poolForLevel(levelIndex);
var seenPool = {};
var pool = rawPool.filter(function (d) {
var k = d.x + ',' + d.y;
if (seenPool[k]) return false;
seenPool[k] = true;
return true;
});
if (count >= pool.length) return pool.slice(0, count);
var shuffled = seededShuffle(pool, rng);
var picked = shuffled.slice(0, count);
// guarantee for harder levels: at least one subtle entry when available
if (levelIndex >= 4) {
var hasSubtle = picked.some(function (d) { return d.subtle; });
if (!hasSubtle) {
var subtle = shuffled.filter(function (d) { return d.subtle; })[0];
if (subtle) picked[picked.length - 1] = subtle;
}
}
// de-duplicate near-identical targets occupying the same spot
var seenSpots = {};
var unique = [];
picked.forEach(function (d) {
var spotKey = d.x + ',' + d.y;
if (seenSpots[spotKey]) return;
seenSpots[spotKey] = true;
unique.push(d);
});
// top back up from the shuffled remainder if dedupe shrank the list
if (unique.length < count) {
shuffled.forEach(function (d) {
if (unique.length >= count) return;
if (unique.indexOf(d) !== -1) return;
var spotKey = d.x + ',' + d.y;
if (seenSpots[spotKey]) return;
seenSpots[spotKey] = true;
unique.push(d);
});
}
return unique;
}

var LEVELS = [
{ name: 'Night Market', index: 0, diffCount: 10, timeLimit: 150 },
{ name: 'Harbor Dawn', index: 1, diffCount: 10, timeLimit: 150 },
{ name: 'Greenhouse', index: 2, diffCount: 11, timeLimit: 165 },
{ name: 'Mountain Station', index: 3, diffCount: 11, timeLimit: 165 },
{ name: 'Old Library', index: 4, diffCount: 12, timeLimit: 180 },
{ name: 'Desert Observatory', index: 5, diffCount: 12, timeLimit: 180 }
];

window.Diffs = {
catalog: CATALOG,
levels: LEVELS,
markRadius: MARK_RADIUS,
poolForLevel: poolForLevel,
pickDifferences: pickDifferences,
buildMutations: buildMutations,
dailySeedString: dailySeedString,
hashSeedString: hashSeedString,
seededShuffle: seededShuffle
};
})();
