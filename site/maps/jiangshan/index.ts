import { Map as L7Map, type Feature } from '@antv/l7';
import { ArrowUpRight, createIcons, Info, LocateFixed, Maximize, Minimize, Minus, MountainSnow, Pause, Play, Plus, SkipBack, SkipForward, Star } from 'lucide';
import snapshots from './snapshots.json';
import { collection, featherImage, measureArea } from './utils';

const styles = {
  main: { fill: 'var(--era-color)', zh: '主要政权', en: 'Main polity' },
  rival: { fill: '#498477', zh: '并立政权', en: 'Rival polity' },
  protectorate: { fill: '#bd8d42', zh: '都护与属地', en: 'Protectorate' },
} as const;
const periodColors = ['#805640', '#56605a', '#994832', '#93594b', '#425e7a', '#856348', '#476e63', '#765e84', '#74683c', '#a54b36', '#826745', '#597343', '#3f756c', '#526981', '#8c4247', '#806a36', '#546579'] as const;
type Role = keyof typeof styles;
type Territory = Feature & { id: string; properties: { snapshot?: string; title: string; anchor?: [number, number]; role: Role } };
type Phase = { id: string; from: number; to: number; event: string; refs: string[] };
type PeriodDetail = { phases: Phase[]; features: Territory[] };
type PhaseTarget = number | 'first' | 'last' | 'focus';
type GeographicFeature = Feature & {
  properties: { kind: 'river' | 'lake' | 'water-label' | 'range'; rank?: number; zh?: string; en?: string; appear?: number; vanish?: number };
};

const lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'zh';
const byId = (id: string) => document.getElementById(id)!;
const button = (id: string) => byId(id) as HTMLButtonElement;
const controlLabel = (id: string, label: string) => { button(id).title = button(id).ariaLabel = label; };
const timeline = byId('timeline');
const status = byId('status');
const container = byId('map');
const speed = byId('speed');
const detail = byId('detail') as HTMLInputElement;
const scrubber = byId('phase') as HTMLInputElement;
const areaValue = byId('area-value');
const areaFormatter = new Intl.NumberFormat(lang === 'zh' ? 'zh-CN' : 'en', { maximumSignificantDigits: 3 });
const areaScale = lang === 'zh' ? 1e10 : 1e12;
const areaUnit = lang === 'zh' ? '万 km²' : 'million km²';
const year = (value: number, full = false) => lang === 'en'
  ? `${Math.abs(value)} ${value < 0 ? 'BCE' : 'CE'}`
  : `${value < 0 ? (full ? '公元前 ' : '前 ') : (full ? '公元 ' : '')}${Math.abs(value)}${full ? ' 年' : ''}`;

if (lang === 'en') {
  document.documentElement.lang = 'en';
  byId('title').textContent = 'Imperial China Atlas';
  document.title = 'Imperial China Atlas: Historical Territories';
  const article = document.querySelector<HTMLAnchorElement>('#article')!;
  article.href = '/blog/ancient-china-atlas/';
  article.ariaLabel = 'Read the article';
  article.querySelector('span')!.textContent = 'Read the article';
  const star = byId('github-star');
  star.title = star.ariaLabel = 'Star L7 on GitHub';
  byId('area-label').textContent = 'Main polity area';
  button('area-info').ariaLabel = 'Area estimate information';
  byId('area-tooltip').textContent = 'Estimated from schematic polygons for demonstration only.';
  byId('legend').setAttribute('aria-label', 'Legend');
  container.setAttribute('aria-label', 'Map of historical territories');
  timeline.setAttribute('aria-label', 'Select a period');
  status.textContent = 'Loading historical territories…';
  byId('disclaimer').textContent = 'Schematic boundaries';
  byId('source').textContent = 'Jiangshan Atlas';
  byId('license').textContent = 'Sources & license';
  byId('snapshot-label').textContent = 'Historical snapshot';
  byId('timeline-title').textContent = 'Dynasty timeline';
  byId('coverage').textContent = '403 BCE – 1936 CE';
  byId('active-era').textContent = snapshots[0].en;
  byId('active-year').textContent = year(snapshots[0].year);
  byId('map-actions').setAttribute('aria-label', 'Map controls');
  byId('transport').setAttribute('aria-label', 'Playback controls');
  speed.ariaLabel = 'Playback speed';
  detail.labels?.[0].querySelector('span')?.replaceChildren('Include events');
  scrubber.ariaLabel = 'Period phase';
  for (const [id, label] of Object.entries({ fullscreen: 'Enter fullscreen', 'zoom-in': 'Zoom in', 'zoom-out': 'Zoom out', overview: 'Reset view', previous: 'Previous period', play: 'Play', next: 'Next period' })) {
    controlLabel(id, label);
  }
}

createIcons({ icons: { ArrowUpRight, Info, LocateFixed, Maximize, Minimize, Minus, MountainSnow, Pause, Play, Plus, SkipBack, SkipForward, Star } });

if (document.fullscreenEnabled) {
  const fullscreen = button('fullscreen');
  fullscreen.hidden = false;
  fullscreen.onclick = () => {
    const action = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    void action.catch(console.warn);
  };
  document.addEventListener('fullscreenchange', () => {
    const active = Boolean(document.fullscreenElement);
    fullscreen.toggleAttribute('data-active', active);
    controlLabel('fullscreen', lang === 'en' ? (active ? 'Exit fullscreen' : 'Enter fullscreen') : (active ? '退出全屏' : '浏览器全屏'));
  });
}

for (const style of Object.values(styles)) {
  const item = document.createElement('li');
  item.style.setProperty('--swatch', style.fill);
  item.textContent = style[lang];
  byId('legend').append(item);
}

async function loadData<T>(file: string): Promise<T> {
  const response = await fetch(`/atlas-data/${file}`);
  if (!response.ok) throw new Error(`Territory data request failed: ${response.status}`);
  return response.json();
}

async function init() {
  const [{ features }, { features: geographic }] = await Promise.all([
    loadData<{ features: Territory[] }>('territories.geojson'),
    loadData<{ features: GeographicFeature[] }>('physical.geojson'),
  ]);
  const map = new L7Map({
    container,
    map: {
      type: 'none', center: [106, 36], zoom: 3.1, backgroundColor: '#dfdbce', wrapLongitude: false,
      dragRotate: false, touchZoomRotate: false, touchPitch: false,
    },
    tooltip: ({ layer, properties }) => layer.id === 'territories' ? String(properties?.title ?? '') : null,
  });
  await map.ready;
  const fit = () => map.fitBounds([[74, 16], [142, 55]], { padding: container.clientWidth < 550 ? 12 : 24 });
  fit();

  await map.addLayer({ id: 'land', type: 'polygon', data: '/world-land.geojson', fill: '#ebe4d5' });
  // The image extends beyond the atlas's original 1000 x 700 Mercator frame.
  const terrain = URL.createObjectURL(await featherImage('/atlas-data/terrain.webp'));
  try {
    await map.addLayer({ id: 'terrain', type: 'bitmap', image: terrain, bounds: [59.92, 10.43886278, 148.08, 57.03634564] });
  } finally {
    URL.revokeObjectURL(terrain);
  }
  await map.addLayer({
    id: 'territories', type: 'polygon', data: collection([]), pickable: true,
    fill: { field: 'fill' }, stroke: { field: 'stroke' }, strokeWidth: 1.3,
    hover: { stroke: '#263b37' },
  });
  await map.addLayer({ id: 'lakes', type: 'polygon', data: collection([]), fill: '#7da0a9' });
  await map.addLayer({
    id: 'rivers', type: 'line', data: collection([]), stroke: '#527d8c',
    strokeWidth: ({ properties }) => properties?.rank === 1 ? 1.25 : 0.75,
  });
  await map.addLayer({
    id: 'names', type: 'text', data: collection([]), text: { field: 'title' },
    fontSize: { field: 'size' }, fontFamily: '"Songti SC", "Noto Serif CJK SC", serif',
    fontWeight: '700', fill: { field: 'fill' }, haloColor: '#faf3dd', collision: true,
  });
  for (const [id, action] of Object.entries({ 'zoom-in': () => map.setZoom(Math.min(8, map.getZoom() + 0.5)), 'zoom-out': () => map.setZoom(Math.max(1, map.getZoom() - 0.5)), overview: fit })) {
    const control = button(id);
    control.onclick = action;
    control.disabled = false;
  }

  let active = -1;
  let phaseIndex = -1;
  let phaseCount = 0;
  let revision = 0;
  let drawing = false;
  let playing = false;
  let rate = 2;
  let timer: number | undefined;
  let waterEpoch = NaN;
  const waterChanges = geographic.flatMap(({ properties }) => properties.kind === 'river' || properties.kind === 'lake'
    ? [properties.appear ?? -Infinity, properties.vanish ?? Infinity]
    : []);
  const details = new Map<number, Promise<PeriodDetail>>();
  const areas = new Map<string, Promise<number | undefined>>();
  const play = button('play');
  const previous = button('previous');
  const next = button('next');

  function detailFor(index: number) {
    const cached = details.get(index);
    if (cached) return cached;
    const request = loadData<PeriodDetail>(`periods/${snapshots[index].id}.geojson`).catch((error) => {
      details.delete(index);
      throw error;
    });
    details.set(index, request);
    return request;
  }

  function areaFor(id: string, territories: Territory[]) {
    const cached = areas.get(id);
    if (cached) return cached;
    const request = measureArea(territories.filter(({ properties }) => properties.role === 'main')).catch((error) => {
      areas.delete(id);
      console.warn('Could not measure this territory', error);
      return undefined;
    });
    areas.set(id, request);
    return request;
  }

  const atEnd = () => active === snapshots.length - 1 && phaseIndex >= phaseCount - 1;

  function step(direction: number) {
    const phase = phaseIndex + direction;
    if (phaseIndex >= 0 && phase >= 0 && phase < phaseCount) return show(active, phase);
    return show(active + direction, direction > 0 ? 'first' : 'last');
  }

  function setPlaying(value: boolean) {
    playing = value;
    window.clearTimeout(timer);
    play.toggleAttribute('data-active', value);
    byId('era').setAttribute('aria-live', value ? 'off' : 'polite');
    controlLabel('play', lang === 'en' ? (value ? 'Pause' : 'Play') : (value ? '暂停' : '播放'));
  }

  function scheduleNext() {
    window.clearTimeout(timer);
    if (!playing || drawing) return;
    if (atEnd()) {
      setPlaying(false);
      return;
    }
    timer = window.setTimeout(() => void step(1), 1450 / rate);
  }

  function choose(index: number, target?: PhaseTarget) {
    setPlaying(false);
    void show(index, target);
  }

  play.onclick = async () => {
    setPlaying(!playing);
    if (!playing) return;
    if (active < 0 || atEnd()) await show(0, 'first');
    scheduleNext();
  };
  previous.onclick = () => { setPlaying(false); void step(-1); };
  next.onclick = () => { setPlaying(false); void step(1); };
  const rates = speed.querySelectorAll('button');
  for (const option of rates) {
    option.onclick = () => {
      rate = Number(option.dataset.speed);
      for (const item of rates) item.setAttribute('aria-pressed', String(item === option));
      scheduleNext();
    };
  }
  detail.onchange = () => {
    byId('coverage').textContent = lang === 'en'
      ? `403 BCE – ${detail.checked ? 1948 : 1936} CE`
      : `前 403 年 — 公元 ${detail.checked ? 1948 : 1936} 年`;
    choose(active);
  };
  scrubber.oninput = () => choose(active, Number(scrubber.value));
  const buttons = snapshots.map((snapshot, index) => {
    const button = document.createElement('button');
    const name = document.createElement('span');
    const date = document.createElement('time');
    name.textContent = snapshot[lang];
    date.textContent = year(snapshot.year);
    button.type = 'button';
    button.style.setProperty('--period', periodColors[index]);
    button.append(name, date);
    button.setAttribute('aria-pressed', 'false');
    button.onclick = () => choose(index);
    return button;
  });
  timeline.append(...buttons);

  async function show(index: number, target: PhaseTarget = 'focus') {
    if (index < 0 || index >= snapshots.length) return;
    const request = ++revision;
    drawing = true;
    const snapshot = snapshots[index];
    const button = buttons[index];
    const color = periodColors[index];
    try {
      if (detail.checked && !details.has(index)) {
        status.hidden = false;
        status.textContent = lang === 'en' ? 'Loading period phases…' : '正在加载朝代阶段…';
      }
      const period = detail.checked ? await detailFor(index) : undefined;
      if (request !== revision) return;
      phaseCount = period?.phases.length ?? 0;
      phaseIndex = !period ? -1 : target === 'first' ? 0 : target === 'last' ? phaseCount - 1
        : target === 'focus' ? period.phases.findIndex(({ id }) => id === snapshot.id) : target;
      const phase = period?.phases[phaseIndex];
      if (active !== index) {
        buttons[active]?.setAttribute('aria-pressed', 'false');
        button.setAttribute('aria-pressed', 'true');
        timeline.scrollLeft = button.offsetLeft - (timeline.clientWidth - button.offsetWidth) / 2;
      }
      active = index;
      previous.disabled = index === 0 && phaseIndex <= 0;
      next.disabled = atEnd();

      const range = phase && phase.from !== phase.to
        ? `${year(phase.from)} – ${year(phase.to)}${lang === 'zh' ? ' 年' : ''}`
        : year(phase?.from ?? snapshot.year, true);
      byId('active-era').textContent = snapshot[lang];
      byId('active-year').textContent = range;
      areaValue.textContent = '—';
      byId('counter').textContent = phase ? `${phaseIndex + 1} / ${phaseCount}` : `${String(index + 1).padStart(2, '0')} / ${snapshots.length}`;
      document.documentElement.style.setProperty('--era-color', color);
      byId('event').textContent = phase?.event ?? '';
      byId('event').hidden = !phase?.event;
      scrubber.hidden = !phase;
      if (phase) {
        scrubber.max = String(phaseCount - 1);
        scrubber.value = String(phaseIndex);
        scrubber.setAttribute('aria-valuetext', `${phaseIndex + 1} / ${phaseCount} · ${range}`);
      }

      const refs = new Set(phase?.refs);
      const selected = period ? period.features.filter((feature) => refs.has(feature.id))
        : features.filter((feature) => feature.properties.snapshot === snapshot.id);
      const territories = selected.map((feature) => {
        const { role } = feature.properties;
        const tint = role === 'main' ? color : styles[role].fill;
        return { ...feature, properties: { ...feature.properties, fill: `${tint}${role === 'main' ? '9e' : '78'}`, stroke: tint } };
      });
      const names = territories.flatMap(({ properties }) => properties.anchor
        ? [{ geometry: { type: 'Point' as const, coordinates: properties.anchor }, properties: { title: properties.title, size: properties.role === 'main' ? 23 : 15, fill: '#362f24' } }]
        : []);
      const date = phase?.from ?? snapshot.year;
      const visible = geographic.filter(({ properties: { appear, vanish } }) => (appear ?? -Infinity) <= date && date < (vanish ?? Infinity));
      const geographicNames = visible.filter(({ properties }) => properties[lang]).map((feature) => ({
        ...feature, properties: { title: feature.properties[lang], size: 12, fill: feature.properties.kind === 'range' ? '#6d6550' : '#3b687e' },
      }));
      const epoch = waterChanges.reduce((latest, change) => change <= date ? Math.max(latest, change) : latest, -Infinity);
      const updates = [map.setData('territories', collection(territories)), map.setData('names', collection([...names, ...geographicNames]))];
      if (epoch !== waterEpoch) {
        waterEpoch = epoch;
        updates.push(map.setData('rivers', collection(visible.filter(({ properties }) => properties.kind === 'river'))));
        updates.push(map.setData('lakes', collection(visible.filter(({ properties }) => properties.kind === 'lake'))));
      }
      const [squareMeters] = await Promise.all([areaFor(phase?.id ?? snapshot.id, selected), ...updates]);
      if (request === revision) {
        areaValue.textContent = squareMeters && Number.isFinite(squareMeters) ? `≈ ${areaFormatter.format(squareMeters / areaScale)} ${areaUnit}` : '—';
        status.hidden = true;
      }
    } catch (error) {
      console.error(error);
      waterEpoch = NaN;
      if (request === revision) {
        setPlaying(false);
        status.hidden = false;
        status.textContent = lang === 'en' ? 'Could not load this period.' : '无法载入该时期。';
      }
    } finally {
      if (request === revision) {
        drawing = false;
        scheduleNext();
      }
    }
  }

  await show(0);
  play.disabled = false;
  detail.disabled = false;
}

void init().catch((error) => {
  console.error(error);
  status.textContent = lang === 'en' ? 'The map could not load. Check that WebGL 2 is available.' : '地图加载失败，请检查网络或 WebGL 2 支持。';
});
