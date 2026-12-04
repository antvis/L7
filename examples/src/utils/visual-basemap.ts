import { Map as MapLibreMap } from 'maplibre-gl';

interface VisualBasemapOptions {
  bearing?: number;
  center?: [number, number];
  pitch?: number;
  zoom?: number;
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

const rivers = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: {
        type: 'LineString',
        coordinates: [[91, 31], [99, 30], [106, 30.5], [114, 30.6], [121.5, 31.3]],
      },
      properties: {},
    },
    {
      type: 'Feature',
      geometry: {
        type: 'LineString',
        coordinates: [[96, 35], [105, 36], [112, 34.5], [119, 37], [121, 38]],
      },
      properties: {},
    },
  ],
};

function createStyle() {
  return {
    version: 8,
    sources: {
      graticule: { type: 'geojson', data: graticule },
      land: { type: 'geojson', data: land },
      rivers: { type: 'geojson', data: rivers },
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
      {
        id: 'rivers',
        type: 'line',
        source: 'rivers',
        paint: { 'line-color': '#60a5fa', 'line-width': 1.5 },
      },
    ],
  };
}

export function createVisualBasemap(
  container: HTMLElement,
  options: VisualBasemapOptions,
): MapLibreMap {
  const map = new MapLibreMap({
    attributionControl: false,
    bearing: options.bearing ?? 0,
    center: options.center ?? [104, 35],
    container,
    interactive: false,
    pitch: options.pitch ?? 0,
    renderWorldCopies: false,
    style: createStyle(),
    zoom: options.zoom ?? 3,
  });
  map.once('idle', () => container.setAttribute('data-basemap-ready', 'true'));
  return map;
}
