export class MockImage {
  static latest: MockImage;
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;
  crossOrigin = '';
  src = '';
  width = 2;
  height = 2;

  constructor() {
    MockImage.latest = this;
  }
}
