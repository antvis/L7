import { PbfWriter } from 'pbf';

export function makeMvtTile(options: { includeCodes?: boolean } = {}): Uint8Array {
  const tile = new PbfWriter();
  tile.writeMessage(3, (_, layer) => {
    layer.writeStringField(1, 'districts');
    layer.writeVarintField(5, 512);
    layer.writeVarintField(15, 2);
    if (options.includeCodes) {
      layer.writeStringField(3, 'code');
      layer.writeMessage(4, (_, value) => value.writeStringField(1, 'area-code'), undefined);
    }
    const features = [
      [1, 1, [17, 200, 200, 100, 0]], // MultiPoint: (100, 100), (150, 100)
      [2, 2, [9, 400, 400, 10, 100, 0]], // LineString: (200, 200) to (250, 200)
      [3, 3, [9, 600, 600, 26, 100, 0, 0, 100, 99, 0, 15]], // Polygon: (300, 300) to (350, 350)
    ] as const;
    for (const [id, type, geometry] of features) {
      layer.writeMessage(2, (_, feature) => {
        feature.writeVarintField(1, id);
        if (options.includeCodes && id === 3) feature.writePackedVarint(2, [0, 0]);
        feature.writeVarintField(3, type);
        feature.writePackedVarint(4, [...geometry]);
      }, undefined);
    }
  }, undefined);
  return tile.finish();
}
