import { PbfWriter } from 'pbf';
import type { FullLayerConfig, VisualCase } from '../types';

export function createCase(): VisualCase {
  const districts = [
    {
      kind: 3,
      path: [
        [121, 212],
        [222, 190],
        [246, 230],
        [217, 290],
        [139, 278],
      ],
    },
    {
      kind: 3,
      path: [
        [277, 257],
        [361, 226],
        [385, 305],
        [329, 352],
        [263, 305],
      ],
    },
    {
      kind: 2,
      path: [
        [99, 273],
        [181, 248],
        [256, 256],
        [322, 293],
        [418, 269],
      ],
    },
    {
      kind: 2,
      path: [
        [189, 164],
        [218, 211],
        [256, 256],
        [240, 312],
        [211, 366],
      ],
    },
    ...[
      [181, 248],
      [256, 256],
      [322, 293],
      [240, 312],
    ].map((point) => ({ kind: 1, path: [point] })),
  ];
  const tile = new PbfWriter();
  tile.writeMessage(
    3,
    (features, layer) => {
      layer.writeStringField(1, 'districts');
      layer.writeVarintField(5, 512);
      layer.writeVarintField(15, 2);
      features.forEach((feature, i) =>
        layer.writeMessage(
          2,
          ({ kind, path }, writer) => {
            writer.writeVarintField(1, i + 1);
            writer.writeVarintField(3, kind);
            // MVT encodes MoveTo, LineTo and ClosePath with zigzag-encoded coordinate deltas.
            const geometry = [9, path[0][0] * 2, path[0][1] * 2];
            if (path.length > 1) {
              geometry.push(((path.length - 1) << 3) | 2);
              for (let j = 1; j < path.length; j++) {
                const dx = path[j][0] - path[j - 1][0];
                const dy = path[j][1] - path[j - 1][1];
                geometry.push((dx << 1) ^ (dx >> 31), (dy << 1) ^ (dy >> 31));
              }
            }
            if (kind === 3) geometry.push(15);
            writer.writePackedVarint(4, geometry);
          },
          feature,
        ),
      );
    },
    districts,
  );
  const data = `data:application/x-protobuf;base64,${btoa(String.fromCharCode(...tile.finish()))}#{z}/{x}/{y}`;
  const camera = { center: [0, 0] as [number, number], zoom: 0.72, bearing: 11 };
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#f2eadf' },
    layers: [
      {
        id: 'district-tiles',
        type: 'mvt',
        visible: true,
        opacity: 0.87,
        zIndex: 4,
        minVisibleZoom: 0,
        maxVisibleZoom: 9,
        data: { tiles: data, minTileZoom: 0, maxTileZoom: 0, maxCacheSize: 6 },
        sourceLayer: 'districts',
        filter: () => true,
        pickable: true,
        point: { radius: 11, fill: '#d94861' },
        line: { strokeWidth: 5, stroke: '#28417e' },
        polygon: { fill: '#24a993' },
        hover: { fill: '#ffe08a', stroke: '#ffffff' },
        selection: { fill: '#f08aa7', stroke: '#28365f' },
      } satisfies FullLayerConfig<'mvt'>,
    ],
    async afterAdd(map) {
      const center = map.project([0, 0])!;
      for (let frame = 0; frame < 120; frame++) {
        if (map.pick(center)?.properties?.sourceLayer === 'districts') return;
        await new Promise(requestAnimationFrame);
      }
      throw new Error('The districts tile did not render at the map center');
    },
  };
}
