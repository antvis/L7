import { Map as MapLibreMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { tdtStyle } from '@antv/l7';

// 生产环境请切换为自己的 Key，可通过 VITE_TDT_TOKEN 配置。
const TDT_KEY = import.meta.env.VITE_TDT_TOKEN || 'b72aa81ac2b3cae941d1eb213499e15e';

/** maplibre 底图工厂：L7 把容器递进来，SDK 加载、样式、密钥仪式全在用户侧。 */
export function maplibreBasemap(options) {
  return (container) => new MapLibreMap({ container, ...options });
}

/** Mapbox GL 与 maplibre 同族，直接复用 L7 的 MapLibreCameraProvider。 */
export function mapboxBasemap(accessToken, options) {
  return async (container) => {
    const [{ Map: MapboxMap }] = await Promise.all([
      import('mapbox-gl'),
      import('mapbox-gl/dist/mapbox-gl.css'),
    ]);
    return new MapboxMap({ container, accessToken, ...options });
  };
}

/** 天地图底图工厂（maplibre 合规栈）。 */
export function tdtBasemap(options, type = 'vector') {
  return maplibreBasemap({ style: tdtStyle(TDT_KEY, type), ...options });
}

/** 本地 XYZ / 内网 WMTS 等栅格瓦片底图。 */
export function rasterBasemap(source, options) {
  return maplibreBasemap({
    style: {
      version: 8,
      sources: {
        basemap: { ...source, type: 'raster' },
      },
      layers: [{ id: 'basemap', type: 'raster', source: 'basemap' }],
    },
    ...options,
  });
}

// 高德 dev/prod 双 key（https://console.amap.com）
// 生产环境请切换为自己的 Key 和对应的安全配置。
const amapCredentials = import.meta.env.DEV
  ? { key: '6f025e700cbacbb0bb866712d20bb35c', securityJsCode: '290ddc4b0d33be7bc9b354bc6a4ca614' }
  : { key: 'f59bcf249433f8b05caaee19f349b3d7', securityJsCode: '2653011adeb04230b3a26cc9a780a800' };

let amapPromise = null;

/** 高德 JS API 按需加载一次（L7 工厂允许返回 Promise）。 */
export function gaodeBasemap(options) {
  return async (container) => {
    amapPromise ??= new Promise((resolve, reject) => {
      window._AMapSecurityConfig = { securityJsCode: amapCredentials.securityJsCode };
      const s = document.createElement('script');
      s.src = `https://webapi.amap.com/maps?v=2.0&key=${amapCredentials.key}`;
      s.onload = () => resolve(window.AMap);
      s.onerror = () => reject(new Error('AMap JS API 加载失败'));
      document.head.appendChild(s);
    });
    const AMap = await amapPromise;
    return new AMap.Map(container, { zooms: [3, 20], ...options });
  };
}
