export const drawStyles = `
.l7-draw-button[aria-pressed='true'] { background: #e8f1ff; color: #1764d5; }
.l7-draw-icon { display: block; width: 18px; height: 18px; }
.l7-draw-helper { position: absolute; z-index: 1002; max-width: 240px; box-sizing: border-box;
  padding: 4px 7px; border-radius: 4px; background: #1f2937e6; color: #fff;
  font: 12px/1.5 system-ui, sans-serif; pointer-events: none;
  transform: translate(12px, 12px); }
.l7-draw-cursor-crosshair, .l7-draw-cursor-crosshair canvas { cursor: crosshair !important; }
.l7-draw-cursor-move, .l7-draw-cursor-move canvas { cursor: move !important; }
.l7-draw-cursor-grab, .l7-draw-cursor-grab canvas { cursor: grab !important; }
`;
