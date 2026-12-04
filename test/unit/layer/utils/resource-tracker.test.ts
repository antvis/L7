import { describe, expect, it } from 'vitest';
import { ResourceTracker } from '../../../../src/layer/utils/resource-tracker';

describe('ResourceTracker', () => {
  it('按创建顺序的逆序释放资源，并支持重复销毁', () => {
    const destroyed: number[] = [];
    const tracker = new ResourceTracker();
    tracker.add({ destroy: () => destroyed.push(1) });
    tracker.add({ destroy: () => destroyed.push(2) });
    tracker.destroy();
    tracker.destroy();
    expect(destroyed).toEqual([2, 1]);
  });
});
