import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorView, minimalSetup } from 'codemirror';
import { exampleCopy } from '../content/examples.mjs';
import type { Locale } from '../content/navigation.mjs';
import { createExampleDocument } from './example-frame';

async function loadExampleAssets(source: string): Promise<Record<string, string>> {
  // The sandbox has an opaque origin. Read only public demo assets before passing them to the frame.
  const paths = new Set(source.match(/(?<=["'])(?:\/example-data\/[a-z\d-]+\.[a-z\d]+|\/world-land\.geojson)(?=["'])/g));
  return Object.fromEntries(await Promise.all([...paths].map(async (path) => {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`${response.status} ${path}`);
    const blob = await response.blob();
    const data = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
    return [path, data];
  })));
}

export async function mountExampleEditor(locale: Locale): Promise<void> {
  const t = exampleCopy[locale];
  let frame = document.querySelector<HTMLIFrameElement>('[data-example-frame]')!;
  const status = document.querySelector<HTMLElement>('[data-example-status]')!;
  const editor = document.querySelector<HTMLElement>('#example-editor')!;
  const source = document.querySelector<HTMLElement>('#example-source')!;
  const code = document.querySelector<HTMLElement>('[data-example-source]')!;
  const original = code.textContent!;
  const feedback = document.querySelector<HTMLOutputElement>('[data-example-feedback]')!;
  const toggle = document.querySelector<HTMLButtonElement>('[data-example-code]')!;
  const label = toggle.querySelector('span')!;
  const copy = document.querySelector<HTMLButtonElement>('[data-example-copy]')!;
  const runButton = document.querySelector<HTMLButtonElement>('[data-example-run]')!;
  const reset = document.querySelector<HTMLButtonElement>('[data-example-reset]')!;
  const switcher = document.querySelector<HTMLButtonElement>('.example-switcher')!;
  const navigation = document.querySelector<HTMLElement>('#example-navigation')!;
  const sidebar = navigation.closest<HTMLElement>('.example-sidebar')!;
  const selectedExample = navigation.querySelector<HTMLAnchorElement>('[aria-current="page"]')!;
  const preview = {
    background: frame.style.backgroundColor,
    attribution: frame.dataset.attribution,
    requiresAMap: frame.hasAttribute('data-requires-amap'),
  };
  const requiresSameOrigin = preview.requiresAMap || frame.hasAttribute('data-requires-same-origin');
  let view: EditorView | undefined;
  const currentSource = () => view?.state.doc.toString() ?? original;

  toggle.addEventListener('click', () => {
    editor.hidden = !editor.hidden;
    toggle.setAttribute('aria-expanded', String(!editor.hidden));
    label.textContent = editor.hidden ? t.showCode : t.hideCode;
    if (!editor.hidden && !view) {
      view = new EditorView({
        parent: source,
        doc: original,
        extensions: [
          minimalSetup,
          javascript(),
          oneDark,
          EditorView.lineWrapping,
          EditorView.contentAttributes.of({ 'aria-labelledby': 'example-editor-filename' }),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) feedback.textContent = t.editing;
          }),
        ],
      });
      code.closest('pre')!.hidden = true;
    }
  });
  toggle.hidden = false;

  const revealSelectedExample = () => {
    if (!navigation.clientHeight) return;
    const scroller = navigation.scrollHeight > navigation.clientHeight ? navigation : sidebar;
    const viewport = scroller.getBoundingClientRect();
    const item = selectedExample.getBoundingClientRect();
    if (item.top < viewport.top + 8) scroller.scrollTop += item.top - viewport.top - 8;
    else if (item.bottom > viewport.bottom - 8) scroller.scrollTop += item.bottom - viewport.bottom + 8;
  };

  switcher.addEventListener('click', () => {
    const expanded = switcher.getAttribute('aria-expanded') !== 'true';
    switcher.setAttribute('aria-expanded', String(expanded));
    if (expanded) revealSelectedExample();
  });
  switcher.setAttribute('aria-expanded', 'false');
  switcher.hidden = false;
  revealSelectedExample();

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(currentSource());
      feedback.textContent = t.copied;
    } catch {
      view?.focus();
      view?.dispatch({ selection: { anchor: 0, head: view.state.doc.length } });
      feedback.textContent = t.manualCopy;
    }
  });

  try {
    const { engineSources } = await import('virtual:l7-example-engine');
    runButton.disabled = reset.disabled = false;
    let run = 0;
    const load = async () => {
      const request = ++run;
      const source = currentSource();
      status.textContent = t.loading;
      status.hidden = false;
      feedback.textContent = '';
      try {
        const assets = await loadExampleAssets(source);
        if (request !== run) return;
        const html = createExampleDocument(source, engineSources, request, { ...preview, assets, locale });
        // Some basemap SDKs check the page's origin. Only checked-in code may use the site's origin.
        const sameOrigin = requiresSameOrigin && source === original;
        if (frame.sandbox.contains('allow-same-origin') !== sameOrigin) {
          const next = frame.cloneNode(false) as HTMLIFrameElement;
          next.sandbox.toggle('allow-same-origin', sameOrigin);
          next.srcdoc = html;
          frame.replaceWith(next);
          frame = next;
        } else {
          frame.srcdoc = html;
        }
      } catch (error) {
        if (request === run) {
          status.textContent = `${t.error} · ${error instanceof Error ? error.message : String(error)}`;
          feedback.textContent = status.textContent;
        }
      }
    };
    window.addEventListener('message', (event) => {
      if (event.source !== frame.contentWindow || event.data?.type !== 'l7-example' || event.data.run !== run) return;
      if (event.data.status === 'error' && typeof event.data.message === 'string') {
        status.textContent = `${t.error} · ${event.data.message}`;
        status.hidden = false;
        feedback.textContent = status.textContent;
      } else if (event.data.status === 'ready') {
        frame.removeAttribute('tabindex');
        status.hidden = true;
        feedback.textContent = t.loaded;
      }
    });
    runButton.addEventListener('click', load);
    reset.addEventListener('click', () => {
      view?.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: original } });
      load();
    });
    await load();
  } catch (error) {
    status.textContent = `${t.error} · ${error instanceof Error ? error.message : String(error)}`;
  }
}
