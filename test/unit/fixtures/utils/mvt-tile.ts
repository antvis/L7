import { PbfWriter } from 'pbf';

/**
 * 几何字面量约定：命令字（MoveTo/LineTo/ClosePath）按 uint32 原样写，
 * 坐标增量为 sint32，写入前需 zigzag 编码（正值 delta → 2 * delta，负值 delta → 2 * |delta| - 1）。
 */
export function makeMvtTile(options: { includeCodes?: boolean; includeOtherTypes?: boolean } = {}): Uint8Array {
  const tile = new PbfWriter();
  tile.writeMessage(3, (_, layer) => {
    layer.writeStringField(1, 'districts');
    layer.writeVarintField(5, 512);
    layer.writeVarintField(15, 2);
    if (options.includeCodes) {
      layer.writeStringField(3, 'code');
      layer.writeMessage(4, (_, value) => value.writeStringField(1, 'area-code'), undefined);
    }
    const features: [number, number, number[]][] = [
      [1, 1, [17, 200, 200, 100, 0]], // MultiPoint: (100, 100), (150, 100)
      [2, 2, [9, 400, 400, 10, 100, 0]], // LineString: (200, 200) to (250, 200)
      [3, 3, [9, 600, 600, 26, 100, 0, 0, 100, 99, 0, 15]], // Polygon: (300, 300) to (350, 350)
    ];
    if (options.includeOtherTypes) {
      features.push(
        // MultiPolygon: 两个同向环 (10, 10)-(60, 60) 与 (100, 10)-(150, 60)
        [4, 3, [9, 20, 20, 26, 100, 0, 0, 100, 99, 0, 15, 9, 180, 99, 26, 100, 0, 0, 100, 99, 0, 15]],
        // MultiLineString: type 2 含两条线，(40, 40)-(40, 90) 与 (45, 40)-(45, 90)
        [5, 2, [9, 80, 80, 10, 0, 100, 9, 10, 99, 10, 0, 100]],
        // Point: (2, 2)
        [6, 1, [9, 4, 4]],
      );
    }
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