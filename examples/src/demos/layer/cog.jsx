import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { markVisualReady } from '../../utils/index.ts';

const width = 1536;
const height = 1024;
const pixels = new Uint8Array(width * height * 4);
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const nx = x / width;
    const ny = y / height;
    const stormA = Math.exp(-((nx - 0.3) ** 2 * 55 + (ny - 0.42) ** 2 * 70));
    const stormB = Math.exp(-((nx - 0.62) ** 2 * 75 + (ny - 0.58) ** 2 * 90));
    const stormC = Math.exp(-((nx - 0.78) ** 2 * 120 + (ny - 0.3) ** 2 * 110));
    const band = Math.max(0, Math.sin(nx * 16 - ny * 10) * 0.18) * stormA;
    const value = Math.min(1, stormA + stormB * 0.85 + stormC * 0.75 + band);
    const offset = (y * width + x) * 4;
    if (value < 0.2) {
      pixels[offset] = 47;
      pixels[offset + 1] = 128;
      pixels[offset + 2] = 237;
    } else if (value < 0.4) {
      pixels[offset] = 24;
      pixels[offset + 1] = 198;
      pixels[offset + 2] = 212;
    } else if (value < 0.6) {
      pixels[offset] = 82;
      pixels[offset + 1] = 196;
      pixels[offset + 2] = 26;
    } else if (value < 0.8) {
      pixels[offset] = 250;
      pixels[offset + 1] = 219;
      pixels[offset + 2] = 20;
    } else {
      pixels[offset] = 245;
      pixels[offset + 1] = 34;
      pixels[offset + 2] = 45;
    }
    pixels[offset + 3] = value < 0.06 ? 0 : Math.round(150 + value * 100);
  }
}

export function CogDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      map: gaodeBasemap({
        center: [111, 31.5],
        zoom: 6.5,
        mapStyle: 'amap://styles/darkblue',
        showLabel: false,
      }),
    });
    void map.addLayer({
      id: 'demo-cog',
      type: 'cog',
      data: { bounds: [105, 26, 117, 37], width, height, pixels },
    })
      .then(() => markVisualReady(containerRef.current))
      .catch(console.error);
    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full bg-slate-950" />;
}
