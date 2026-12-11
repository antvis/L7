import { createHighlighter } from 'shiki';
import { escapeHtml } from './html.mjs';

const theme = 'github-light';
const languages = ['javascript', 'typescript', 'html', 'json', 'bash', 'jsx', 'vue'];
const copyIcon = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';

export function createCodeHighlighter() {
  return createHighlighter({ themes: [theme], langs: languages });
}

export function copyButton(label, copied, target) {
  return `<button class="docs-copy" type="button" data-copy="${target}" data-copied="${copied}">${copyIcon}<span aria-live="polite">${label}</span></button>`;
}

export function renderCodeBlock({ text, lang }, highlighter, { copy, copied }) {
  const code = highlighter.codeToHtml(text, {
    lang: languages.includes(lang) ? lang : 'text',
    theme,
    transformers: [{ pre(node) { delete node.properties.style; node.properties.tabindex = 0; } }],
  });
  return `<div class="docs-code-block"><div class="docs-code-toolbar"><span>${escapeHtml(lang || 'text')}</span>${copyButton(copy, copied, 'code')}</div>${code}</div>`;
}
