import { Map as MapLibreMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

export interface VisualCamera {
  bearing?: number;
  center: [number, number];
  pitch?: number;
  zoom: number;
}

const graticule = {
  type: 'FeatureCollection',
  features: [
    ...Array.from({ length: 15 }, (_, index) => 70 + index * 5).map((longitude) => ({
      type: 'Feature',
      geometry: { type: 'LineString', coordinates: [[longitude, 15], [longitude, 55]] },
      properties: {},
    })),
    ...Array.from({ length: 9 }, (_, index) => 15 + index * 5).map((latitude) => ({
      type: 'Feature',
      geometry: { type: 'LineString', coordinates: [[70, latitude], [140, latitude]] },
      properties: {},
    })),
  ],
};

const land = {
  type: 'Feature',
  geometry: {
    type: 'Polygon',
    coordinates: [[
      [73, 39], [80, 49], [96, 52], [112, 49], [127, 44], [134, 39],
      [130, 30], [121, 22], [108, 18], [97, 23], [87, 28], [77, 31], [73, 39],
    ]],
  },
  properties: {},
};

function createStyle() {
  return {
    version: 8,
    sources: {
      graticule: { type: 'geojson', data: graticule },
      land: { type: 'geojson', data: land },
    },
    layers: [
      { id: 'water', type: 'background', paint: { 'background-color': '#dbeafe' } },
      { id: 'land', type: 'fill', source: 'land', paint: { 'fill-color': '#f5f1e8' } },
      {
        id: 'coastline',
        type: 'line',
        source: 'land',
        paint: { 'line-color': '#94a3b8', 'line-width': 1.5 },
      },
      {
        id: 'graticule',
        type: 'line',
        source: 'graticule',
        paint: { 'line-color': '#cbd5e1', 'line-width': 0.75 },
      },
    ],
  };
}

export function createVisualBasemap(
  container: HTMLElement,
  camera: VisualCamera,
): MapLibreMap {
  const map = new MapLibreMap({
    attributionControl: false,
    bearing: camera.bearing ?? 0,
    center: camera.center,
    container,
    interactive: false,
    pitch: camera.pitch ?? 0,
    renderWorldCopies: false,
    style: createStyle(),
    zoom: camera.zoom,
  });
  map.once('idle', () => container.setAttribute('data-basemap-ready', 'true'));
  return map;
}
