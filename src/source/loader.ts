import type { DataTable } from './table';

/** Data loader: pure function, URL / bytes → GeoArrow columnar storage. */
export type Loader<TOptions = unknown> = (
  input: string | Uint8Array,
  options?: TOptions,
) => Promise<DataTable>;
