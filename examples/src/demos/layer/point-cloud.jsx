import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { createLayerPanel } from '../../utils';

const center = [121.4975, 31.2405];

/** A synthetic waterfront city in local east/north/up meters. */
function createCityPointCloud() {
  const positions = [];
  const colors = [];
  let seed = 42;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const riverCenter = (y) => 85 + 95 * Math.sin(y / 290);
  const add = (x, y, z, red, green, blue) => {
    positions.push(x, y, z);
    colors.push(red, green, blue);
  };

  for (let y = -540; y <= 540; y += 9) {
    for (let x = -700; x <= 700; x += 9) {
      const ground = Math.hypot(x / 760, y / 680);
      if (ground > 0.9 + 0.2 * random()) continue;
      const bank = Math.abs(x - riverCenter(y));
      if (bank < 70) continue;
      const street = Math.min(Math.abs(x % 110), Math.abs(y % 110)) < 9;
      const light = (1 - ground * 0.6) * (street ? 1.7 : 0.8);
      add(x + random() * 3, y + random() * 3, 0, 25 * light, 75 * light, 115 * light);
    }
  }

  // Trace both banks, with warm lights along two bridges.
  for (let y = -520; y <= 520; y += 5) {
    for (const side of [-1, 1]) {
      add(riverCenter(y) + side * 70, y, 2, 34, 162, 195);
    }
  }
  for (const y of [-220, 215]) {
    for (let offset = -90; offset <= 90; offset += 4) {
      for (const edge of [-8, 8]) {
        add(riverCenter(y) + offset, y + edge, 10, 245, 157, 76);
      }
    }
  }

  const tower = (
    x, y, base, height, width, depth,
  ) => {
    const east = x > riverCenter(y);
    const [red, green] = east ? [96, 69] : [31, 153];
    for (let z = base; z <= height; z += 4.5) {
      const glow = Math.min(z / 230, 1);
      const rib = Math.round((z - base) / 4.5) % 5 === 0 ? 18 : 0;
      const r = red + glow * 108;
      const g = green + glow * 54 + rib;
      const b = 215 + glow * 40;
      for (let dx = -width / 2; dx <= width / 2; dx += 4.5) {
        add(x + dx, y - depth / 2, z, r, g, b);
        add(x + dx, y + depth / 2, z, r * 0.78, g * 0.7, b * 0.86);
      }
      for (let dy = -depth / 2; dy <= depth / 2; dy += 4.5) {
        add(x - width / 2, y + dy, z, r * 0.86, g * 0.78, b * 0.91);
        add(x + width / 2, y + dy, z, r + 15, Math.min(g + 16, 255), Math.min(b + 5, 255));
      }
    }
    for (let dx = -width / 2; dx <= width / 2; dx += 4.5) {
      for (let dy = -depth / 2; dy <= depth / 2; dy += 4.5) {
        const edge = Math.abs(dx) > width / 2 - 5 || Math.abs(dy) > depth / 2 - 5;
        add(x + dx, y + dy, height, east ? 175 : 85, east ? 125 : 205, edge ? 255 : 205);
      }
    }
  };

  for (let row = -4; row <= 4; row++) {
    for (let column = -6; column <= 6; column++) {
      const x = column * 103 + (random() - 0.5) * 38;
      const y = row * 103 + (random() - 0.5) * 38;
      const bank = Math.abs(x - riverCenter(y));
      const outskirts = Math.hypot(x / 720, y / 610);
      if (bank < 117 || outskirts > 0.98 || random() < 0.12) continue;
      const height = 20 + (1 - outskirts) * 172 * random();
      tower(x, y, 2, height, 28 + random() * 32, 24 + random() * 36);
    }
  }

  tower(-145, 74, 0, 173, 74, 67);
  tower(-145, 74, 173, 258, 53, 47);
  tower(-145, 74, 258, 311, 28, 28);
  tower(295, 85, 0, 183, 64, 65);
  tower(295, 85, 183, 235, 44, 47);
  for (let z = 311; z <= 349; z += 3) add(-145, 74, z, 165, 245, 255);

  return { positions: new Float32Array(positions), colors: new Uint8Array(colors) };
}

export function PointCloudDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const zoomOffset = Math.log2(Math.min(container.clientWidth / 1100, container.clientHeight / 650));
    let canceled = false;
    let dispose;
    void gaodeBasemap({
      center,
      zoom: 16.1 + zoomOffset,
      pitch: 53,
      rotation: -29,
      viewMode: '3D',
      mapStyle: 'amap://styles/darkblue',
      showLabel: false,
      features: ['bg', 'road'],
    })(container).then((basemap) => {
      if (canceled) {
        basemap.destroy();
        return;
      }
      const map = new Map({ map: basemap });
      const data = createCityPointCloud();
      const config = { pointSize: container.clientWidth < 640 ? 1.6 : 2, lod: false };
      const panel = createLayerPanel(container, map, () => ({
        id: 'city-point-cloud',
        type: 'point-cloud',
        data,
        coordinates: center,
        pointSize: config.pointSize,
        lod: config.lod,
      }));
      panel.gui.add(config, 'pointSize', 1, 6, 0.2).name('点大小');
      panel.gui.add(config, 'lod').name('分块 LOD');

      dispose = () => {
        panel.destroy();
        map.destroy();
        basemap.destroy();
      };
    }).catch(console.error);

    return () => {
      canceled = true;
      dispose?.();
    };
  }, []);

  return <div ref={containerRef} className="h-full bg-white" />;
}
