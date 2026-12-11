import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FrameScheduler } from '../../../src/runtime';

describe('FrameScheduler', () => {
  const requestFrame = vi.fn<typeof requestAnimationFrame>();
  const cancelFrame = vi.fn<typeof cancelAnimationFrame>();

  beforeEach(() => {
    let nextId = 0;
    requestFrame.mockReset().mockImplementation(() => ++nextId);
    cancelFrame.mockReset();
    vi.stubGlobal('requestAnimationFrame', requestFrame);
    vi.stubGlobal('cancelAnimationFrame', cancelFrame);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('合并同一帧内的重复失效请求', () => {
    const render = vi.fn();
    const scheduler = new FrameScheduler(render);

    scheduler.invalidate();
    scheduler.invalidate();

    expect(requestFrame).toHaveBeenCalledTimes(1);
    requestFrame.mock.calls[0][0](0);
    expect(render).toHaveBeenCalledTimes(1);
  });

  it('渲染期间再次失效会调度下一帧', () => {
    const render = vi.fn();
    const scheduler = new FrameScheduler(() => {
      render();
      scheduler.invalidate();
    });

    scheduler.invalidate();
    requestFrame.mock.calls[0][0](0);

    expect(render).toHaveBeenCalledTimes(1);
    expect(requestFrame).toHaveBeenCalledTimes(2);
  });

  it('同步渲染会取消待执行帧', () => {
    const render = vi.fn();
    const scheduler = new FrameScheduler(render);

    scheduler.invalidate();
    scheduler.renderNow();

    expect(cancelFrame).toHaveBeenCalledWith(1);
    expect(render).toHaveBeenCalledTimes(1);
  });

  it('销毁后取消帧且不再调度', () => {
    const render = vi.fn();
    const scheduler = new FrameScheduler(render);

    scheduler.invalidate();
    scheduler.destroy();
    scheduler.invalidate();
    scheduler.renderNow();

    expect(cancelFrame).toHaveBeenCalledWith(1);
    expect(requestFrame).toHaveBeenCalledTimes(1);
    expect(render).not.toHaveBeenCalled();
  });
});
