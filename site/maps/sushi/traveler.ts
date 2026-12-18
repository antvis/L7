import type { Coordinates, Stop, Work } from './utils';

export function createTraveler(panel: HTMLElement, project: (point: Coordinates) => Coordinates | null) {
  const person = panel.querySelector<HTMLElement>('#map-person')!;
  const dock = panel.querySelector<HTMLElement>('#map-person-dock')!;
  const poem = panel.querySelector<HTMLElement>('#map-poem')!;
  const place = panel.querySelector<HTMLElement>('#map-poem-place')!;
  const title = panel.querySelector<HTMLElement>('#map-poem-title')!;
  const excerpt = panel.querySelector<HTMLElement>('#map-poem-text')!;
  const headingQuote = panel.querySelector<HTMLElement>('#map-quote')!;
  const controls = panel.querySelectorAll<HTMLElement>('.map-heading, .north, .map-tools, .map-key, .map-credit');
  let position: Coordinates | undefined;
  let work: Work['properties'] | undefined;
  let atStop = false;

  function layout() {
    const pixel = position && project(position);
    const { clientWidth: width, clientHeight: height } = panel;
    const onScreen = pixel && pixel[0] >= 25 && pixel[0] <= width - 25 && pixel[1] >= 56 && pixel[1] <= height - 4;
    person.hidden = false;
    dock.hidden = Boolean(onScreen);
    if (onScreen) {
      if (person.parentElement !== panel) panel.insertBefore(person, poem);
      person.style.transform = `translate3d(${pixel[0]}px,${pixel[1]}px,0) translate(-50%,-100%)`;
    } else {
      if (person.parentElement !== dock) dock.append(person);
      person.style.removeProperty('transform');
    }
    if (!work || !atStop || !onScreen) {
      poem.hidden = true;
      headingQuote.hidden = !work;
      return;
    }

    const [x, y] = pixel;
    headingQuote.hidden = true;
    poem.hidden = false;
    const w = poem.offsetWidth;
    const h = poem.offsetHeight;
    const margin = 10;
    const top = Math.max(margin, Math.min(y - h + 2, height - h - margin));
    const center = Math.max(margin, Math.min(x - w / 2, width - w - margin));
    const panelBox = panel.getBoundingClientRect();
    const blocked = Array.from(controls, (item) => item.getBoundingClientRect()).filter((box) => box.width > 0);
    const options: Coordinates[] = [
      [x + 48, top], [x - w - 29, top],
      [center, y - person.offsetHeight - h - 5],
      [center, y + 25], [margin, y + 25],
    ];
    const fit = options.find(([left, top]) => (
      left >= margin && left + w <= width - margin && top >= margin && top + h <= height - margin
      && blocked.every((box) => (
        left + panelBox.left + w + 4 <= box.left || left + panelBox.left - 4 >= box.right
        || top + panelBox.top + h + 4 <= box.top || top + panelBox.top - 4 >= box.bottom
      ))
    ));
    poem.hidden = !fit;
    headingQuote.hidden = Boolean(fit);
    if (fit) [poem.style.left, poem.style.top] = fit.map((value) => `${value}px`);
  }

  function arrive(stop: Stop | undefined, selectedWork: Work['properties'] | undefined, attachPoem: boolean) {
    position = stop?.coordinates;
    work = selectedWork;
    atStop = attachPoem;
    panel.removeAttribute('data-transit');
    person.removeAttribute('data-walking');
    person.removeAttribute('data-paused');
    person.style.opacity = '1';
    headingQuote.textContent = work?.excerpt ?? '';
    place.textContent = stop && work ? `${work.year} 年 · ${stop.name}` : '';
    title.textContent = work ? `《${work.title}》` : '';
    excerpt.textContent = work?.excerpt ?? '';
    layout();
    if (!poem.hidden && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      poem.animate([{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }], { duration: 210, easing: 'ease-out' });
    }
  }

  function travel(from: Stop, to: Stop, progress: number, acrossSea: boolean) {
    const [a, b] = [from.coordinates, to.coordinates];
    panel.setAttribute('data-transit', acrossSea ? 'sea' : 'land');
    atStop = false;
    work = undefined;
    person.toggleAttribute('data-walking', !acrossSea);
    person.style.setProperty('--direction', b[0] < a[0] ? '-1' : '1');
    if (acrossSea) {
      position = progress < 0.5 ? a : b;
      person.style.opacity = String(0.62 + 0.38 * Math.abs(1 - 2 * progress));
    } else {
      position = [a[0] + (b[0] - a[0]) * progress, a[1] + (b[1] - a[1]) * progress];
      person.style.opacity = '1';
    }
    layout();
  }

  return { arrive, travel, layout, pause: (paused: boolean) => person.toggleAttribute('data-paused', paused) };
}
