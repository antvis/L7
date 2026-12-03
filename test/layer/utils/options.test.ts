import { describe, expect, it } from 'vitest';
import {
  integerOption,
  nonEmptyStringOption,
  resolveLayerId,
  resolveOpacity,
  resolvePickable,
  resolveVisible,
} from '../../../src/layer/utils/options';

describe('layer option validation', () => {
  it('规范化合法通用配置', () => {
    expect(resolveLayerId({}, 'point-layer')).toBe('point-layer');
    expect(resolveVisible({})).toBe(true);
    expect(resolveOpacity({})).toBe(1);
    expect(resolvePickable({ onClick: () => undefined })).toBe(true);
  });

  it('动态 JSON 的非法基础类型给出确定错误', () => {
    expect(() => resolveLayerId({ id: 1 } as never, 'fallback')).toThrow('非空字符串');
    expect(() => resolveVisible({ visible: 'false' } as never)).toThrow('布尔值');
    expect(() => resolvePickable({ pickable: 'true' } as never)).toThrow('布尔值');
    expect(() => resolvePickable({ onHover: 'callback' } as never)).toThrow('函数');
  });

  it('严格校验整数和非空字符串', () => {
    expect(integerOption('minPoints', 2, 2)).toBe(2);
    expect(() => integerOption('minPoints', 1.5, 2)).toThrow('整数');
    expect(() => nonEmptyStringOption('iconUrl', ' ')).toThrow('非空字符串');
  });
});
