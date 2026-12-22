export const componentStyles = `
.l7-ui { position: absolute; inset: 0; z-index: 1001; overflow: hidden; pointer-events: none; }
.l7-control-host { position: absolute; width: max-content; pointer-events: auto; }
.l7-control-toolbar { display: flex; gap: 6px; }
.l7-control-group, .l7-popup { border: 1px solid #d5dce4; border-radius: 5px; background: #fff; }
.l7-control-group { display: flex; width: max-content; overflow: hidden; }
.l7-control-host[data-direction='vertical'] :is(.l7-control-toolbar, .l7-control-group) { flex-direction: column; }
.l7-control-button { display: grid; place-items: center; box-sizing: border-box; min-width: 30px; height: 30px;
  padding: 0 6px; border: 0; color: #344252; background: #fff; font: 13px/1 system-ui, sans-serif;
  white-space: nowrap; cursor: pointer; }
.l7-control-button + .l7-control-button { border-left: 1px solid #e7ebf0; }
.l7-control-host[data-direction='vertical'] .l7-control-button + .l7-control-button {
  border-left: 0; border-top: 1px solid #e7ebf0; }
.l7-control-button:hover { background: #f1f5f9; }
.l7-control-button:active { background: #e2e8f0; }
.l7-control-button:focus-visible { outline: 2px solid #1764d5; outline-offset: -2px; }
.l7-control-button:disabled { opacity: 0.5; cursor: default; }
.l7-draw-button[aria-pressed='true'] { background: #e8f1ff; color: #1764d5; }
.l7-draw-icon { display: block; width: 18px; height: 18px; }
.l7-draw-helper { position: absolute; z-index: 1002; max-width: 240px; box-sizing: border-box;
  padding: 4px 7px; border-radius: 4px; background: #1f2937e6; color: #fff;
  font: 12px/1.5 system-ui, sans-serif; pointer-events: none;
  transform: translate(12px, 12px); }
.l7-draw-cursor-crosshair, .l7-draw-cursor-crosshair canvas { cursor: crosshair !important; }
.l7-draw-cursor-move, .l7-draw-cursor-move canvas { cursor: move !important; }
.l7-draw-cursor-grab, .l7-draw-cursor-grab canvas { cursor: grab !important; }
.l7-control-reset-icon { box-sizing: border-box; width: 13px; height: 13px; border: 1px solid currentColor;
  border-radius: 50%; background: radial-gradient(circle, currentColor 1.5px, transparent 1.5px); }
.l7-scale { position: absolute; box-sizing: border-box; width: var(--l7-scale-length); border: 1px solid currentColor;
  --l7-scale-background: rgba(255, 255, 255, 0.88);
  background: var(--l7-scale-background); color: #344252; text-align: center;
  font: 11px/14px system-ui, sans-serif; white-space: nowrap; }
.l7-scale[data-side='top'] { border-bottom: 0; }
.l7-scale[data-side='bottom'] { border-top: 0; }
.l7-scale:is([data-side='left'], [data-side='right']):not([hidden]) { display: grid; align-items: center;
  width: max-content; height: var(--l7-scale-length); border: 0; background: transparent; }
.l7-scale:is([data-side='left'], [data-side='right'])::before { content: ''; position: absolute;
  inset-block: 0; box-sizing: border-box; width: 6px; border: 1px solid currentColor; }
.l7-scale[data-side='left'] { padding-left: 8px; }
.l7-scale[data-side='left']::before { left: 0; border-right: 0; }
.l7-scale[data-side='right'] { padding-right: 8px; }
.l7-scale[data-side='right']::before { right: 0; border-left: 0; }
.l7-scale:is([data-side='left'], [data-side='right']) .l7-scale-label {
  writing-mode: vertical-rl; text-orientation: sideways;
  padding: 3px 0; border-radius: 2px; background: var(--l7-scale-background); }
.l7-scale[data-side='left'] .l7-scale-label { transform: rotate(180deg); }
.l7-popup { position: absolute; transform: translate(-50%, calc(-100% - 5px)); pointer-events: auto;
  align-items: flex-start; gap: 6px; padding: 5px 7px; color: #344252;
  font: 13px/24px system-ui, sans-serif; }
.l7-popup:not([hidden]) { display: flex; }
.l7-popup::after { content: ''; position: absolute; bottom: -4px; left: 50%; box-sizing: border-box;
  width: 8px; height: 8px; transform: translateX(-50%) rotate(45deg); pointer-events: none;
  border: solid #d5dce4; border-width: 0 1px 1px 0; background: #fff; }
.l7-popup-close { flex: none; width: 24px; height: 24px; padding: 0; border: 0; border-radius: 3px;
  background: transparent; color: #6b7280; font: 14px/1 system-ui, sans-serif; cursor: pointer; }
.l7-popup-close:hover { background: #f1f5f9; }
.l7-popup-close:focus-visible { outline: 2px solid #1764d5; }
.l7-control-host, .l7-popup, .l7-scale { z-index: 1; }
.l7-attribution { position: absolute; display: flex; align-items: center; gap: 6px; width: max-content;
  max-width: 60%; padding: 4px 8px; border-radius: 6px; background: rgba(255, 255, 255, 0.8);
  color: #333; font-size: 12px; box-shadow: 0 1px 4px rgba(15, 23, 42, 0.2); pointer-events: auto; }
.l7-attribution:not([open]) { padding: 0; border-radius: 50%; gap: 0; }
.l7-attribution-toggle { display: grid; place-items: center; width: 20px; height: 20px; padding: 0; border: 0;
  background: none; cursor: pointer; }
.l7-attribution[open] .l7-attribution-toggle { border-radius: 50%; background: rgba(0, 0, 0, 0.05); }
.l7-attribution-toggle:focus-visible { outline: 2px solid #0096ff; outline-offset: 1px; }
.l7-attribution-item { color: inherit; text-decoration: none; }
a.l7-attribution-item:hover { color: #000; text-decoration: underline; }
.l7-attribution-item + .l7-attribution-item::before { content: '|'; margin: 0 4px; color: rgba(0, 0, 0, 0.2); }
.l7-attribution:not([open]) .l7-attribution-item { display: none; }
.l7-marker { position: absolute; width: max-content; pointer-events: auto;
  transform: translate(var(--l7-anchor-x, -50%), var(--l7-anchor-y, -50%)); }
.l7-marker[data-anchor$='left'] { --l7-anchor-x: 0%; }
.l7-marker[data-anchor$='right'] { --l7-anchor-x: -100%; }
.l7-marker[data-anchor^='top'] { --l7-anchor-y: 0%; }
.l7-marker[data-anchor^='bottom'] { --l7-anchor-y: -100%; }
.l7-marker[data-clickable] { cursor: pointer; }
.l7-marker[data-draggable] { cursor: grab; touch-action: none; user-select: none; }
.l7-marker[data-dragging] { cursor: grabbing; }
.l7-marker:focus-visible { outline: 2px solid #1764d5; outline-offset: 2px; }
.l7-marker-pin { display: block; pointer-events: none; }
`;
