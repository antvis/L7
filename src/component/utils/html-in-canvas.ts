export type UIRendering = 'auto' | 'html';

type HTMLCanvas = HTMLCanvasElement & { requestPaint?: () => void; content?: string };
type HTMLContext = CanvasRenderingContext2D & {
  drawElementImage?: (element: Element, x: number, y: number, width: number, height: number) => void;
};

export function mountHTML(host: HTMLElement, element: HTMLElement, mode: UIRendering): (() => void) | undefined {
  const content = document.createElement('div');
  content.className = 'l7-ui-content';
  content.append(element);
  if (mode === 'html') {
    host.append(content);
    return;
  }

  const canvas: HTMLCanvas = document.createElement('canvas');
  const context: HTMLContext | null = canvas.getContext('2d');
  const draw = context?.drawElementImage;
  if (!context || !draw || !canvas.requestPaint) {
    host.append(content);
    return;
  }

  canvas.className = 'l7-ui-canvas';
  if ('content' in canvas) {
    canvas.setAttribute('content', 'drawable');
    content.setAttribute('drawable', '');
  } else {
    canvas.setAttribute('layoutsubtree', '');
  }
  canvas.append(content);
  host.append(canvas);

  const resize = () => {
    const { offsetWidth: width, offsetHeight: height } = content;
    if (!width || !height) return;
    const dpr = window.devicePixelRatio || 1;
    const pixelWidth = Math.round(width * dpr);
    const pixelHeight = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    canvas.requestPaint!();
  };
  const observer = new ResizeObserver(resize);
  const stop = () => {
    observer.disconnect();
    window.removeEventListener('resize', resize);
    canvas.removeEventListener('paint', paint);
  };
  const paint = () => {
    if (!content.offsetWidth || !content.offsetHeight) return;
    try {
      context.clearRect(0, 0, canvas.width, canvas.height);
      draw.call(context, content, 0, 0, canvas.width, canvas.height);
    } catch {
      stop();
      canvas.replaceWith(content);
    }
  };
  canvas.addEventListener('paint', paint);
  observer.observe(content);
  window.addEventListener('resize', resize);
  resize();
  return stop;
}
