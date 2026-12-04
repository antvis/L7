export function markVisualReady(container: HTMLElement | null): void {
  requestAnimationFrame(() => container?.setAttribute('data-visual-ready', 'true'));
}
