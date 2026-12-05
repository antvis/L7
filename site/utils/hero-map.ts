import { Map, type FeatureCollection } from '@antv/l7';
import { cities, routes } from '../content';

const routeData: FeatureCollection = {
  type: 'FeatureCollection',
  features: routes.map(([start, end]) => ({
    geometry: { type: 'LineString', coordinates: [cities[start], cities[end]] },
  })),
};

const cityData: FeatureCollection = {
  type: 'FeatureCollection',
  features: cities.map((coordinates) => ({
    geometry: { type: 'Point', coordinates },
  })),
};

function getZoom(container: HTMLElement): number {
  const { clientWidth: width, clientHeight: height } = container;
  const worldWidth = Math.min(Math.max(width * 0.95, 620), height * 2.1);
  return Math.log2(worldWidth / 512);
}

export async function mountHeroMap(container: HTMLElement): Promise<void> {
  const map = new Map({
    container,
    map: { type: 'none', center: [5, 22], zoom: getZoom(container), wrapLongitude: false },
  });

  try {
    await map.addLayer({
      id: 'hero-land',
      type: 'polygon',
      data: '/world-land.geojson',
      getFillColor: '#28292a',
    });
    await map.addLayer({
      id: 'hero-routes',
      type: 'arc',
      data: routeData,
      getColor: '#86cabb',
      getWidth: 1.1,
      opacity: 0.63,
    });
    await map.addLayer({
      id: 'hero-cities',
      type: 'point',
      data: cityData,
      getFillColor: '#c1f2e4',
      getRadius: 2.7,
    });
    await map.addComponent({
      id: 'hero-control',
      type: 'control',
      position: 'bottom-right',
      offsetX: -20,
      offsetY: -20,
      buttons: ['zoom-in', 'zoom-out', 'reset-view'],
    });
    await map.addComponent({
      id: 'hero-scale',
      type: 'scale',
      position: 'bottom-left',
      offsetX: 20,
      offsetY: -20,
    });
  } catch (error) {
    map.destroy();
    throw error;
  }

  // Map navigation normally handles the wheel itself. Keep scrolling the page over the hero.
  const scrollPage = (event: WheelEvent) => event.stopImmediatePropagation();
  container.addEventListener('wheel', scrollPage, { capture: true, passive: true });
  container.style.touchAction = 'pan-y pinch-zoom';
  const observer = new ResizeObserver(() => map.setZoom(getZoom(container)));
  observer.observe(container);
  window.addEventListener('pagehide', (event) => {
    if (event.persisted) return;
    container.removeEventListener('wheel', scrollPage, true);
    observer.disconnect();
    map.destroy();
  });
}
