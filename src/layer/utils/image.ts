/** Loads an image as HTMLImageElement (for texture upload); crossOrigin keeps cross-origin images uploadable. */
export function loadImage(url: string, signal?: AbortSignal): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const cleanup = (): void => {
      img.onload = null;
      img.onerror = null;
      signal?.removeEventListener('abort', abort);
    };
    const abort = (): void => {
      cleanup();
      img.src = '';
      reject(new DOMException('Image load canceled', 'AbortError'));
    };
    if (signal?.aborted) {
      abort();
      return;
    }
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      cleanup();
      resolve(img);
    };
    img.onerror = () => {
      cleanup();
      reject(new Error(`[l7] Image load failed: ${url}`));
    };
    signal?.addEventListener('abort', abort, { once: true });
    img.src = url;
  });
}
