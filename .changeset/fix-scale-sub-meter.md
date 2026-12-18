---
'@antv/l7-scene': patch
---

fix(scene): round a scale shorter than 1 meter down in the Scale control

When the scale's `maxWidth` covered less than 1 meter, `getRoundNum` rounded the length up to 1, so the metric scale showed `1 m` and its bar was drawn wider than `maxWidth`. Lengths below 1 now round down to 0.5, 0.3, 0.2, 0.1 and so on.
