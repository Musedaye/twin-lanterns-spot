(function () {
'use strict';

var canvasLeft = null;
var canvasRight = null;
var crosshair = { x: 190, y: 352, visible: false, onRight: false };
var hoverPoint = null;

function sceneCoordsFromEvent(canvas, ev) {
var rect = canvas.getBoundingClientRect();
var cssX = ev.clientX - rect.left;
var cssY = ev.clientY - rect.top;
return {
x: cssX / rect.width * 600,
y: cssY / rect.height * 600
};
}

function bindInput(handlers) {
canvasLeft = document.getElementById('canvasLeft');
canvasRight = document.getElementById('canvasRight');

function handleCanvasClick(canvas, onRight) {
canvas.addEventListener('click', function (ev) {
var pt = sceneCoordsFromEvent(canvas, ev);
crosshair.x = pt.x; crosshair.y = pt.y; crosshair.onRight = onRight; crosshair.visible = true;
handlers.onMark(pt.x, pt.y);
});
canvas.addEventListener('mousemove', function (ev) {
var pt = sceneCoordsFromEvent(canvas, ev);
hoverPoint = { x: pt.x, y: pt.y, onRight: onRight };
if (!crosshair.visible || handlers.isKeyboardActive()) {
crosshair.x = pt.x; crosshair.y = pt.y; crosshair.onRight = onRight;
}
});
canvas.addEventListener('mouseenter', function (ev) {
var pt = sceneCoordsFromEvent(canvas, ev);
hoverPoint = { x: pt.x, y: pt.y, onRight: onRight };
});
canvas.addEventListener('mouseleave', function () { hoverPoint = null; });
}

handleCanvasClick(canvasLeft, false);
handleCanvasClick(canvasRight, true);

document.addEventListener('keydown', function (ev) {
var key = ev.key;
var step = ev.shiftKey ? 28 : 13;
var handled = true;
if (key === 'ArrowLeft') { moveCrosshair(-step, 0); }
else if (key === 'ArrowRight') { moveCrosshair(step, 0); }
else if (key === 'ArrowUp') { moveCrosshair(0, -step); }
else if (key === 'ArrowDown') { moveCrosshair(0, step); }
else if (key === 'Tab') {
crosshair.onRight = !crosshair.onRight;
crosshair.visible = true;
} else if (key === 'Enter' || key === ' ') {
if (document.activeElement && document.activeElement.tagName === 'BUTTON' && (key === 'Enter' || key === ' ')) {
handled = false;
} else {
crosshair.visible = true;
handlers.onMark(crosshair.x, crosshair.y);
}
} else if (key === 'h' || key === 'H') { handlers.onHint(); }
else if (key === 'p' || key === 'P') { handlers.onPauseToggle(); }
else if (key === 'r' || key === 'R') { handlers.onRestart(); }
else if (key >= '1' && key <= '6') { handlers.onJumpToLevel(parseInt(key, 10) - 1); }
else { handled = false; }
if (handled) ev.preventDefault();
});
}

var keyboardActiveUntil = 0;

function moveCrosshair(dx, dy) {
crosshair.visible = true;
crosshair.x = Math.max(0, Math.min(600, crosshair.x + dx));
crosshair.y = Math.max(0, Math.min(600, crosshair.y + dy));
keyboardActiveUntil = performance.now() + 4000;
}

function setCrosshair(x, y, onRight, visible) {
crosshair.x = x; crosshair.y = y;
crosshair.onRight = !!onRight;
crosshair.visible = visible !== false;
if (visible) keyboardActiveUntil = performance.now() + 4000;
}

window.Input = {
bindInput: bindInput,
getCrosshair: function () { return crosshair; },
setCrosshair: setCrosshair,
isKeyboardActive: function () { return performance.now() < keyboardActiveUntil; },
sceneCoordsFromEvent: sceneCoordsFromEvent,
moveCrosshair: moveCrosshair
};
})();
