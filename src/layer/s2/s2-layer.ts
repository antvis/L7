import { tableFromGeoJSON } from '../../source';
import { assert } from '../../utils';
import { PolygonLayer, type PolygonOptions } from '../polygon';
import { parseS2Id, s2CellRing, s2Token, type S2IdFormat } from '../utils/s2';

type S2Row = Readonly<Record<string, unknown>>;

export interface S2Options extends PolygonOptions {
  /** Column name or accessor returning one S2 cell ID per row. */
  field: string | ((row: S2Row, index: number) => unknown);
  /** String encoding, defaults to 'token' (hex). Bigints and safe integers are always numeric IDs. */
  idFormat?: S2IdFormat;
}

/** Renders precomputed S2 cells through PolygonLayer, without aggregating the input. */
export class S2Layer extends PolygonLayer {
  constructor(rows: readonly S2Row[], options: S2Options) {
    const { field, idFormat = 'token', ...style } = options;
    super(tableFromGeoJSON({
      type: 'FeatureCollection',
      features: rows.map((row, index) => {
        const value = typeof field === 'function' ? field(row, index) : row[field];
        const id = parseS2Id(value, idFormat);
        assert(id !== undefined, `Invalid S2 cell ID at row ${index}`);
        return {
          id: s2Token(id),
          geometry: { type: 'Polygon', coordinates: [s2CellRing(id)] },
          // Arrow's inferred column must have a single type and cannot store unsigned BigInts as Int64.
          properties: typeof field === 'string' ? { ...row, [field]: String(value) } : row,
        };
      }),
    }), { ...style, id: style.id ?? 's2-layer' });
  }
}
