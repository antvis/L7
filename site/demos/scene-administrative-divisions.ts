import { Map as L7Map, type Feature, type FeatureId, type FeatureState, type PickInfo } from '@antv/l7';
import {
  annotations, bounds, categoryFromName, codeOf, collection, colorOf, countyColors, countyDetails, dataset, districtIndex,
  isArea, isPrefecture, isProvince, mapAnnotations, national, outline, parentOf, provinceOf, sourceUrl,
  type CountyDetails, type District,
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
    <button id="county-mode" type="button" aria-pressed="false">显示<br />县级</button>
    <details id="legend" hidden>
      <summary>图层</summary>
      <fieldset id="categories"><legend>县级行政区分类</legend><small id="category-source" hidden>原站属性暂缺，分类按名称推断。</small></fieldset>
    </details>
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
  .district-tools > button, #legend summary { min-width: 38px; min-height: 32px; border: 1px solid #d4dce2; color: #24455e; background: #fff; border-radius: 4px; }
  .district-tools > button:hover, #legend summary:hover { background: #edf5fa; }
  .district-tools > button:nth-child(-n+3) { font-size: 19px; line-height: 1; }
  #legend summary { list-style: none; display: grid; place-items: center; }
  #categories { position: absolute; top: 82px; left: 42px; width: max-content; border: 1px solid #d4dce2; background: #fff; padding: 5px 10px 9px; }
  #category-source { display: block; margin-bottom: 4px; color: #587084; }
  #categories label { display: flex; align-items: center; gap: 5px; padding-block: 2px; }
  .swatch { width: 13px; height: 13px; border: 1px solid #6a727a55; }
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
const legend = element<HTMLDetailsElement>('legend');
const countyMode = element<HTMLButtonElement>('county-mode');

const map = new L7Map({ container: mapElement, map: { type: 'none', center: [104.2, 32], zoom: 3, wrapLongitude: false } });
let insetMap: L7Map | undefined;
const districts = new Map<string, District>();
const enabled = new Set(Object.keys(countyColors));
const images = new Set(['710000', '810000', '820000']);
const childless = new Set(['441900', '442000', '460300', '460400', '620200']);
const countyInfoCache = new Map<string, Promise<CountyDetails>>();
let current = { region: national, showCounties: false, selected: '' };
let areasByCode = new Map<string, Feature[]>();
let regionFeatures: Feature[] = [];
let currentDetails: CountyDetails = {};
let pending = Promise.resolve();
let hoverCode = '';

function name(code: string) {
  return code === national ? '全国' : districts.get(code)?.cName ?? code;
}

function detailsFor(code: string) {
  if (!countyInfoCache.has(code)) {
    countyInfoCache.set(code, countyDetails(code).catch((error: unknown) => {
      countyInfoCache.delete(code);
      throw error;
    }));
  }
  return countyInfoCache.get(code)!;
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

function showDetails(code: string, row?: string[]) {
  const heading = document.createElement('strong');
  heading.textContent = name(code);
  const close = document.createElement('button');
  close.textContent = '×';
  close.setAttribute('aria-label', '关闭区划详情');
  close.onclick = () => { detailPanel.hidden = true; };
  const list = document.createElement('dl');
  const fields = [['行政区划代码', code], ['类别', row?.[6]], ['政府驻地', row?.[1]],
    ['人口（万人）', row?.[2]], ['陆地面积（平方公里）', row?.[3]], ['区号', row?.[4]], ['邮政编码', row?.[5]],
    ['地级归属', row?.[8]], ['省级归属', row?.[7]]];
  for (const [key, value] of fields) {
    if (!value) continue;
    const term = document.createElement('dt');
    term.textContent = key!;
    const description = document.createElement('dd');
    description.textContent = value;
    list.append(term, description);
  }
  detailPanel.replaceChildren(heading, close, list);
  detailPanel.hidden = false;
}

function updateNavigation() {
  const { region, selected, showCounties } = current;
  const path = [national];
  if (region !== national) path.push(provinceOf(region));
  if (isPrefecture(region)) path.push(region);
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
  countyMode.hidden = images.has(region) || childless.has(region);
  countyMode.innerHTML = showCounties ? '返回<br />区划' : '显示<br />县级';
  countyMode.setAttribute('aria-pressed', String(showCounties));
  legend.hidden = !showCounties;
  legend.open = false;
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

function paintStates(codes: Iterable<string>, updateLines = false) {
  const areas = new Map<FeatureId, FeatureState | null>();
  const lines = new Map<FeatureId, FeatureState | null>();
  for (const code of codes) {
    const feature = areasByCode.get(code)?.[0];
    if (!feature) continue;
    const type = String(feature.properties?.category ?? '');
    const visible = !type || enabled.has(type);
    const color = code === hoverCode ? '#99ffff' : code === current.selected ? '#efbb6d' : undefined;
    areas.set(code, !visible || color ? { visible, color } : null);
    if (updateLines) lines.set(code, visible ? null : { visible });
  }
  map.setFeatureStates('areas', areas);
  if (updateLines) map.setFeatureStates('lines', lines);
}

async function drawInset(region: string, showCounties: boolean) {
  const source = region === '460000' ? (showCounties ? 'nanhai_xian' : 'hainan') : region === '441500' ? '441500_Futu' : '';
  const inset = element('inset');
  inset.hidden = true;
  if (!source) return;
  const features = (await dataset(source)).filter((feature) => {
    const code = codeOf(feature);
    return isArea(feature) && (code === 'daodian' || /^\d{6}$/.test(code));
  });
  if (!features.length) return;
  const land = features.map((feature) => ({ ...feature, properties: { color: colorOf(feature) || '#c6e1d4' } }));
  inset.hidden = false;
  element('inset-label').textContent = region === '460000' ? '南海诸岛' : '东沙群岛';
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
  const { region, selected, showCounties } = next;
  const country = region === national;
  const image = images.has(region);
  if (image) {
    const src = sourceUrl(`images/map/${region}.png`);
    const picture = new Image();
    picture.src = src;
    await picture.decode();
    regionalImage.src = src;
    regionalImage.alt = `${name(region)}行政区划图`;
  } else {
    const source = country ? (showCounties ? 'xian_quanguo' : 'quanguo') : showCounties ? `${provinceOf(region)}_xian` : region;
    const [raw, paths, centers, info] = await Promise.all([
      dataset(source),
      showCounties ? Promise.resolve([]) : annotations(`${source}_Line`).catch(() => []),
      showCounties ? Promise.resolve([]) : annotations(`${source}_Point`).catch(() => []),
      showCounties || selected ? detailsFor(country ? national : provinceOf(region)).catch(() => ({} as CountyDetails)) : Promise.resolve({} as CountyDetails),
    ]);
    currentDetails = info;
    element('category-source').hidden = Object.keys(info).length > 0;
    const matches = (code: string) => country || code.startsWith(region.slice(0, isProvince(region) ? 2 : 4));
    const areas: Feature[] = [];
    const context: Feature[] = [];
    const outlines: Feature[] = [];
    highlight(null);
    areasByCode = new Map();
    regionFeatures = [];
    for (const feature of raw) {
      if (!isArea(feature)) continue;
      const code = codeOf(feature);
      const district = districts.get(code);
      const local = district && matches(code);
      if (local) regionFeatures.push(feature);
      if (local && (selected ? code === selected : code !== region || childless.has(region))) {
        const category = showCounties ? info[code]?.[6] ?? categoryFromName(district) : '';
        const color = (showCounties && countyColors[category]) || colorOf(feature) || '#d3dfd7';
        const styled = { ...feature, id: code, properties: { code, category, color } };
        areas.push(styled);
        const group = areasByCode.get(code) ?? [];
        group.push(styled);
        areasByCode.set(code, group);
        outlines.push(...outline(feature, showCounties ? '#a3a6a5' : '#ffffff', showCounties ? 0.52 : 0.82)
          .map((line) => ({ ...line, id: code })));
      } else if (code === 'daodian' || code === 'shuimian' || code === '632899') {
        context.push({ ...feature, properties: { color: code === 'daodian' ? '#006fbd' : code === 'shuimian' ? '#98c9f7' : '#d3d3d3' } });
      } else if (district || code === 'fanwei' || code === '000000') {
        outlines.push(...outline(feature, '#828b91', code === region ? 1 : 0.65));
      }
    }
    const notes = mapAnnotations(paths, centers, country, mapElement.clientWidth < 600);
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
    paintStates(areasByCode.keys(), true);
    fitView();
  }
  detailPanel.hidden = !selected;
  if (selected) showDetails(selected, currentDetails[selected]);
  await drawInset(region, showCounties).catch(() => { element('inset').hidden = true; });
}

function navigate(code: string, showCounties = false) {
  if (code !== national && !districts.has(code)) return;
  const selected = code.endsWith('00') ? '' : code;
  const next = { region: selected ? parentOf(code, districts) : code, showCounties, selected };
  pending = pending.then(async () => {
    frame.setAttribute('aria-busy', 'true');
    setStatus('正在加载地图…');
    try {
      await drawView(next);
      setStatus();
    } catch (error) {
      console.error(error);
      setStatus(`暂无法加载${name(code)}，请检查原站连接。`, () => navigate(code, showCounties));
    } finally {
      frame.removeAttribute('aria-busy');
    }
  });
}

function goUp() {
  if (frame.hasAttribute('aria-busy')) return;
  if (current.selected) navigate(current.region, current.showCounties);
  else if (current.region !== national) navigate(parentOf(current.region, districts));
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
  setStatus('正在加载行政区划索引…');
  const [index] = await Promise.all([districtIndex(), map.ready]);
  for (const district of index) districts.set(district.code, district);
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
    navigate(code, current.showCounties && !code.endsWith('00'));
  }
});
frame.addEventListener('click', (event) => {
  if (event.target === frame && !regionalImage.hidden && event.detail <= 1) goUp();
});
element('zoom-in').onclick = () => map.setZoom(Math.min(24, map.getZoom() + 0.75));
element('zoom-out').onclick = () => map.setZoom(Math.max(-10, map.getZoom() - 0.75));
element('reset').onclick = fitView;
countyMode.onclick = () => navigate(current.selected || current.region, !current.showCounties);
for (const [category, color] of Object.entries(countyColors)) {
  const box = document.createElement('input');
  box.type = 'checkbox';
  box.checked = true;
  const swatch = document.createElement('span');
  swatch.className = 'swatch';
  swatch.style.background = color;
  const label = document.createElement('label');
  label.append(box, swatch, category);
  element('categories').append(label);
  box.onchange = () => {
    if (box.checked) enabled.add(category);
    else enabled.delete(category);
    highlight(null);
    const codes = [...areasByCode].filter(([, features]) => features[0].properties?.category === category).map(([code]) => code);
    paintStates(codes, true);
  };
}

void initialize().catch((error: unknown) => {
  console.error(error);
  setStatus('地图初始化失败。', () => window.location.reload());
});
