// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { DrawControls, type DrawControlState } from '../../../../src/component/draw/controls';
import type { DrawConfig } from '../../../../src/component/draw/types';

type MutableControlState = { -readonly [Key in keyof DrawControlState]: DrawControlState[Key] };

function createControls(configPatch: Partial<DrawConfig> = {}, statePatch: Partial<DrawControlState> = {}) {
  const overlay = document.createElement('div');
  const host = document.createElement('div');
  const container = document.createElement('div');
  const config: DrawConfig = { id: 'draw', type: 'draw', ...configPatch };
  const state: MutableControlState = {
    mode: 'select', hasSelection: false, hasFeatures: false, draftCount: 0,
    canMutate: true, canUndo: false, canRedo: false, ...statePatch,
  };
  const onButton = vi.fn();
  const controls = new DrawControls(host, overlay, container, () => config, () => state, () => 2, onButton);
  return { config, container, controls, host, onButton, overlay, state };
}

describe('DrawControls', () => {
  it('places horizontal and vertical toolbars from configuration', () => {
    const horizontal = createControls({ position: 'top', offsetX: 4, offsetY: 6 });
    expect(horizontal.host.dataset.direction).toBe('horizontal');
    expect(horizontal.host.style.transform).toContain('translate(4px, 6px)');

    const vertical = createControls({ position: 'right' });
    expect(vertical.host.dataset.direction).toBe('vertical');
  });

  it('hides empty hints and clamps visible hints inside the container', () => {
    const { config, container, controls, overlay, state } = createControls({ hints: { draw: '' } }, { mode: 'line' });
    const helper = overlay.querySelector<HTMLElement>('.l7-draw-helper')!;
    Object.defineProperties(container, { clientWidth: { value: 100 }, clientHeight: { value: 80 } });
    Object.defineProperties(helper, { offsetWidth: { value: 30 }, offsetHeight: { value: 20 } });

    controls.updateHelper([90, 70]);
    expect(helper.hidden).toBe(true);

    config.hints = { draw: 'Start drawing', drawContinue: 'Continue', drawFinish: 'Finish' };
    controls.updateHelper([90, 70]);
    expect(helper.hidden).toBe(false);
    expect(helper.textContent).toBe('Start drawing');
    expect(helper.style.left).toBe('46px');
    expect(helper.style.top).toBe('36px');

    state.draftCount = 1;
    controls.updateHelper([20, 20]);
    expect(helper.textContent).toBe('Continue');
    state.draftCount = 2;
    controls.updateHelper([20, 20]);
    expect(helper.textContent).toBe('Finish');
  });

  it('updates action availability and detaches button listeners', () => {
    const { controls, host, onButton, state } = createControls({}, {
      mode: 'edit', hasSelection: true, hasFeatures: true, canUndo: true, canRedo: true,
    });
    const button = (label: string) => host.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`)!;

    expect(button('Edit').getAttribute('aria-pressed')).toBe('true');
    for (const label of ['Undo', 'Redo', 'Delete', 'Clear']) expect(button(label).disabled).toBe(false);
    button('Delete').click();
    expect(onButton).toHaveBeenCalledTimes(1);

    state.canMutate = false;
    controls.updateToolbar();
    for (const label of ['Undo', 'Redo', 'Delete', 'Clear']) expect(button(label).disabled).toBe(true);

    controls.detach();
    button('Edit').click();
    expect(onButton).toHaveBeenCalledTimes(1);
  });
});
