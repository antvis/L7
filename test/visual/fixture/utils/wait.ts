export async function waitForVisual(name: string, ready: () => boolean | Promise<boolean>): Promise<void> {
  for (let frame = 0; frame < 120; frame++) {
    if (await ready()) return;
    await new Promise<number>((resolveFrame) => requestAnimationFrame(resolveFrame));
  }
  throw new Error(`Visual fixture did not render ${name}`);
}

export async function freezeVisualTime(elapsedMillis: number, build: () => Promise<unknown>): Promise<void> {
  const now = performance.now;
  performance.now = () => 1000;
  try {
    await build();
  } catch (error) {
    performance.now = now;
    throw error;
  }
  // Keep subsequent renders on the same animation frame until the page is replaced.
  performance.now = () => 1000 + elapsedMillis;
}
