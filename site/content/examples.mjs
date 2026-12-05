// @ts-check

/** @typedef {import('./navigation.mjs').Locale} Locale */
import { additionalExamples } from './example-catalog.mjs';

export const exampleCategories = /** @type {const} */ (['basemap', 'scene', 'data', 'layer', 'component']);
/** @typedef {{
 *   id: string,
 *   category: (typeof exampleCategories)[number],
 *   size: [number, number],
 *   background: string,
 *   attribution?: string,
 *   topic?: { zh: string, en: string },
 *   copy: Record<Locale, [string, string]>,
 * }} Example */

/** @type {Example[]} */
export const exampleCatalog = [
  {
    id: 'xyz', category: 'basemap', size: [800, 466],
    background: '#121416',
    attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> · Tiles: HOT / <a href="https://www.openstreetmap.fr/" target="_blank" rel="noopener">OSM France</a>',
    copy: {
      zh: ['XYZ 栅格底图', '在纽约的街道底图上拖动和缩放，观察不同层级的瓦片加载。'],
      en: ['XYZ raster basemap', 'Pan and zoom the streets of New York to see how tiles load at different levels.'],
    },
  },
  {
    id: 'arcs', category: 'layer', size: [800, 520],
    background: '#101422',
    copy: {
      zh: ['大圆航线', '以不同颜色绘制上海与各地城市之间的测地线。'],
      en: ['Great-circle routes', 'Draw color-coded geodesic routes from Shanghai to cities around the world.'],
    },
  },
  {
    id: 'globe', category: 'scene', size: [800, 555],
    background: '#080e19',
    copy: {
      zh: ['交互式地球', '拖动球面视图，查看 Natural Earth 陆地与经纬网。'],
      en: ['Interactive globe', 'Rotate the globe to explore Natural Earth land and a geographic graticule.'],
    },
  },
  {
    id: 'geoarrow', category: 'data', size: [800, 495],
    background: '#101923',
    copy: {
      zh: ['GeoJSON 转 GeoArrow', '将 GeoJSON 转为列式数据，并按字段数值设置点的半径。'],
      en: ['GeoJSON to GeoArrow', 'Convert GeoJSON into columnar data and size points by a numeric property.'],
    },
  },
  {
    id: 'density', category: 'layer', size: [800, 476],
    background: '#101c21',
    copy: {
      zh: ['城市热力图', '用加权热力图展示样本点的空间密度。'],
      en: ['City heatmap', 'Use a weighted heatmap to show the spatial density of sample points.'],
    },
  },
  {
    id: 'floor-plan', category: 'scene', size: [800, 520],
    background: '#141928',
    copy: {
      zh: ['平面坐标系', '使用本地 XY 坐标绘制室内平面图，并添加房间标注。'],
      en: ['Planar coordinates', 'Draw an indoor floor plan with local XY coordinates and label its rooms.'],
    },
  },
  ...additionalExamples,
];

export const exampleCopy = {
  zh: {
    intro: '按类别浏览 L7 示例，打开大幅地图预览和可运行的源码。',
    filters: '示例分类',
    categories: { all: '全部', scene: '场景地图', data: '数据', basemap: '底图', layer: '图层', component: '组件' },
    back: '全部示例',
    switcher: '切换示例',
    showCode: '显示代码',
    hideCode: '隐藏代码',
    run: '运行',
    reset: '恢复原例',
    copy: '复制代码',
    copied: '代码已复制',
    manualCopy: '代码已选中，请使用快捷键复制。',
    editing: '已修改，点击「运行」查看效果。',
    loading: '正在加载地图…',
    loaded: '预览已载入',
    error: '运行失败',
  },
  en: {
    intro: 'Browse L7 examples by category and open a large map preview with runnable source code.',
    filters: 'Example categories',
    categories: { all: 'All', scene: 'Map scenes', data: 'Data', basemap: 'Basemaps', layer: 'Layers', component: 'Components' },
    back: 'All examples',
    switcher: 'Switch example',
    showCode: 'Show code',
    hideCode: 'Hide code',
    run: 'Run',
    reset: 'Restore original',
    copy: 'Copy code',
    copied: 'Code copied',
    manualCopy: 'Code selected. Use your keyboard shortcut to copy.',
    editing: 'Code changed. Select Run to preview it.',
    loading: 'Loading the map…',
    loaded: 'Preview loaded',
    error: 'Could not run the example',
  },
};
