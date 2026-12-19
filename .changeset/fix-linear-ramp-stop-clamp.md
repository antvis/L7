---
'@antv/l7-utils': patch
---

fix(utils): clamp color stop offsets in generateLinearRamp

A linear `rampColors` position above the layer `domain` max gave a color stop
offset above 1, and `CanvasGradient.addColorStop` threw an `IndexSizeError`.
Offsets are now clamped to `[0, 1]`, as they already were at 0.
