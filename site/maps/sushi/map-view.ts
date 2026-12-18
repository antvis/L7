import { Map as L7Map, type Feature } from '@antv/l7';
import { collection, routeFor, stops, type Coordinates, type Stop } from './utils';

const reliefBounds: [number, number, number, number] = [59.92, 10.43886278, 148.08, 57.03634564];
const mapBounds: [[number, number], [number, number]] = [[101, 18.1], [123.5, 39.7]];
const serif = '"Songti SC", "Noto Serif CJK SC", "STSong", serif';
const accent = '#9a362d';
const jade = '#456455';
type Geography = Feature & { properties: { kind: string; zh?: string; rank?: number; appear?: number; vanish?: number } };

async function terrainInk(): Promise<Blob> {
  const image = new Image();
  image.src = '/atlas-data/terrain.webp';
  await image.decode();
  const canvas = document.createElement('canvas');
  const width = canvas.width = image.naturalWidth;
  const height = canvas.height = image.naturalHeight;
  const context = canvas.getContext('2d')!;
  context.drawImage(image, 0, 0);
  const pixels = context.getImageData(0, 0, width, height);
  // Keep the hillshade's geographic extent; turn its shadows into translucent ink.
  const { data } = pixels;
  for (let y = 0, i = 0; y < height; y++) {
    const vertical = Math.min(y, height - 1 - y) / (height * 0.07);
    for (let x = 0; x < width; x++, i += 4) {
      const edge = Math.min(1, vertical, Math.min(x, width - 1 - x) / (width * 0.07));
      const sea = Math.abs(data[i] - 230) + Math.abs(data[i + 1] - 223) + Math.abs(data[i + 2] - 209) < 5;
      const density = sea ? 0 : Math.max(0, Math.min(0.76, (234 - data[i]) / 107));
      data[i] = 44;
      data[i + 1] = 70;
      data[i + 2] = 60;
      data[i + 3] = Math.round(255 * density * edge);
    }
  }
  context.putImageData(pixels, 0, 0);
  return new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('Could not encode ink relief'))));
}

export async function createMapView(container: HTMLElement, pulse: HTMLElement, onStop: (stop: Stop) => void) {
  let active: Stop | undefined;
  let tilted = false;
  const map = new L7Map({
    container,
    map: {
      type: 'none', center: [112, 29], zoom: 4, backgroundColor: '#dfe9e2', wrapLongitude: false,
      dragRotate: false, touchZoomRotate: false, touchPitch: false,
    },
    tooltip: ({ layer, properties }) => layer.id === 'stops' ? `${properties?.name} · ${properties?.modern}` : null,
    onClick: ({ pickInfo }) => {
      if (pickInfo?.layer.id !== 'stops') return;
      const stop = stops.find(({ id }) => id === pickInfo.properties?.id);
      if (stop) onStop(stop);
    },
  });
  const physical = fetch('/atlas-data/physical.geojson').then(async (response) => {
    if (!response.ok) throw new Error(`Geography request failed (${response.status})`);
    return (await response.json() as { features: Geography[] }).features;
  });
  let geographic: Geography[];
  let terrain: Blob;
  try {
    [, geographic, terrain] = await Promise.all([map.ready, physical, terrainInk()]);
    await map.addLayer({ id: 'land', type: 'polygon', data: '/world-land.geojson', fill: '#f0eddf', stroke: '#bacbbf', strokeWidth: 0.6 });
    const url = URL.createObjectURL(terrain);
    try {
      await map.addLayer({ id: 'terrain', type: 'bitmap', image: url, bounds: reliefBounds });
    } finally {
      URL.revokeObjectURL(url);
    }
    const water = geographic.filter(({ properties }) => (properties.appear ?? -Infinity) <= 1082 && (properties.vanish ?? Infinity) > 1082);
    await map.addLayer({ id: 'water', type: 'polygon', data: collection(water.filter(({ properties }) => properties.kind === 'lake')), fill: '#a6c2b4' });
    await map.addLayer({
      id: 'rivers', type: 'line', data: collection(water.filter(({ properties }) => properties.kind === 'river')),
      stroke: '#799e90', strokeWidth: ({ properties }) => properties?.rank === 1 ? 1.5 : 0.65, opacity: 0.83,
    });
    const names = water.filter(({ properties }) => ['秦岭', '南岭', '长 江', '黄 河', '洞庭', '太湖'].includes(properties.zh ?? ''));
    await map.addLayer({
      id: 'terrain-labels', type: 'text', data: collection(names), text: { field: 'zh' },
      fontFamily: serif, fontSize: 12, fill: '#657e70', haloColor: '#f0eee0', collision: true,
    });
    const routeDash: [number, number] = [6, 5];
    await map.addLayer({
      id: 'route-halo', type: 'line', data: collection([]), stroke: '#fffaec',
      strokeWidth: ({ properties }) => properties?.traveled ? 6.2 : 4.2,
      strokeDasharray: ({ properties }) => properties?.traveled ? null : routeDash,
    });
    await map.addLayer({
      id: 'route', type: 'line', data: collection([]), stroke: ({ properties }) => properties?.traveled ? '#344765' : '#a45451',
      strokeWidth: ({ properties }) => properties?.traveled ? 3.1 : 2.3,
      strokeDasharray: ({ properties }) => properties?.traveled ? null : routeDash,
    });
    await map.addLayer({
      id: 'leg-halo', type: 'line', data: collection([]), stroke: '#fff3d9', strokeWidth: 7, strokeLinecap: 'round',
    });
    await map.addLayer({
      id: 'leg', type: 'line', data: collection([]), stroke: '#b22f21', strokeWidth: 4.2, strokeLinecap: 'round',
    });
    await map.addLayer({
      id: 'stops', type: 'point', data: collection([]), pickable: true,
      radius: { field: 'radius' }, fill: { field: 'color' }, stroke: '#fbf6e9', strokeWidth: 1.2,
      hover: { fill: accent },
    });
    await map.addLayer({
      id: 'labels', type: 'text', data: collection([]), text: { field: 'name' }, fontFamily: serif,
      fontWeight: '600', fontSize: { field: 'size' }, fill: { field: 'label' }, haloColor: '#f8f5e8',
      offset: ({ properties }) => properties?.current ? [0, 16] : [0, -12], collision: true, collisionPriority: { field: 'priority' },
    });
  } catch (error) {
    map.destroy();
    throw error;
  }

  function positionPulse() {
    const pixel = active && map.project(active.coordinates);
    if (!pixel || pixel[0] < 0 || pixel[1] < 0 || pixel[0] > container.clientWidth || pixel[1] > container.clientHeight) {
      pulse.hidden = true;
      return;
    }
    pulse.hidden = false;
    [pulse.style.left, pulse.style.top] = pixel.map((value) => `${value}px`);
  }

  map.subscribeView(positionPulse);
  let pending: { year: number; stop?: Stop } | undefined;
  let drawing = false;
  async function show(year: number, stop?: Stop) {
    pending = { year, stop };
    if (drawing) return;
    drawing = true;
    try {
      while (pending) {
        const request = pending;
        pending = undefined;
        const { seen, route, leg } = routeFor(request.year, request.stop);
        const visited = new Set(seen.map(({ stop: item }) => item.id));
        active = request.stop;
        const markers: Feature[] = stops.map((point) => {
          const current = point.id === active?.id;
          const arrived = visited.has(point.id);
          return {
            type: 'Feature', geometry: { type: 'Point', coordinates: point.coordinates },
            properties: {
              ...point, current, radius: current ? 7 : arrived ? 4.2 : 3.2,
              color: current ? accent : arrived ? jade : '#86998c',
              label: current ? accent : arrived ? '#263d32' : '#5d7466',
              size: current ? 17 : 13, priority: current ? 3 : arrived ? 2 : 1,
            },
          };
        });
        const routeData = collection(route);
        const legData = collection(leg);
        const points = collection(markers);
        await Promise.all([
          map.setData('route-halo', routeData), map.setData('route', routeData),
          map.setData('leg-halo', legData), map.setData('leg', legData),
          map.setData('stops', points), map.setData('labels', points),
        ]);
        positionPulse();
      }
    } finally {
      drawing = false;
    }
  }

  const viewPitch = () => tilted ? (container.clientWidth < 520 ? 17 : 22) : 0;
  function fit() {
    map.fitBounds(mapBounds, { padding: container.clientWidth < 520 ? 40 : 60 });
    if (tilted) map.setPitch(viewPitch());
  }

  fit();
  return {
    fit,
    show,
    project: (point: Coordinates) => map.project(point),
    onView: (callback: () => void) => map.subscribeView(callback),
    revealStops: (...targets: Stop[]) => {
      if (targets.some(({ coordinates }) => {
        const point = map.project(coordinates);
        return !point || point[0] < 25 || point[0] > container.clientWidth - 25 || point[1] < 56 || point[1] > container.clientHeight - 27;
      })) fit();
    },
    tilt: (enabled: boolean) => {
      tilted = enabled;
      map.setPitch(viewPitch());
    },
    zoom: (amount: number) => map.setZoom(Math.min(8, Math.max(2, map.getZoom() + amount))),
  };
}
