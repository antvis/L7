import { afterEach, beforeEach, describe, expect, it, test, vi } from 'vitest';
import { Marker, type MarkerConfig } from '../../../src/component/marker';
import type { Map } from '../../../src/map';
import { setupBrowserTests } from '../../visual/utils';

type Pixel = [number, number];

class MarkerElement extends EventTarget {
  readonly children: MarkerElement[] = [];
  readonly style: Record<string, string> = {};
  readonly dataset: Record<string, string> = {};
  readonly classList = { add: vi.fn() };
  readonly setAttribute = vi.fn();
  readonly removeAttribute = vi.fn();
  readonly toggleAttribute = vi.fn();
  readonly remove = vi.fn();
  readonly clientWidth = 400;
  readonly clientHeight = 300;
  hidden = false;
  tabIndex = -1;
  private readonly capturedPointers = new Set<number>();

  append(...children: MarkerElement[]): void { this.children.push(...children); }
  replaceChildren(...children: MarkerElement[]): void { this.children.splice(0, this.children.length, ...children); }
  click(): void { this.dispatchEvent(Object.assign(new Event('click', { cancelable: true }), { detail: 0 })); }
  getBoundingClientRect() { return { left: 20, top: 10, width: 400, height: 300 }; }
  setPointerCapture(id: number): void { this.capturedPointers.add(id); }
  hasPointerCapture(id: number): boolean { return this.capturedPointers.has(id); }
  releasePointerCapture(id: number): void { this.capturedPointers.delete(id); }
}

describe('Marker unit', () => {
  beforeEach(() => {
    vi.stubGlobal('Element', MarkerElement);
    vi.stubGlobal('document', { createElement: () => new MarkerElement(), createElementNS: () => new MarkerElement() });
  });
  afterEach(() => vi.unstubAllGlobals());

  function setup(config: Omit<MarkerConfig, 'id' | 'type' | 'coordinates'> = {}) {
    const overlay = new MarkerElement();
    const resume = vi.fn();
    const project = vi.fn<(point: Pixel) => Pixel | null>(([x, y]) => [200 + x, 150 - y]);
    const unproject = vi.fn<(point: Pixel) => Pixel | null>(([x, y]) => [x - 200, 150 - y]);
    const suspendGestures = vi.fn(() => resume);
    const map = { project, unproject, suspendGestures } as unknown as Map;
    const marker = new Marker(map, overlay as unknown as HTMLElement, {
      id: 'marker', type: 'marker', coordinates: [0, 0], ...config,
    });
    const [host] = overlay.children;
    const send = (type: string, props: object = {}) => {
      const event = Object.assign(new Event(type, { cancelable: true }), {
        pointerId: 1, isPrimary: true, clientX: 220, clientY: 145, button: 0, detail: 1,
      }, props);
      host.dispatchEvent(event);
      return event.defaultPrevented;
    };
    return { marker, host, project, unproject, suspendGestures, resume, send };
  }

  it('supports pin styling and keyboard activation without taking over custom DOM', () => {
    const onClick = vi.fn();
    const { marker, host, send } = setup({ onClick });
    expect(host.style).toMatchObject({ left: '200px', top: '150px' });
    expect(host.tabIndex).toBe(0);
    expect(host.setAttribute).toHaveBeenCalledWith('role', 'button');
    expect(send('keydown', { key: 'Tab' })).toBe(false);
    expect(send('keydown', { key: 'Enter', repeat: true })).toBe(true);
    expect(onClick).not.toHaveBeenCalled();
    expect(send('keydown', { key: 'Enter' })).toBe(true);
    expect(send('keydown', { key: ' ' })).toBe(true);
    expect(onClick).toHaveBeenCalledTimes(2);

    send('pointerdown');
    expect(host.hasPointerCapture(1)).toBe(false);
    marker.update({ size: 36 });
    expect(host.children[0].setAttribute).toHaveBeenCalledWith('width', '36');
    marker.update({ color: '#157a50' });
    expect(host.children[0].children[0].setAttribute).toHaveBeenCalledWith('fill', '#157a50');
    const previousPin = host.children[0];
    marker.update({ icon: 'car' });
    expect(host.children[0]).not.toBe(previousPin);

    const element = new MarkerElement();
    marker.update({ element: element as unknown as HTMLElement });
    expect(host.children).toEqual([element]);
    expect(host.removeAttribute).toHaveBeenCalledWith('role');
    expect(send('keydown', { key: 'Enter' })).toBe(false);
    expect(onClick).toHaveBeenCalledTimes(2);
    marker.update({ element: undefined, onClick: undefined, visible: false });
    expect(host.hidden).toBe(true);
    expect(send('keydown', { key: ' ' })).toBe(false);
  });

  it('tracks only the primary drag and suppresses its pointer click, not keyboard activation', () => {
    const onClick = vi.fn();
    const onDragStart = vi.fn();
    const onDrag = vi.fn();
    const onDragEnd = vi.fn();
    const { marker, host, unproject, suspendGestures, resume, send } = setup({
      draggable: true, onClick, onDragStart, onDrag, onDragEnd,
    });

    send('pointerdown', { button: 2 });
    send('pointerdown', { isPrimary: false });
    expect(host.hasPointerCapture(1)).toBe(false);
    send('pointerdown');
    send('pointermove', { clientX: 221 });
    send('pointerup');
    expect(host.hasPointerCapture(1)).toBe(false);
    expect(suspendGestures).not.toHaveBeenCalled();
    expect(onDragEnd).not.toHaveBeenCalled();

    send('pointerdown');
    send('pointerdown', { pointerId: 2 });
    send('pointermove', { pointerId: 2, clientX: 240 });
    send('pointerup', { pointerId: 2 });
    expect(host.hasPointerCapture(1)).toBe(true);
    expect(host.hasPointerCapture(2)).toBe(false);
    expect(onDragStart).not.toHaveBeenCalled();
    expect(send('dragstart')).toBe(true);

    send('pointermove', { clientX: 240 });
    send('pointermove', { clientX: 240 });
    unproject.mockReturnValueOnce(null);
    send('pointermove', { clientX: 260 });
    expect(suspendGestures).toHaveBeenCalledOnce();
    expect(onDragStart).toHaveBeenCalledWith({ coordinates: [0, 0], originalEvent: expect.any(Event) });
    expect(onDrag).toHaveBeenCalledExactlyOnceWith({ coordinates: [20, 0], originalEvent: expect.any(Event) });
    expect(marker.options.coordinates).toEqual([20, 0]);
    send('pointerup');
    expect(onDragEnd).toHaveBeenCalledExactlyOnceWith({ coordinates: [20, 0], originalEvent: expect.any(Event), cancelled: false });
    expect(resume).toHaveBeenCalledOnce();
    expect(host.hasPointerCapture(1)).toBe(false);
    expect(send('dragstart')).toBe(false);
    expect(send('click')).toBe(true);
    expect(onClick).not.toHaveBeenCalled();
    expect(send('keydown', { key: 'Enter' })).toBe(true);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('leaves unprojectable markers hidden and ignores a stale pointer press', () => {
    const { marker, host, project, send } = setup({ draggable: true });
    project.mockReturnValueOnce(null);
    marker.refresh();
    expect(host.hidden).toBe(true);
    send('pointerdown');
    expect(host.hasPointerCapture(1)).toBe(false);
    marker.refresh();
    expect(host.hidden).toBe(false);
    project.mockReturnValueOnce(null);
    send('pointerdown');
    expect(host.hasPointerCapture(1)).toBe(false);
  });

  it('rolls back on lost capture and allows the next drag', () => {
    const onDragEnd = vi.fn();
    const { marker, host, resume, send } = setup({ draggable: true, onDragEnd });
    send('pointerdown');
    send('pointermove', { clientX: 240 });
    host.releasePointerCapture(1);
    send('lostpointercapture');
    send('pointerup');
    expect(marker.options.coordinates).toEqual([0, 0]);
    expect(onDragEnd).toHaveBeenCalledExactlyOnceWith({ coordinates: [0, 0], originalEvent: expect.any(Event), cancelled: true });
    expect(resume).toHaveBeenCalledOnce();

    send('pointerdown');
    send('pointermove', { clientY: 165 });
    send('pointerup');
    expect(marker.options.coordinates).toEqual([0, -20]);
    expect(resume).toHaveBeenCalledTimes(2);
  });

  it('releases capture when destroyed from the drag-start callback', () => {
    const onDrag = vi.fn();
    const { marker, host, resume, send } = setup({ draggable: true, onDrag, onDragStart: () => marker.destroy() });
    send('pointerdown');
    send('pointermove', { clientX: 240 });
    expect(host.remove).toHaveBeenCalledOnce();
    expect(marker.options.coordinates).toEqual([0, 0]);
    expect(host.hasPointerCapture(1)).toBe(false);
    expect(resume).toHaveBeenCalledOnce();
    expect(onDrag).not.toHaveBeenCalled();
  });
});

describe.sequential('Marker in Chromium', () => {
  const runtime = setupBrowserTests();

  test('anchors, updates and removes a DOM marker in CSS pixels', async () => {
    const page = await runtime.browser.newPage({ deviceScaleFactor: 2 });
    try {
      const map = await runtime.openMap(page, { type: 'cartesian', center: [0, 0], zoom: 0 });
      await map.evaluate(async (map) => {
        await map.addComponent({ id: 'marker', type: 'marker', coordinates: [0, 0] });
      });
      const marker = page.locator('.l7-marker');
      const container = page.locator('#map');
      const bounds = (await container.boundingBox())!;
      const pin = (await marker.boundingBox())!;
      const svg = marker.locator('.l7-marker-pin');
      expect([pin.width, pin.height]).toEqual([24, 32]);
      expect(await svg.locator('path').first().getAttribute('fill')).toBe('#1764d5');
      expect([pin.x + pin.width / 2, pin.y + pin.height]).toEqual([bounds.x + 200, bounds.y + 150]);

      const defaultGlyph = await svg.locator('path').last().getAttribute('d');
      await map.evaluate(async (map) => {
        await map.updateComponent('marker', { icon: 'car', color: '#157a50', size: 36 });
      });
      expect(await svg.locator('path').last().getAttribute('d')).not.toBe(defaultGlyph);
      expect(await svg.locator('path').first().getAttribute('fill')).toBe('#157a50');
      const styled = (await marker.boundingBox())!;
      expect([styled.width, styled.height]).toEqual([36, 48]);
      expect([styled.x + styled.width / 2, styled.y + styled.height]).toEqual([bounds.x + 200, bounds.y + 150]);

      await map.evaluate(async (map) => {
        const element = document.createElement('button');
        element.textContent = 'Pickup';
        element.addEventListener('click', () => { element.dataset.clicked = 'true'; });
        await map.updateComponent('marker', {
          element, anchor: 'top-left', offsetX: 5, offsetY: 3, coordinates: [20, 10], draggable: true,
          onClick: ({ coordinates }) => { element.dataset.coordinates = JSON.stringify(coordinates); },
        });
        map.setCenter([10, 0]);
      });
      const button = marker.getByRole('button', { name: 'Pickup' });
      expect(await svg.count()).toBe(0);
      await button.click();
      expect(await button.getAttribute('data-clicked')).toBe('true');
      expect(await button.getAttribute('data-coordinates')).toBe('[20,10]');
      await map.evaluate(async (map) => {
        await map.updateComponent('marker', { icon: 'flag', size: 50 });
      });
      expect(await button.evaluate((el) => el === document.activeElement)).toBe(true);
      expect(await svg.count()).toBe(0);
      expect(await marker.evaluate((el) => [el.style.left, el.style.top])).toEqual(['215px', '143px']);
      const custom = (await marker.boundingBox())!;
      expect([custom.x, custom.y]).toEqual([bounds.x + 215, bounds.y + 143]);

      await container.evaluate((el) => { el.style.width = '500px'; });
      await page.waitForFunction(() => document.querySelector<HTMLElement>('.l7-marker')?.style.left === '265px');
      expect(await map.evaluate((map) => map.removeComponent('marker'))).toBe(true);
      expect(await marker.count()).toBe(0);
      await map.evaluate((map) => map.destroy());
    } finally {
      await page.close();
    }
  }, 30_000);

  test('preserves the grab offset and separates mouse drag from click and map pan', async () => {
    const { page } = runtime;
    const map = await runtime.openMap(page, { type: 'cartesian', center: [0, 0], zoom: 0 });
    await map.evaluate(async (map) => {
      const { dataset } = map.getContainer();
      dataset.events = '';
      await map.addComponent({
        id: 'marker', type: 'marker', coordinates: [0, 0], offsetX: 12, offsetY: -4, draggable: true,
        onClick: () => { dataset.events += 'click '; },
        onDragStart: () => { dataset.events += 'start '; },
        onDrag: () => { dataset.events += 'drag '; },
        onDragEnd: ({ coordinates, cancelled }) => {
          dataset.events += 'end ';
          dataset.result = JSON.stringify({ coordinates, cancelled });
        },
      });
    });
    const marker = page.getByRole('button', { name: 'Map marker' });
    const container = page.locator('#map');
    const box = (await marker.boundingBox())!;
    const x = box.x + 6;
    const y = box.y + 10;
    await page.mouse.click(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 1, y);
    expect(await container.getAttribute('data-events')).toBe('click ');
    await page.mouse.move(x + 40, y + 25);
    await page.mouse.up();
    expect(await container.getAttribute('data-events')).toBe('click start drag end ');
    const { coordinates, cancelled } = JSON.parse((await container.getAttribute('data-result'))!);
    expect(coordinates[0]).toBeCloseTo(40);
    expect(coordinates[1]).toBeCloseTo(-25);
    expect(cancelled).toBe(false);
    const moved = (await marker.boundingBox())!;
    expect([moved.x, moved.y]).toEqual([box.x + 40, box.y + 25]);
    expect(await map.evaluate((map) => map.getCenter())).toEqual([0, 0]);

    // Removing a marker during a drag must let the next map gesture pan normally.
    await page.mouse.move(x + 40, y + 25);
    await page.mouse.down();
    await page.mouse.move(x + 50, y + 25);
    await map.evaluate((map) => map.removeComponent('marker'));
    await page.mouse.up();
    await page.mouse.move(60, 80);
    await page.mouse.down();
    await page.mouse.move(90, 80);
    await page.mouse.up();
    const [centerX, centerY] = await map.evaluate((map) => map.getCenter());
    expect(centerX).toBeCloseTo(-30);
    expect(centerY).toBeCloseTo(0);
    await map.evaluate((map) => map.destroy());
  }, 30_000);

  test('handles touch cancellation, off-globe drag and back-face visibility', async () => {
    const page = await runtime.browser.newPage({ hasTouch: true, isMobile: true, viewport: { width: 420, height: 350 } });
    try {
      const map = await runtime.openMap(page, { type: 'globe', center: [0, 0], zoom: -0.5 });
      await map.evaluate(async (map) => {
        const { dataset } = map.getContainer();
        await map.addComponent({
          id: 'marker', type: 'marker', coordinates: [0, 0], draggable: true,
          onDragEnd: ({ coordinates, cancelled }) => { dataset.result = JSON.stringify({ coordinates, cancelled }); },
        });
      });
      const marker = page.locator('.l7-marker');
      const container = page.locator('#map');
      const box = (await marker.boundingBox())!;
      const x = box.x + 12;
      const y = box.y + 12;
      const cdp = await page.context().newCDPSession(page);
      const touch = (type: 'touchStart' | 'touchMove' | 'touchCancel', point?: { x: number; y: number }) =>
        cdp.send('Input.dispatchTouchEvent', { type, touchPoints: point ? [point] : [] });
      await touch('touchStart', { x, y });
      await touch('touchMove', { x: x + 30, y });
      const coordinate = await map.evaluate((map) => {
        const marker = map.getComponent('marker');
        return marker?.type === 'marker' ? marker.options.coordinates : null;
      });
      expect(coordinate?.[0]).toBeGreaterThan(0);
      await touch('touchMove', { x: x + 150, y });
      expect(await map.evaluate((map) => {
        const marker = map.getComponent('marker');
        return marker?.type === 'marker' ? marker.options.coordinates : null;
      })).toEqual(coordinate);
      expect(await map.evaluate((map) => map.getCenter())).toEqual([0, 0]);
      await touch('touchCancel');
      expect(await container.getAttribute('data-result')).toBe('{"coordinates":[0,0],"cancelled":true}');

      await map.evaluate((map) => map.setCenter([180, 0]));
      expect(await marker.isHidden()).toBe(true);
      await map.evaluate((map) => map.setCenter([0, 0]));
      expect(await marker.isVisible()).toBe(true);
      await map.evaluate(async (map) => {
        await map.updateComponent('marker', { visible: false });
        map.setCenter([180, 0]);
        map.setCenter([0, 0]);
      });
      expect(await marker.isHidden()).toBe(true);
      await map.evaluate((map) => map.destroy());
      expect(await container.locator('.l7-ui').count()).toBe(0);
    } finally {
      await page.close();
    }
  }, 30_000);
});
