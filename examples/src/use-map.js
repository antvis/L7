import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';

/**
 * L7 Map 生命周期 hook：挂载时创建 Map 并批量 addLayer，卸载时销毁。
 * addLayer 在 Map 就绪前自动入队，无需等待。
 */
export function useMap(createBasemap, layerConfigs) {
  const containerRef = useRef(null);
  useEffect(() => {
    const map = new Map({ container: containerRef.current, map: createBasemap() });
    for (const config of layerConfigs) map.addLayer(config);
    return () => map.destroy();
  }, []);
  return containerRef;
}
