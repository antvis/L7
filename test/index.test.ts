import { describe, it, expect } from 'vitest';
import { version } from '../src/index';

describe('index', () => {
  it('exposes the package version', () => {
    expect(version).toBe('3.0.0-alpha.0');
  });
});
