import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';

export function PopupDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const map = new Map({ container, map: { type: 'none', center: [121.47, 31.23], zoom: 4 } });
    let disposed = false;

    const show = async () => {
      await map.addComponent({
        id: 'location', type: 'popup', coordinates: [121.47, 31.23],
        content: '上海：点击地图移动弹窗', offsetY: -10,
      });
      if (disposed) return;
      const content = document.createElement('div');
      content.textContent = '自定义 DOM 内容';
      await map.addComponent({
        id: 'custom', type: 'popup', coordinates: [116.4, 39.9],
        content, closeButton: false,
      });
    };
    void show().catch((error) => { if (!disposed) console.error(error); });

    const onClick = (event) => {
      const rect = container.getBoundingClientRect();
      const coordinates = map.unproject([event.clientX - rect.left, event.clientY - rect.top]);
      if (coordinates && map.getComponent('location')) {
        void map.updateComponent('location', {
          coordinates, content: `坐标：${coordinates.map((value) => value.toFixed(2)).join(', ')}`, visible: true,
        });
      }
    };
    container.addEventListener('click', onClick);
    return () => {
      disposed = true;
      container.removeEventListener('click', onClick);
      map.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full" />;
}
