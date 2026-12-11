import { Map as MapLibreMap, type StyleSpecification } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [109, 32] as [number, number], zoom: 3.2, pitch: 32, bearing: -16 };
  const style: StyleSpecification = {
    version: 8,
    sources: {
      land: {
        type: 'geojson',
        data: {
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [73, 39],
                [80, 49],
                [96, 52],
                [112, 49],
                [127, 44],
                [134, 39],
                [130, 30],
                [121, 22],
                [108, 18],
                [97, 23],
                [87, 28],
                [77, 31],
                [73, 39],
              ],
            ],
          },
          properties: {},
        },
      },
      graticule: {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: [
            ...Array.from({ length: 15 }, (_, i) => {
              const longitude = 70 + i * 5;
              return {
                type: 'Feature' as const,
                geometry: {
                  type: 'LineString' as const,
                  coordinates: [
                    [longitude, 15],
                    [longitude, 55],
                  ],
                },
                properties: {},
              };
            }),
            ...Array.from({ length: 9 }, (_, i) => {
              const latitude = 15 + i * 5;
              return {
                type: 'Feature' as const,
                geometry: {
                  type: 'LineString' as const,
                  coordinates: [
                    [70, latitude],
                    [140, latitude],
                  ],
                },
                properties: {},
              };
            }),
          ],
        },
      },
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

  return {
    camera,
    layers: [],
    async map(container) {
      const map = new MapLibreMap({
        ...camera,
        container,
        style,
        attributionControl: false,
        interactive: false,
        renderWorldCopies: false,
      });
      await new Promise<void>((resolve) => map.once('idle', () => resolve()));
      container.setAttribute('data-basemap-ready', 'true');
      return map;
    },
  };
}
