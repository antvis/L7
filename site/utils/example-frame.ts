const mapLibreModule = `
  const assets = 'https://registry.npmmirror.com/maplibre-gl/5.6.1/files/dist/';
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = assets + 'maplibre-gl.css';
  document.head.append(stylesheet);

  const script = document.createElement('script');
  script.src = assets + 'maplibre-gl.js';
  await new Promise((resolve, reject) => {
    script.onload = resolve;
    script.onerror = () => reject(new Error('Could not load MapLibre GL JS.'));
    document.head.append(script);
  });

  export class Map extends window.maplibregl.Map {
    constructor(options) {
      // Keep source attributions without adding the default MapLibre credit.
      super({ attributionControl: { compact: true, customAttribution: [] }, ...options });
    }
  }
`;

// Public browser registration from the L7 2.x site.
const amapLoader = `
  async function loadAMap() {
    const key = 'f59bcf249433f8b05caaee19f349b3d7';
    const securityJsCode = '2653011adeb04230b3a26cc9a780a800';
    window._AMapSecurityConfig = { securityJsCode };

    const script = document.createElement('script');
    script.src = 'https://webapi.amap.com/maps?v=2.0&key=' + key;
    await new Promise((resolve, reject) => {
      const fail = () => reject(new Error('Could not load AMap JS API.'));
      script.onload = () => window.AMap?.Map ? resolve() : fail();
      script.onerror = fail;
      document.head.append(script);
    });
  }
`;

export async function getAMapRunnerUrl(origin: string): Promise<URL | undefined> {
  const url = new URL('/example-runner.html', origin);
  if (url.hostname === '127.0.0.1') {
    const response = await fetch(new URL('/example-runner-url', origin));
    if (!response.ok) return;
    const runner = new URL(await response.text());
    if (runner.hostname === url.hostname && runner.origin !== origin) return runner;
    return;
  }
  // A trailing DNS dot serves the same static files on a different browser origin.
  if (url.hostname.endsWith('.')) return;
  url.hostname += '.';
  if (url.origin !== origin) return url;
}

export function createExampleDocument(
  source: string,
  engineSource: string,
  run: number,
  { background, attribution, requiresAMap, locale, assets = {}, analysisSource }: {
    background: string;
    analysisSource?: string;
    attribution?: string;
    requiresAMap?: boolean;
    locale: 'en' | 'zh';
    assets?: Record<string, string>;
  },
): string {
  const scriptString = (value: string) => JSON.stringify(value).replaceAll('<', '\\u003c');

  return `<!doctype html>
<html lang="${locale === 'zh' ? 'zh-CN' : 'en'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    body { margin: 0; background: ${background}; }
    #map { height: 100dvh; }
    .credits { position: fixed; z-index: 4; bottom: 0; right: 0; padding: 2px 6px;
      background: #161616d9; color: #ddd; font: 11px system-ui, sans-serif; }
    .credits a { color: inherit; }
  </style>
</head>
<body>
  <div id="map"></div>
  ${attribution ? `<div class="credits">${attribution}</div>` : ''}
  <script>
    (async () => {
      const notify = (status, message = '') => parent.postMessage(
        { type: 'l7-example', run: ${run}, status, message }, '*'
      );
      let failed = false;
      const reportError = (message) => {
        failed = true;
        notify('error', String(message));
      };
      addEventListener('error', (event) => {
        // Some basemap SDKs emit opaque cross-origin errors while the map continues rendering.
        if (event instanceof ErrorEvent && event.message === 'Script error.' && !event.filename) return;
        if (event.message || event.target instanceof HTMLScriptElement) {
          reportError(event.message || 'Unable to load the example script.');
        }
      }, true);
      addEventListener('unhandledrejection', (event) => reportError(event.reason));

      const moduleUrl = (text) => URL.createObjectURL(new Blob([text], { type: 'text/javascript' }));
      const engine = moduleUrl(${scriptString(engineSource)});
      const imports = document.createElement('script');
      imports.type = 'importmap';
      imports.textContent = JSON.stringify({ imports: {
        '@antv/l7': engine,
        ${analysisSource ? `'@antv/l7/analysis': moduleUrl(${scriptString(analysisSource)}),` : ''}
        '@antv/l7/loaders/cog': engine,
        '@antv/l7/loaders/model': engine,
        '@antv/l7/loaders/point-cloud': engine,
        'maplibre-gl': moduleUrl(${scriptString(mapLibreModule)}),
      } });
      document.head.append(imports);

      let demo;
      try {
        ${requiresAMap ? `${amapLoader}\n        await loadAMap();` : ''}
        const assets = JSON.parse(${scriptString(JSON.stringify(assets))});
        let source = ${scriptString(source)};
        for (const [path, data] of Object.entries(assets)) {
          const response = await fetch(data);
          const url = URL.createObjectURL(await response.blob());
          source = source.replaceAll(path, url);
        }
        demo = moduleUrl(source);
        await import(demo);
        if (!failed) notify('ready');
      } catch (error) {
        reportError(error);
      } finally {
        if (demo) URL.revokeObjectURL(demo);
      }
    })();
  </script>
</body>
</html>`;
}
