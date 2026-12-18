import type { Feature, FeatureCollection } from '@antv/l7';
import lifeData from '../data/life-stages.json';
import workData from '../data/works.geojson?raw';

export type Coordinates = [number, number];
export type Citation = { title: string; url: string };
export type Stage = (typeof lifeData.stages)[number];
export type Work = {
  id: string;
  geometry: { type: 'Point'; coordinates: Coordinates } | null;
  properties: {
    year: number; title: string; genre: string; excerpt: string; historicalPlace: string;
    modernPlace?: string; dateNote?: string; note?: string; lunarMonth?: number; lunarDay?: number;
    fullText?: { preface?: string; paragraphs: string[]; source: string };
    sources: string[]; coordinateSource?: string;
  };
};
export type Stop = { id: string; name: string; modern: string; coordinates: Coordinates };
export type Visit = { stop: Stop; year: number };
export type Frame = { year: number; work?: Work };

export const life = lifeData;
export const works = JSON.parse(workData) as { features: Work[]; sources: Record<string, Citation> };

export const chapters = [
  { from: 1037, to: 1055, focus: 1037, name: '眉山少年', intro: '在眉山长大，先从乡里师长读书，也受父母教导。故乡是他早年的主要生活地，不是逐年的行迹记录。' },
  { from: 1056, to: 1070, focus: 1056, name: '出蜀入仕', intro: '与弟弟随父赴京，登进士第。凤翔初仕之后，又因亲丧归蜀，直到服除才重回汴京。' },
  { from: 1071, to: 1079, focus: 1071, name: '州郡辗转', intro: '从杭州通判到密州、徐州知州。最后一站湖州，却因一篇谢表和旧作卷入乌台诗案。' },
  { from: 1080, to: 1084, focus: 1082, name: '谪居黄州', intro: '乌台诗案后，苏轼被贬黄州。从定惠院迁居临皋，访沙湖、游赤壁，诗词也记下了这段日常。' },
  { from: 1085, to: 1093, focus: 1085, name: '还朝再出', intro: '自登州召还入朝，后来再知杭州。颍州、扬州、定州，都是他再次出任地方官的去处。' },
  { from: 1094, to: 1096, focus: 1094, name: '南谪惠州', intro: '离开定州南下，辗转至惠州安置。初到、食荔与悼亡，都留在这一时期的诗里。' },
  { from: 1097, to: 1099, focus: 1097, name: '远徙儋州', intro: '告别岭南，再渡海至昌化军。在儋州教读、作和陶诗，后来迁入桄榔庵。' },
  { from: 1100, to: 1101, focus: 1100, name: '渡海北归', intro: '渡海北返，途经岭南、赣地，最后病逝常州。晚年的题像诗回望黄州、惠州、儋州。' },
];

const additionalPlaces: [string, string, string, Coordinates][] = [
  ['meishan', '眉山', '四川眉山', [103.8459, 30.0489]],
  ['chengdu', '成都', '四川成都', [104.0667, 30.6667]],
  ['fengxiang', '凤翔', '陕西宝鸡凤翔', [107.3886, 34.5239]],
  ['leshan', '嘉州', '四川乐山', [103.75, 29.56]],
  ['yichang', '峡州', '湖北宜昌', [111.27, 30.70]],
  ['jingzhou', '江陵', '湖北荆州', [112.19, 30.35]],
  ['chenzhou', '陈州', '河南周口淮阳', [114.8784, 33.7321]],
  ['jinling', '金陵', '江苏南京', [118.79, 32.05]],
  ['changzhou', '常州', '江苏常州', [119.9636, 31.7736]],
  ['yangzhou', '扬州', '江苏扬州', [119.44, 32.40]],
  ['dingzhou', '定州', '河北定州', [114.9868, 38.5140]],
  ['ganzhou', '虔州', '江西赣州', [114.93, 25.86]],
];

const existingPlaces: [string, string, string][] = [
  ['zhengzhou', '郑州', '1061-zhengzhou-farewell'], ['hengqu', '横渠', '1062-hengqu-chongshou-temple'],
  ['zhenjiang', '润州', '1071-jinshan-temple'], ['hangzhou', '杭州', '1072-wanghu-tower'],
  ['mizhou', '密州', '1075-mizhou-dream'], ['xuzhou', '徐州', '1078-xuzhou-yellow-tower'],
  ['huzhou', '湖州', '1079-huzhou-memorial'], ['kaifeng', '汴京', '1079-bianjing-prison-1'],
  ['huangzhou', '黄州', '1080-huangzhou-arrival'], ['xishui', '蕲水', '1082-xishui-qingquan-temple'],
  ['lushan', '庐山', '1084-lushan-xilin-temple'], ['dengzhou', '登州', '1085-dengzhou-mirage'],
  ['yingzhou', '颍州', '1091-yingzhou-snow'], ['huizhou', '惠州', '1094-huizhou-arrival'],
  ['danzhou', '儋州', '1097-danzhou-farming'],
];

export const stops: Stop[] = [
  ...additionalPlaces.map(([id, name, modern, coordinates]) => ({ id, name, modern, coordinates })),
  ...existingPlaces.flatMap(([id, name, workId]) => {
    const work = works.features.find((item) => item.id === workId);
    return work?.geometry ? [{ id, name, modern: work.properties.modernPlace ?? name, coordinates: work.geometry.coordinates }] : [];
  }),
];

const stopsById = new Map(stops.map((stop) => [stop.id, stop]));
const visitYears: [number, ...string[]][] = [
  [1037, 'meishan'], [1055, 'chengdu'], [1056, 'kaifeng'], [1057, 'meishan'],
  [1059, 'leshan', 'yichang'], [1060, 'jingzhou', 'kaifeng'], [1061, 'zhengzhou', 'fengxiang'],
  [1062, 'hengqu'], [1065, 'kaifeng'], [1067, 'meishan'], [1069, 'kaifeng'],
  [1071, 'chenzhou', 'yingzhou', 'zhenjiang', 'hangzhou'], [1074, 'mizhou'], [1077, 'xuzhou'],
  [1079, 'huzhou', 'kaifeng'], [1080, 'huangzhou'], [1084, 'lushan', 'jinling'],
  [1085, 'changzhou', 'dengzhou', 'kaifeng'], [1089, 'hangzhou'], [1091, 'kaifeng', 'yingzhou'],
  [1092, 'yangzhou', 'kaifeng'], [1093, 'dingzhou'], [1094, 'huizhou'], [1097, 'danzhou'],
  [1101, 'ganzhou', 'changzhou'],
];

export const visits: Visit[] = visitYears.flatMap(([year, ...ids]) => ids.flatMap((id) => {
  const stop = stopsById.get(id);
  return stop ? [{ stop, year }] : [];
}));

const journeyNotes = [
  { from: 1059, to: 1060, text: '沿岷江出蜀，经嘉州，乘舟过三峡、至峡州，抵江陵后改走陆路北上。', refs: ['southern-journey', 'southern-journey-chronology'] },
  { from: 1071, to: 1071, text: '自汴京南下，在陈州见苏辙，到颍州见欧阳修，途经润州游金山寺，再至杭州。', refs: ['chronology', 'route-research'] },
  { from: 1084, to: 1084, text: '离黄州后游庐山，到金陵拜会王安石。汝州是调令所指，并非实际任所。', refs: ['chronology', 'ruzhou-not-assumed'] },
  { from: 1097, to: 1097, text: '离惠州后与苏辙在藤州相见，后来渡海抵昌化军。不依据任命或示意图推补完整航线。', refs: ['chronology', 'danzhou-local'] },
];

export const article: Citation = {
  title: '历史地理探索：东坡行迹手绘地图详解（途经线索，非编年依据）',
  url: 'https://zhuanlan.zhihu.com/p/1949997911153808702',
};

export function getJourney(year: number) {
  return journeyNotes.find(({ from, to }) => from <= year && year <= to);
}

export function stagesFor(year: number): Stage[] {
  return life.stages.filter(({ fromYear, toYear }) => fromYear <= year && year <= toYear);
}

export function framesFor(allWorks: Work[], from: number, to: number): Frame[] {
  const byYear = new Map<number, Work[]>();
  for (const work of allWorks) {
    const year = work.properties.year;
    const entries = byYear.get(year) ?? [];
    entries.push(work);
    byYear.set(year, entries);
  }
  return Array.from({ length: to - from + 1 }, (_, index) => {
    const year = from + index;
    return byYear.get(year)?.map((work) => ({ year, work })) ?? [{ year }];
  }).flat();
}

function hasDatedLocation(stages: Stage[]) {
  return stages.some(({ kind, fromYear, toYear }) => kind !== 'regional-context' && (kind !== 'event' || fromYear === toYear));
}

export function isEarlyContext(year: number) {
  const stages = stagesFor(year);
  return stages.some(({ id }) => id === 'meishan-upbringing') && !hasDatedLocation(stages);
}

export function locationFor(frame: Frame, override?: Stop): Stop | undefined {
  if (override) return override;
  const { work, year } = frame;
  if (work) {
    const p = work.geometry?.coordinates;
    return p ? stops.find(({ coordinates }) => coordinates[0] === p[0] && coordinates[1] === p[1]) : undefined;
  }
  if (!hasDatedLocation(stagesFor(year))) return isEarlyContext(year) ? stopsById.get('meishan') : undefined;
  for (let index = visits.length - 1; index >= 0; index--) {
    if (visits[index].year <= year) return visits[index].stop;
  }
  return undefined;
}

export function routeFor(year: number, stop?: Stop) {
  const sameYearStop = visits.findIndex((item) => item.year === year && item.stop.id === stop?.id);
  const seen = sameYearStop >= 0 ? visits.slice(0, sameYearStop + 1) : visits.filter((item) => item.year <= year);
  const past: Feature[] = [];
  const future: Feature[] = [];
  const leg: Feature[] = [];
  const used = new Set<string>();
  for (let i = 1; i < visits.length; i++) {
    const from = visits[i - 1].stop;
    const to = visits[i].stop;
    if (from.id === to.id) continue;
    const traveled = i < seen.length;
    const segment: Feature = {
      type: 'Feature', geometry: { type: 'LineString', coordinates: [from.coordinates, to.coordinates] },
      properties: { traveled },
    };
    if (i === seen.length - 1 && to.id === stop?.id) leg.push(segment);

    // A return along the same segment does not turn it back into untraveled ground.
    const key = [from.id, to.id].sort().join(':');
    if (used.has(key)) continue;
    used.add(key);
    (traveled ? past : future).push(segment);
  }
  return { seen, route: future.concat(past), leg };
}

export function collection(features: Feature[]): FeatureCollection {
  return { type: 'FeatureCollection', features };
}
