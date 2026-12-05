export function controlButton(text: string, label: string): HTMLButtonElement {
  const button = document.createElement('button');
  button.className = 'l7-ui-button';
  button.type = 'button';
  button.textContent = text;
  button.title = label;
  button.setAttribute('aria-label', label);
  return button;
}
