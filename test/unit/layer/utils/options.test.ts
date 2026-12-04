import { describe, expect, it } from 'vitest';
import {
  resolveLayerId,
  resolveOpacity,
  resolvePickable,
  resolveVisible,
} from '../../../../src/layer/utils/options';

describe('layer option defaults', () => {
  it('补全通用配置默认值', () => {
    expect(resolveLayerId({}, 'point-layer')).toBe('point-layer');
    expect(resolveVisible({})).toBe(true);
    expect(resolveOpacity({})).toBe(1);
    expect(resolvePickable({ onClick: () => undefined })).toBe(true);
  });
});
