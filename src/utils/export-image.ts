import type { MapLibreInstance } from '../basemap';

export interface ExportImageOptions {
  /** 默认 PNG。JPEG 使用白色填充透明区域。 */
  type?: 'image/png' | 'image/jpeg';
  /** JPEG 编码质量，范围 0–1。 */
  quality?: number;
}

/** WebGL 底图的帧缓冲可能在合成后清除，需在 render 事件内同步读取。 */
export function captureRenderFrame(
  map: MapLibreInstance,
  capture: () => void,
  signal: AbortSignal,
): Promise<void> {
  return new Promise((resolve, reject) => {
    signal.throwIfAborted();
    const cleanup = () => {
      clearTimeout(timeout);
      signal.removeEventListener('abort', abort);
      map.off('render', onRender);
    };
    const abort = () => {
      cleanup();
      reject(signal.reason);
    };
    const onRender = () => {
      cleanup();
      try {
        capture();
        resolve();
      } catch (error) {
        reject(error);
      }
    };
    const timeout = setTimeout(() => {
      cleanup();
      reject(new Error('[l7] 等待底图渲染超时'));
    }, 5000);
    map.on('render', onRender);
    signal.addEventListener('abort', abort, { once: true });
    try {
      map.triggerRepaint!();
    } catch (error) {
      cleanup();
      reject(error);
    }
  });
}

export function composeMapImage(
  output: HTMLCanvasElement,
  basemap: readonly HTMLCanvasElement[],
  overlay: HTMLCanvasElement,
  type: ExportImageOptions['type'],
): void {
  output.width = overlay.width;
  output.height = overlay.height;
  const context = output.getContext('2d')!;
  if (type === 'image/jpeg') {
    context.fillStyle = '#fff';
    context.fillRect(0, 0, output.width, output.height);
  }
  const view = overlay.getBoundingClientRect();
  const sx = output.width / view.width;
  const sy = output.height / view.height;
  for (const canvas of basemap) {
    const rect = canvas.getBoundingClientRect();
    if (!canvas.width || !canvas.height || !rect.width || !rect.height) continue;
    const style = getComputedStyle(canvas);
    if (style.visibility === 'hidden') continue;
    context.globalAlpha = Number(style.opacity);
    context.drawImage(
      canvas,
      (rect.left - view.left) * sx,
      (rect.top - view.top) * sy,
      rect.width * sx,
      rect.height * sy,
    );
  }
  context.globalAlpha = 1;
  context.drawImage(overlay, 0, 0);
}
