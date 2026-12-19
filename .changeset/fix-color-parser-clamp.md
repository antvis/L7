---
'@antv/l7-utils': patch
---

fix(utils): clamp out-of-range channels in parseColor

`rgb(150%, 0%, 0%)` returned r = 383, `hsl(0, 150%, 50%)` returned g = -64 and
`rgba(0, 0, 0, 1.5)` returned opacity 1.5, while `rgb(-1, 0, 0)` and
`hsl(-120, 100%, 50%)` were rejected. Percent channels, saturation, lightness
and alpha are now clamped like CSS, and negative values are accepted.
