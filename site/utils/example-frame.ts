export function createExampleDocument(source: string, engine: string, run: number): string {
  const bootstrap = `<script>
    (() => {
      const notify = (status, message = '') => parent.postMessage(
        { type: 'l7-example', run: ${run}, status, message }, '*'
      );
      let failed = false;
      const reportError = (message) => {
        failed = true;
        notify('error', String(message));
      };
      addEventListener('error', (event) => {
        if (event.message || event.target instanceof HTMLScriptElement) {
          reportError(event.message || 'Unable to load the example script.');
        }
      }, true);
      addEventListener('unhandledrejection', (event) => reportError(event.reason));
      addEventListener('load', () => { if (!failed) notify('ready'); });

      const url = URL.createObjectURL(new Blob(
        [${JSON.stringify(engine).replaceAll('<', '\\u003c')}], { type: 'text/javascript' }
      ));
      const imports = document.createElement('script');
      imports.type = 'importmap';
      imports.textContent = JSON.stringify({ imports: { '@antv/l7': url } });
      document.head.append(imports);
    })();
  </script>`;
  const head = /<head\b[^>]*>/i;
  return head.test(source)
    ? source.replace(head, (tag) => tag + bootstrap)
    : '<!doctype html>' + bootstrap + source.replace(/^\s*<!doctype[^>]*>/i, '');
}
