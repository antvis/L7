import { BookOpen, createIcons, ExternalLink, Minus, Navigation, Pause, Play, Plus, RotateCcw, Scan, SkipBack, SkipForward, Star, X } from 'lucide';
import { createMapView } from './map-view';
import { createTraveler } from './traveler';
import { article, chapters, framesFor, getJourney, isEarlyContext, life, locationFor, stagesFor, visits, works, type Citation, type Frame, type Stop } from './utils';

createIcons({ icons: { BookOpen, ExternalLink, Minus, Navigation, Pause, Play, Plus, RotateCcw, Scan, SkipBack, SkipForward, Star, X } });

const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const button = (id: string) => byId<HTMLButtonElement>(id);
const mapContainer = byId('map');
const mapPanel = mapContainer.parentElement!;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const scrubber = byId<HTMLInputElement>('year');
const rateButtons = byId('speed').querySelectorAll('button');
const workList = byId('work-list');
const dialog = byId<HTMLDialogElement>('sources');
const reading = byId<HTMLDialogElement>('reading');
const readWork = button('read-work');
const frames = framesFor(works.features, life.fromYear, life.toYear);
const firstFrameByYear = new Map<number, number>();
frames.forEach(({ year }, index) => { if (!firstFrameByYear.has(year)) firstFrameByYear.set(year, index); });

const stageKinds = { base: '驻地', event: '事件', travel: '行旅', 'regional-context': '概况' } as Record<string, string>;
const chapterNumerals = ['一', '二', '三', '四', '五', '六', '七', '八'];
const bottomSources: Citation[] = [
  article,
  { title: 'DeanChensj / 江山时序：地形、河湖与 GPL-3.0 授权说明', url: '/atlas-data/NOTICE.md' },
  { title: 'Natural Earth：公共领域陆地轮廓', url: 'https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/' },
  { title: 'GeoNames：现代城市参考位置（CC BY 4.0，坐标经舍入）', url: 'https://www.geonames.org/' },
  { title: '联合国地名专家组：现代城市参考位置', url: 'https://ungegn.un.org/dashboard/cities/' },
  { title: '© OpenStreetMap contributors：横渠镇现代参考位置（经 Mapcarta）', url: 'https://www.openstreetmap.org/copyright' },
  { title: '克利夫兰艺术博物馆：溪山无尽图（开放共享）', url: 'https://www.clevelandart.org/art/1953.126' },
  { title: '台北故宫博物院：《宋人画苏轼像》轴（人物巾帽参考）', url: 'https://digitalarchive.npm.gov.tw/Collection/Detail/1458?dep=P' },
];

let current = 0;
let lastYear = 0;
let playing = false;
let speed = 1;
let timer: number | undefined;
let view: Awaited<ReturnType<typeof createMapView>> | undefined;
const traveler = createTraveler(mapPanel, (point) => view?.project(point) ?? null);
let focusedStop: Stop | undefined;
let travelFrame = 0;
let travelTime: number | undefined;
let trip: { next: number; from: Stop; to: Stop; elapsed: number; bySea: boolean } | undefined;

const chapterButtons = chapters.map((chapter, index) => {
  const element = document.createElement('button');
  const number = document.createElement('span');
  const name = document.createElement('span');
  element.type = 'button';
  number.className = 'chapter-number';
  number.textContent = String(index + 1).padStart(2, '0');
  name.textContent = chapter.name;
  element.append(number, name);
  element.onclick = () => selectYear(chapter.focus);
  return element;
});
byId('chapters').append(...chapterButtons);

function links(entries: Citation[]) {
  return [...new Map(entries.map((entry) => [entry.url, entry])).values()].map(({ title, url }) => {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = url;
    link.textContent = title;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    li.append(link);
    return li;
  });
}

byId('map-sources').append(...links(bottomSources));

function fillSources(frame: Frame) {
  const stageRefs = stagesFor(frame.year).flatMap((stage) => stage.sources);
  stageRefs.push(...(getJourney(frame.year)?.refs ?? []));
  const workRefs = frame.work?.properties.sources ?? [];
  const dataReferences = [...workRefs];
  if (frame.work?.properties.fullText) dataReferences.push(frame.work.properties.fullText.source);
  if (frame.work?.properties.coordinateSource) dataReferences.push(frame.work.properties.coordinateSource);
  byId('sources-year').textContent = `${frame.year} 年 · ${frame.work ? '生平、选中作品与坐标' : '生平记录'}`;
  byId('source-list').replaceChildren(...links([
    ...dataReferences.map((ref) => works.sources[ref]),
    ...stageRefs.map((ref) => (life.sources as Record<string, Citation>)[ref]),
  ].filter(Boolean)));
}

for (const id of ['sources-open', 'year-sources']) {
  button(id).onclick = () => {
    setPlaying(false);
    fillSources(frames[current]);
    dialog.showModal();
  };
}

readWork.onclick = () => {
  const work = frames[current].work?.properties;
  if (!work?.fullText) return;
  setPlaying(false);
  const { preface, paragraphs, source } = work.fullText;
  byId('reading-title').textContent = work.title;
  byId('reading-meta').textContent = `苏轼 · ${work.year} 年 · ${work.historicalPlace}`;
  byId('reading-preface').textContent = preface ?? '';
  byId('reading-preface').hidden = !preface;
  byId('reading-text').replaceChildren(...paragraphs.map((text) => {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    return paragraph;
  }));
  const citation = works.sources[source];
  const link = byId<HTMLAnchorElement>('reading-source');
  link.href = citation.url;
  link.textContent = citation.title;
  reading.showModal();
};

function renderYear(frame: Frame) {
  const { year } = frame;
  const index = chapters.findIndex(({ from, to }) => from <= year && year <= to);
  const chapter = chapters[index];
  byId('active-year').textContent = String(year);
  byId('active-year').setAttribute('datetime', String(year));
  byId('chapter-index').textContent = `卷${chapterNumerals[index]}`;
  byId('chapter-range').textContent = `${chapter.from}–${chapter.to}`;
  byId('chapter-title').textContent = chapter.name;
  byId('chapter-intro').textContent = chapter.intro;
  chapterButtons.forEach((item, position) => {
    item.setAttribute('aria-pressed', String(position === index));
  });

  const start = firstFrameByYear.get(year)!;
  const contents = [];
  for (let i = start; frames[i]?.year === year; i++) {
    const candidate = frames[i].work;
    if (!candidate) continue;
    const item = document.createElement('button');
    const kind = document.createElement('span');
    const title = document.createElement('span');
    item.type = 'button';
    item.dataset.frame = String(i);
    kind.className = 'work-kind';
    kind.textContent = candidate.properties.genre;
    title.textContent = candidate.properties.title;
    item.append(kind, title);
    item.onclick = () => { setPlaying(false); show(i); };
    contents.push(item);
  }
  workList.replaceChildren(...contents);
  byId('works-count').textContent = String(contents.length).padStart(2, '0');
  byId('no-works').hidden = contents.length > 0;

  const stageEntries = stagesFor(year);
  byId('stage-count').textContent = String(stageEntries.length).padStart(2, '0');
  byId<HTMLDetailsElement>('stage-details').open = contents.length === 0;
  byId('stage-list').replaceChildren(...stageEntries.map((stage) => {
    const item = document.createElement('li');
    const name = document.createElement('strong');
    const info = document.createElement('p');
    name.textContent = `${stageKinds[stage.kind]} · ${stage.place}`;
    const isWindow = stage.kind === 'event' && stage.fromYear !== stage.toYear;
    info.textContent = [isWindow ? `${stage.fromYear}–${stage.toYear} 年间。` : '', stage.summary, stage.note].filter(Boolean).join(' ');
    item.append(name, info);
    return item;
  }));

  const journey = getJourney(year);
  const journeyDetails = byId<HTMLDetailsElement>('journey-details');
  journeyDetails.hidden = !journey;
  journeyDetails.open = Boolean(journey && !contents.length);
  byId('journey-text').textContent = journey?.text ?? '';
}

function renderWork(frame: Frame) {
  for (const item of workList.querySelectorAll('button')) {
    item.setAttribute('aria-pressed', String(Number(item.dataset.frame) === current));
  }
  const p = frame.work?.properties;
  byId('work-detail').hidden = !p;
  readWork.hidden = !p?.fullText;
  if (!p) return;
  byId('work-excerpt').textContent = p.excerpt;
  byId('work-location').textContent = `${p.historicalPlace}${frame.work?.geometry ? '' : ' · 未落点'}`;
  const date = p.lunarMonth ? `农历${p.lunarMonth}月${p.lunarDay ? `${p.lunarDay}日` : ''}。` : '';
  const note = [date, p.dateNote, p.note].filter(Boolean).join(' ');
  byId('work-note').textContent = note;
  byId('work-note').hidden = !note;
}

function updateMap(frame: Frame) {
  const stop = locationFor(frame, focusedStop);
  const endingStop = !stop && current === frames.length - 1 ? visits.at(-1)?.stop : undefined;
  const marker = stop ?? endingStop;
  const work = frame.work;
  byId('map-location').textContent = focusedStop ? `${focusedStop.name} · 行迹参照`
    : endingStop ? `${endingStop.name} · 生平终点${work ? '；此作未落点' : ''}`
    : work ? (work.geometry ? `${work.properties.historicalPlace} · ${work.properties.modernPlace ?? '现代参照'}` : `${work.properties.historicalPlace} · 未落点`)
    : isEarlyContext(frame.year) ? '眉山一带 · 早年概况，未逐年定位'
    : stop ? `${stop.name} · 今${stop.modern}` : '生平地点未定位';
  // A works frame and a manually picked visit can describe different places in the same year.
  const poem = !focusedStop || locationFor(frame)?.id === stop?.id ? work?.properties : undefined;
  if (marker) view?.revealStops(marker);
  traveler.arrive(marker, poem, Boolean(stop));
  return view?.show(frame.year, marker).catch((error) => {
    console.error(error);
    byId('map-status').textContent = '地图行迹暂不可用';
    byId('map-status').hidden = false;
  });
}

function show(index: number, stop?: Stop) {
  if (index < 0 || index >= frames.length) return;
  cancelAnimationFrame(travelFrame);
  trip = undefined;
  travelTime = undefined;
  current = index;
  focusedStop = stop;
  const frame = frames[index];
  const mapYear = byId('map-year');
  mapYear.textContent = `${frame.year} 年`;
  mapYear.setAttribute('datetime', String(frame.year));
  scrubber.value = String(frame.year);
  scrubber.setAttribute('aria-valuetext', `${frame.year} 年`);
  scrubber.style.setProperty('--progress', `${(frame.year - life.fromYear) / (life.toYear - life.fromYear) * 100}%`);
  button('previous').disabled = index === 0;
  button('next').disabled = index === frames.length - 1;
  if (lastYear !== frame.year) renderYear(frame);
  lastYear = frame.year;
  renderWork(frame);
  void updateMap(frame);
}

function selectYear(year: number, stop?: Stop) {
  setPlaying(false);
  show(firstFrameByYear.get(year) ?? 0, stop);
}

function selectStop(stop: Stop) {
  const distance = (year: number) => Math.abs(year - frames[current].year);
  const options = frames.flatMap((frame, index) => frame.work && locationFor(frame)?.id === stop.id ? [{ index, distance: distance(frame.year) }] : []);
  for (const visit of visits) {
    if (visit.stop.id === stop.id) options.push({ index: firstFrameByYear.get(visit.year)!, distance: distance(visit.year) });
  }
  const nearest = options.sort((a, b) => a.distance - b.distance)[0];
  if (!nearest) return;
  setPlaying(false);
  show(nearest.index, stop);
}

function scheduleNext() {
  window.clearTimeout(timer);
  if (!playing || trip) return;
  if (current === frames.length - 1) { setPlaying(false); return; }
  timer = window.setTimeout(advance, (frames[current].work ? 2350 : 1550) / speed);
}

function advance() {
  const next = current + 1;
  const from = locationFor(frames[current], focusedStop);
  const to = locationFor(frames[next]);
  if (!view || reducedMotion.matches || !from || !to || from.id === to.id) {
    show(next);
    scheduleNext();
    return;
  }
  const bySea = from.id === 'danzhou' || to.id === 'danzhou';
  trip = { next, from, to, elapsed: 0, bySea };
  view.revealStops(from, to);
  byId('map-location').textContent = `${from.name} → ${to.name} · ${bySea ? '渡海' : '行旅'}`;
  traveler.travel(from, to, 0, bySea);
  travelFrame = requestAnimationFrame(walk);
}

function walk(now: number) {
  if (!trip || !playing) return;
  trip.elapsed += (now - (travelTime ?? now)) * speed;
  travelTime = now;
  const progress = Math.min(1, trip.elapsed / (trip.bySea ? 1150 : 1780));
  if (progress >= 1 || reducedMotion.matches) {
    show(trip.next);
    scheduleNext();
    return;
  }
  traveler.travel(trip.from, trip.to, progress, trip.bySea);
  travelFrame = requestAnimationFrame(walk);
}

function setPlaying(value: boolean) {
  playing = value;
  const play = button('play');
  play.toggleAttribute('data-playing', value);
  play.title = play.ariaLabel = value ? '暂停' : '播放';
  byId('story-live').setAttribute('aria-live', value ? 'off' : 'polite');
  if (trip) {
    cancelAnimationFrame(travelFrame);
    travelTime = undefined;
    traveler.pause(!value);
    if (value) travelFrame = requestAnimationFrame(walk);
  }
  scheduleNext();
}

scrubber.oninput = () => selectYear(Number(scrubber.value));
for (const rate of rateButtons) {
  rate.onclick = () => {
    if (speed === Number(rate.value)) return;
    speed = Number(rate.value);
    rateButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === rate)));
    scheduleNext();
  };
}
button('restart').onclick = () => selectYear(life.fromYear);
button('previous').onclick = () => { setPlaying(false); show(current - 1); };
button('next').onclick = () => { setPlaying(false); show(current + 1); };
button('play').onclick = () => {
  if (!playing && current === frames.length - 1) show(0);
  setPlaying(!playing);
};

const requestedYear = Number(new URLSearchParams(location.search).get('year'));
show(firstFrameByYear.get(requestedYear) ?? 0);

createMapView(mapContainer, byId('map-pulse'), selectStop).then(async (map) => {
  view = map;
  map.onView(traveler.layout);
  await updateMap(frames[current]);
  byId('map-status').hidden = true;
  mapContainer.dataset.ready = 'true';
  for (const [id, action] of Object.entries({ 'zoom-in': () => map.zoom(0.5), 'zoom-out': () => map.zoom(-0.5), overview: map.fit })) {
    button(id).onclick = action;
    button(id).disabled = false;
  }
  const tilt = button('tilt');
  tilt.onclick = () => {
    const enabled = tilt.getAttribute('aria-pressed') !== 'true';
    map.tilt(enabled);
    tilt.setAttribute('aria-pressed', String(enabled));
  };
  tilt.disabled = false;
}).catch((error) => {
  console.error(error);
  byId('map-status').textContent = '地图加载失败，仍可浏览生平与作品。';
});
