import { describe, expect, it } from 'vitest';
import packageJson from '../../package.json';

describe('package metadata', () => {
  it('identifies the GitHub repository for publishing provenance', () => {
    expect(packageJson.repository).toEqual({
      type: 'git',
      url: 'git+https://github.com/antvis/L7.git',
    });
  });
});
