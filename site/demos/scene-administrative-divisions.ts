import { Map as L7Map, type Feature, type FeatureId, type FeatureState, type PickInfo } from '@antv/l7';
import {
  bounds, codeOf, collection, colorOf, countyCategory, countyColor, dataset, isArea, mapAnnotations,
  nameOf, national, outline, sourceUrl, topologyFeatures,
} from './utils';
const element = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const frame = element('map');
frame.setAttribute('aria-label', '交互式行政区划地图');
frame.innerHTML = `
  <div id="district-map"></div>
  <img id="regional-image" alt="" hidden />
  <nav id="breadcrumb" aria-label="地图层级"></nav>
  <aside id="inset" aria-label="群岛附图" hidden><div id="inset-map"></div><span id="inset-label"></span></aside>
  <div class="district-tools" aria-label="地图工具">
    <button id="zoom-in" type="button" aria-label="放大">+</button>
    <button id="zoom-out" type="button" aria-label="缩小">−</button>
    <button id="reset" type="button" aria-label="重置视图">↺</button>
  </div>
  <div id="tooltip" role="tooltip" hidden></div>
  <aside id="details" aria-label="区划详情" hidden></aside>
  <div id="status" role="status" hidden></div>
`;
const style = document.createElement('style');
style.textContent = `
  #map { position: relative; isolation: isolate; overflow: hidden; font: 13px system-ui, sans-serif; color: #22384b; }
  #map [hidden] { display: none !important; }
  #map button, #map summary { font: inherit; cursor: pointer; }
  #district-map { position: absolute; inset: 0; cursor: grab; }
  #district-map:active { cursor: grabbing; }
  #regional-image { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); max-width: calc(100% - 44px); max-height: calc(100% - 96px); }
  #breadcrumb { position: absolute; z-index: 2; top: 10px; left: 10px; display: flex; flex-wrap: wrap; align-items: center; gap: 6px; max-width: calc(100% - 36px); padding: 4px 8px; background: #fffffff2; border-radius: 4px; }
  #breadcrumb button { color: #155585; background: transparent; border: 0; padding: 2px 0; }
  #breadcrumb button[aria-current] { color: inherit; cursor: default; }
  .district-tools { position: absolute; z-index: 3; left: 10px; top: 50px; display: grid; gap: 5px; justify-items: start; }
  .district-tools > button { min-width: 38px; min-height: 32px; border: 1px solid #d4dce2; color: #24455e; background: #fff; border-radius: 4px; font-size: 19px; line-height: 1; }
  .district-tools > button:hover { background: #edf5fa; }
  #tooltip, #status, #details, #inset { position: absolute; z-index: 3; border: 1px solid #bacbd9; background: #fff; box-shadow: 0 2px 10px #253e581a; }
  #tooltip { pointer-events: none; font-size: 12px; padding: 5px 8px; border-radius: 3px; white-space: nowrap; }
  #details { top: 50px; right: 10px; padding: 10px 13px; max-width: min(260px, calc(100% - 74px)); }
  #details strong { display: block; padding-right: 23px; font-size: 16px; }
  #details button { position: absolute; right: 5px; top: 5px; border: 0; background: transparent; color: inherit; }
  #details dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 10px; margin: 8px 0 0; }
  #details dt { color: #587084; }
  #details dd { margin: 0; }
  #status { top: 50%; left: 50%; transform: translate(-50%, -50%); padding: 9px 14px; text-align: center; border-radius: 4px; }
  #status button { margin-left: 8px; }
  #inset { right: 10px; bottom: 28px; width: clamp(78px, 16%, 145px); height: clamp(100px, 25%, 185px); }
  #inset-map { position: absolute; inset: 0 0 20px; pointer-events: none; }
  #inset-label { position: absolute; inset: auto 0 4px; text-align: center; font-size: 11px; }
`;
document.head.append(style);

const mapElement = element('district-map');
const regionalImage = element<HTMLImageElement>('regional-image');
const tooltip = element('tooltip');
const status = element('status');
const detailPanel = element('details');
const breadcrumb = element('breadcrumb');

const map = new L7Map({ container: mapElement, map: { type: 'none', center: [104.2, 32], zoom: 3, wrapLongitude: false } });
let insetMap: L7Map | undefined;
const names = new Map<string, string>();
const images = new Set(['710000', '810000', '820000']);
const datasets = new Map<string, Awaited<ReturnType<typeof dataset>>>();
let current = { region: national, selected: '' };
let areasByCode = new Map<string, Feature[]>();
let regionFeatures: Feature[] = [];
let pending = Promise.resolve();
let hoverCode = '';

function name(code: string) {
  return code === national ? '全国' : names.get(code) ?? code;
}

function setStatus(message = '', retry?: () => void) {
  status.replaceChildren(message);
  status.hidden = !message;
  if (retry) {
    const button = document.createElement('button');
    button.textContent = '重试';
    button.onclick = retry;
    status.append(button);
  }
}

function showDetails(code: string) {
  const heading = document.createElement('strong');
  heading.textContent = name(code);
  const close = document.createElement('button');
  close.textContent = '×';
  close.setAttribute('aria-label', '关闭区划详情');
  close.onclick = () => { detailPanel.hidden = true; };
  const list = document.createElement('dl');
  for (const [key, value] of [['行政区划代码', code], ['类别', countyCategory(name(code))]]) {
    const term = document.createElement('dt');
    term.textContent = key;
    const description = document.createElement('dd');
    description.textContent = value;
    list.append(term, description);
  }
  detailPanel.replaceChildren(heading, close, list);
  detailPanel.hidden = false;
}

function updateNavigation() {
  const { region, selected } = current;
  const path = [national];
  if (region !== national) path.push(region);
  if (selected) path.push(selected);
  breadcrumb.replaceChildren();
  for (const code of path) {
    if (code !== national) breadcrumb.append('›');
    const button = document.createElement('button');
    button.textContent = name(code);
    if (code === (selected || region)) button.setAttribute('aria-current', 'location');
    else button.onclick = () => navigate(code);
    breadcrumb.append(button);
  }
  for (const id of ['zoom-in', 'zoom-out', 'reset']) element(id).hidden = images.has(region);
}

function fitView() {
  if (current.region === national) {
    map.fitBounds([[73, 3], [135.5, 54]], { padding: mapElement.clientWidth < 600 ? 24 : 28 });
  } else if (regionFeatures.length) {
    const selected = areasByCode.get(current.selected);
    map.fitBounds(bounds(selected?.length ? selected : regionFeatures), { padding: 45 });
  }
}

function highlight(info: PickInfo | null) {
  const code = String(info?.properties?.code ?? '');
  if (code === hoverCode) return;
  const previous = hoverCode;
  hoverCode = code;
  tooltip.hidden = !info;
  mapElement.style.cursor = info ? 'pointer' : '';
  if (info) {
    tooltip.textContent = `${name(code)} · ${code}`;
    const x = info.x / window.devicePixelRatio + 12;
    tooltip.style.left = `${Math.max(0, Math.min(x, frame.clientWidth - tooltip.offsetWidth - 8))}px`;
    tooltip.style.top = `${Math.max(0, Math.min(info.y / window.devicePixelRatio + 12, frame.clientHeight - tooltip.offsetHeight))}px`;
  }
  paintStates([previous, code]);
}

function paintStates(codes: Iterable<string>) {
  const areas = new Map<FeatureId, FeatureState | null>();
  for (const code of codes) {
    if (!areasByCode.has(code)) continue;
    const color = code === hoverCode ? '#99ffff' : code === current.selected ? '#efbb6d' : undefined;
    areas.set(code, color ? { color } : null);
  }
  map.setFeatureStates('areas', areas);
}

async function drawInset(source: Feature[]) {
  const inset = element('inset');
  inset.hidden = true;
  const features = source.filter((feature) => {
    const code = codeOf(feature);
    return isArea(feature) && (code === 'daodian' || /^\d{6}$/.test(code));
  });
  if (!features.length) return;
  const land = features.map((feature) => ({ ...feature, properties: { color: colorOf(feature) || '#c6e1d4' } }));
  inset.hidden = false;
  element('inset-label').textContent = '南海诸岛';
  if (!insetMap) {
    insetMap = new L7Map({ container: 'inset-map', map: { type: 'none', wrapLongitude: false } });
    await insetMap.addLayer({ id: 'land', type: 'polygon', data: collection(), getFillColor: { field: 'color' } });
    await insetMap.addLayer({ id: 'coasts', type: 'line', data: collection(), getColor: '#4d8ab6', getWidth: 0.7 });
  }
  await Promise.all([
    insetMap.setData('land', collection(land)),
    insetMap.setData('coasts', collection(land.flatMap((feature) => outline(feature, '#4d8ab6', 0.7)))),
  ]);
  insetMap.fitBounds(bounds(features), { padding: 6 });
}

async function drawView(next: typeof current) {
  const { region, selected } = next;
  const country = region === national;
  const image = images.has(region);
  let inset: Feature[] = [];
  if (image) {
    const src = sourceUrl(region);
    const picture = new Image();
    picture.src = src;
    await picture.decode();
    highlight(null);
    regionalImage.src = src;
    regionalImage.alt = `${name(region)}行政区划图`;
  } else {
    let data = datasets.get(region);
    if (!data) {
      data = await dataset(region);
      datasets.set(region, data);
    }
    if (data.names) {
      for (const [code, label] of Object.entries(data.names)) names.set(code, label);
    }
    const raw = topologyFeatures(data.geometry);
    const centers = data.centers ?? [];
    if (data.inset) inset = topologyFeatures(data.inset);
    const areas: Feature[] = [];
    const context: Feature[] = [];
    const outlines: Feature[] = [];
    highlight(null);
    areasByCode = new Map();
    regionFeatures = [];
    for (const feature of raw) {
      if (!isArea(feature)) continue;
      const code = codeOf(feature);
      const local = country
        ? names.has(code) && /^\d{2}0000$/.test(code)
        : /^\d{6}$/.test(code) && code.startsWith(region.slice(0, 2)) && code !== region && code !== '632899';
      if (local) {
        regionFeatures.push(feature);
        if (!country && nameOf(feature)) names.set(code, nameOf(feature));
      }
      if (local && (!selected || code === selected)) {
        const color = (country ? colorOf(feature) : countyColor(countyCategory(name(code)))) || '#d3dfd7';
        const styled = { ...feature, id: code, properties: { code, color } };
        areas.push(styled);
        const group = areasByCode.get(code) ?? [];
        group.push(styled);
        areasByCode.set(code, group);
        outlines.push(...outline(feature, country ? '#ffffff' : '#a3a6a5', country ? 0.82 : 0.52));
      } else if (code === 'daodian' || code === 'shuimian' || code === '632899') {
        context.push({ ...feature, properties: { color: code === 'daodian' ? '#006fbd' : code === 'shuimian' ? '#98c9f7' : '#d3d3d3' } });
      } else if (/^\d{6}$/.test(code) || code === 'fanwei') {
        outlines.push(...outline(feature, '#828b91', code === region ? 1 : 0.65));
      }
    }
    const notes = mapAnnotations(data.paths ?? [], centers, country, mapElement.clientWidth < 600);
    await Promise.all([
      map.setData('areas', collection(areas)),
      map.setData('lines', collection([...outlines, ...notes.lines])),
      map.setData('context', collection(context)),
      map.setData('centers', collection(centers)),
      map.setData('labels', collection(notes.labels)),
      map.setData('place-labels', collection(notes.placeLabels)),
    ]);
  }
  current = next;
  regionalImage.hidden = !image;
  mapElement.style.visibility = image ? 'hidden' : '';
  updateNavigation();
  if (!image) {
    if (selected) paintStates([selected]);
    fitView();
  }
  detailPanel.hidden = !selected;
  if (selected) showDetails(selected);
  await drawInset(inset).catch(() => { element('inset').hidden = true; });
}

function navigate(code: string) {
  const selected = /^\d{2}0000$/.test(code) ? '' : code;
  const next = { region: selected ? `${code.slice(0, 2)}0000` : code, selected };
  pending = pending.then(async () => {
    frame.setAttribute('aria-busy', 'true');
    setStatus('正在加载地图…');
    try {
      await drawView(next);
      setStatus();
    } catch (error) {
      console.error(error);
      setStatus(`暂无法加载${name(code)}，请检查网络连接。`, () => navigate(code));
    } finally {
      frame.removeAttribute('aria-busy');
    }
  });
}

function goUp() {
  if (frame.hasAttribute('aria-busy')) return;
  if (current.selected) navigate(current.region);
  else if (current.region !== national) navigate(national);
}

function pickCode(event: MouseEvent) {
  const rect = mapElement.getBoundingClientRect();
  const canvas = mapElement.querySelector('canvas')!;
  const info = map.pick([
    (event.clientX - rect.left) * canvas.width / rect.width,
    (event.clientY - rect.top) * canvas.height / rect.height,
  ]);
  return info?.layer.id === 'areas' ? String(info.featureId) : '';
}

async function initialize() {
  await map.ready;
  await Promise.all([
    map.addLayer({ id: 'context', type: 'polygon', data: collection(), getFillColor: { field: 'color' } }),
    map.addLayer({ id: 'areas', type: 'polygon', data: collection(), getFillColor: { field: 'color' }, onHover: highlight }),
    map.addLayer({ id: 'lines', type: 'line', data: collection(), getColor: { field: 'color' }, getWidth: { field: 'width' } }),
    map.addLayer({ id: 'centers', type: 'point', data: collection(), getRadius: 2, getFillColor: '#344e69' }),
    map.addLayer({ id: 'labels', type: 'text', data: collection(), getText: { field: 'label' }, getSize: { field: 'size' },
      getColor: { field: 'color' }, fontFamily: 'sans-serif', getOffset: [0, -7], outlineColor: '#ffffff' }),
    map.addLayer({ id: 'place-labels', type: 'text', data: collection(), getText: { field: 'label' }, getSize: { field: 'size' },
      getColor: { field: 'color' }, fontFamily: 'sans-serif', outlineColor: '#ffffff', collision: true,
      getAnchor: { field: 'anchor' }, getOffset: { field: 'offset' }, getPriority: { field: 'priority' } }),
  ]);
  navigate(national);
}

let press: [number, number] | undefined;
let dragged = false;
let firstClick = '';
mapElement.addEventListener('pointerdown', (event) => {
  press = [event.clientX, event.clientY];
  dragged = false;
});
mapElement.addEventListener('pointermove', (event) => {
  if (press && Math.hypot(event.clientX - press[0], event.clientY - press[1]) > 5) dragged = true;
});
mapElement.addEventListener('lostpointercapture', () => { press = undefined; });
mapElement.addEventListener('click', (event) => {
  if (event.detail > 1) return;
  firstClick = '';
  if (dragged || frame.hasAttribute('aria-busy')) return;
  firstClick = pickCode(event);
  if (!firstClick) goUp();
});
mapElement.addEventListener('dblclick', (event) => {
  if (!firstClick || dragged || frame.hasAttribute('aria-busy')) return;
  const code = pickCode(event);
  if (code === firstClick && code !== (current.selected || current.region)) {
    navigate(code);
  }
});
frame.addEventListener('click', (event) => {
  if (event.target === frame && !regionalImage.hidden && event.detail <= 1) goUp();
});
element('zoom-in').onclick = () => map.setZoom(Math.min(24, map.getZoom() + 0.75));
element('zoom-out').onclick = () => map.setZoom(Math.max(-10, map.getZoom() - 0.75));
element('reset').onclick = fitView;

void initialize().catch((error: unknown) => {
  console.error(error);
  setStatus('地图初始化失败。', () => window.location.reload());
});
