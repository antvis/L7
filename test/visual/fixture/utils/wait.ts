export async function waitForVisual(name: string, ready: () => boolean | Promise<boolean>): Promise<void> {
  for (let frame = 0; frame < 120; frame++) {
    if (await ready()) return;
    await new Promise<number>((resolveFrame) => requestAnimationFrame(resolveFrame));
  }
  throw new Error(`Visual fixture did not render ${name}`);
}
