---
'@antv/l7-utils': patch
---

fix(utils): fill custom and quantize color ramps with whole pixels

`generateCustomRamp` stroked each color up to `t * 255` on a 256 pixel canvas,
so the last pixel (the domain max) stayed transparent and values at the top of
the domain drew nothing. `generateQuantizeRamp` ended bands between two pixels,
which blended neighbouring colors into a half-transparent pixel. Both now fill
each color over whole pixels across all 256.
