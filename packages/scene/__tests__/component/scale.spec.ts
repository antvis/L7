import { TestScene } from '@antv/l7-test-utils';
import Scale from '../../src/component/control/scale';

describe('scale', () => {
  const scene = TestScene();

  it('life cycle', () => {
    const scale = new Scale();
    scene.addControl(scale);

    const container = scale.getContainer();
    expect(container.parentElement).toBeInstanceOf(HTMLElement);

    expect(
      /\d+\s?km/i.test(
        container.querySelector('.l7-control-scale-line')?.innerHTML.toLowerCase() ?? '',
      ),
    ).toEqual(true);

    scale.setOptions({
      metric: false,
      imperial: true,
    });

    expect(
      /\d+\s?mi/i.test(
        container.querySelector('.l7-control-scale-line')?.innerHTML.toLowerCase() ?? '',
      ),
    ).toEqual(true);

    scene.removeControl(scale);
    expect(container.parentElement).not.toBeInstanceOf(HTMLElement);
  });

  it('rounds a scale shorter than 1 meter down', () => {
    const scale = new Scale({ maxWidth: 100, metric: true, imperial: true });
    // updateScales is called directly, so the maps service only has to answer resetScaleLines
    (scale as any).mapsService = {
      on() {},
      off() {},
      getSize: () => [100, 100],
      containerToLngLat: () => ({ lng: 0, lat: 0 }),
    };
    const container = document.createElement('div');
    (scale as any).resetScaleLines(container);
    const [metric, imperial] = Array.from(
      container.querySelectorAll<HTMLElement>('.l7-control-scale-line'),
    );

    scale.updateScales(0.35);
    expect(metric.innerHTML).toEqual('0.3 m');
    expect(metric.style.width).toEqual('86px');
    // 0.35 m is 1.15 ft
    expect(imperial.innerHTML).toEqual('1 ft');

    scale.updateScales(0.1);
    expect(metric.innerHTML).toEqual('0.1 m');
    expect(metric.style.width).toEqual('100px');
    // 0.1 m is 0.33 ft
    expect(imperial.innerHTML).toEqual('0.3 ft');
    expect(imperial.style.width).toEqual('91px');

    scale.updateScales(1234);
    expect(metric.innerHTML).toEqual('1 km');
  });
});
