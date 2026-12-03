import type { DataTable } from './table';

/** 数据加载器：纯函数，URL / bytes → GeoArrow 列存。 */
export type Loader<TOptions = unknown> = (
  input: string | Uint8Array,
  options?: TOptions,
) => Promise<DataTable>;
