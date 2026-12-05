export const componentStyles = `
.l7-ui { position: absolute; inset: 0; z-index: 3; overflow: hidden; pointer-events: none; }
.l7-control-host { position: absolute; width: max-content; pointer-events: auto; }
.l7-control-toolbar { display: flex; gap: 6px; }
.l7-control-group { display: flex; width: max-content; overflow: hidden;
  border: 1px solid #d5dce4; border-radius: 5px; background: #fff; }
.l7-control-host[data-direction='vertical'] :is(.l7-control-toolbar, .l7-control-group) { flex-direction: column; }
.l7-control-button { display: grid; place-items: center; box-sizing: border-box; width: 30px; height: 30px;
  padding: 0; border: 0; color: #344252; background: #fff; font: 17px/1 system-ui, sans-serif; cursor: pointer; }
.l7-control-button + .l7-control-button { border-left: 1px solid #e7ebf0; }
.l7-control-host[data-direction='vertical'] .l7-control-button + .l7-control-button {
  border-left: 0; border-top: 1px solid #e7ebf0; }
.l7-control-button:hover { background: #f1f5f9; }
.l7-control-button:active { background: #e2e8f0; }
.l7-control-button:focus-visible { outline: 2px solid #1764d5; outline-offset: -2px; }
.l7-control-button:disabled { opacity: 0.5; cursor: default; }
.l7-control-reset-icon { box-sizing: border-box; width: 13px; height: 13px; border: 1px solid currentColor;
  border-radius: 50%; background: radial-gradient(circle, currentColor 1.5px, transparent 1.5px); }
.l7-scale { position: absolute; box-sizing: border-box; border: 2px solid #344252; border-top: 0;
  background: rgba(255, 255, 255, 0.8); color: #344252; text-align: center;
  font: 12px/1.5 system-ui, sans-serif; white-space: nowrap; }
.l7-popup { position: absolute; transform: translate(-50%, -100%); pointer-events: auto;
  border: 1px solid #d5dce4; border-radius: 5px; background: #fff; color: #344252;
  font: 14px/1.5 system-ui, sans-serif; }
.l7-popup-content { padding: 10px 28px 10px 12px; }
.l7-popup-close { position: absolute; top: 2px; right: 4px; padding: 0 4px; border: 0;
  background: transparent; color: inherit; font: 20px/1 system-ui, sans-serif; cursor: pointer; }
.l7-popup-close:focus-visible { outline: 2px solid #1764d5; }
`;
