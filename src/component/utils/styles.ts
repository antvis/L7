export const UI_PADDING = 8;

export const componentStyles = `
.l7-ui { position: absolute; inset: 0; z-index: 3; overflow: hidden; pointer-events: none; }
.l7-ui-anchor { position: absolute; top: 0; left: 0; }
.l7-ui-popup { z-index: 1; }
.l7-ui-stack { position: absolute; display: grid; z-index: 2; }
.l7-ui-top-left { top: 4px; left: 4px; justify-items: start; }
.l7-ui-top-right { top: 4px; right: 4px; justify-items: end; }
.l7-ui-bottom-left { bottom: 4px; left: 4px; justify-items: start; }
.l7-ui-bottom-right { bottom: 4px; right: 4px; justify-items: end; }
.l7-ui-content { box-sizing: border-box; width: max-content; padding: ${UI_PADDING}px; pointer-events: auto; }
.l7-ui-canvas { display: block; pointer-events: auto; }
.l7-marker-pin { display: block; box-sizing: border-box; width: 17px; height: 22px;
  border: 2px solid #fff; border-radius: 50% 50% 50% 0; background: #1764d5;
  box-shadow: 0 2px 6px #0f172a40; transform: rotate(-35deg); }
.l7-popup, .l7-ui-button, .l7-scale { color: #172539; font: 13px/1.4 system-ui, sans-serif; }
.l7-popup { position: relative; max-width: min(260px, 75vw); background: #fff;
  border-radius: 8px; box-shadow: 0 2px 8px #0f172a26; }
.l7-popup-body { padding: 12px 16px; overflow-wrap: anywhere; }
.l7-popup-closable .l7-popup-body { padding-right: 36px; }
.l7-popup[data-anchor='bottom']::after { position: absolute; top: 100%; left: calc(50% - 5px); content: '';
  border: 5px solid transparent; border-top-color: #fff; }
.l7-control-group, .l7-ui-button { box-sizing: border-box; width: 36px; border: 1px solid #cbd5e1;
  border-radius: 6px; background: #fff; }
.l7-ui-button { display: block; height: 36px; padding: 0; font-size: 21px; line-height: 1; cursor: pointer; }
.l7-ui-button:hover { background: #f1f5f9; }
.l7-ui-button:active, .l7-ui-button[aria-pressed='true'] { background: #e2e8f0; }
.l7-ui-button:focus-visible { outline: 2px solid #1764d5; outline-offset: -2px; }
.l7-ui-button:disabled { opacity: 0.5; cursor: default; }
.l7-control-group { overflow: hidden; }
.l7-control-group .l7-ui-button { width: 100%; border: 0; border-radius: 0; }
.l7-control-group .l7-ui-button + .l7-ui-button { border-top: 1px solid #e2e8f0; }
.l7-popup-close { position: absolute; top: 4px; right: 4px; width: 26px; height: 26px;
  border: 0; border-radius: 8px; }
.l7-popup-close:hover { background: #edf4fc; }
.l7-scale { box-sizing: border-box; border: 2px solid #334155; border-top: 0; background: #ffffffe6;
  text-align: center; white-space: nowrap; font-size: 11px; }
`;
