import { Map } from '@antv/l7';

// 插画保持北向，东侧略微拉宽至高架，景点坐标不随插画变化。
const bounds = [120.120766, 30.19975091, 120.1728, 30.276777];
const lakeBounds = [[120.120, 30.226], [120.161, 30.263]];

const colors = {
  bridge: '#b65e3b', island: '#327b71', lotus: '#a95c73',
  pavilion: '#526d80', tower: '#934941', hill: '#64814b',
};
// 景点使用高德地点坐标，不随插画的配准位置移动。
const places = [
  [120.137960, 30.243880, 'bridge', '苏堤春晓', '苏东坡疏浚西湖所筑长堤，六桥烟柳纵贯南北。'],
  [120.133333, 30.249287, 'lotus', '曲院风荷', '西湖西北隅，夏日荷香满院。'],
  [120.146210, 30.252038, 'pavilion', '平湖秋月', '孤山东南隅的临湖楼轩，秋夜泛舟湖上，月色与湖光相接。'],
  [120.151347, 30.258151, 'bridge', '断桥残雪', '白堤东端起点，冬雪初霁时桥拱半隐。'],
  [120.156326, 30.240389, 'pavilion', '柳浪闻莺', '湖东南滨湖绿地，春风柳丝拂面，莺声婉转。'],
  [120.140186, 30.230702, 'lotus', '花港观鱼', '苏堤南段西侧的花港公园，园内红鱼池锦鲤成群。'],
  [120.148835, 30.231725, 'tower', '雷峰夕照', '夕照山巅的雷峰塔，塔影入湖即“雷峰夕照”。'],
  [120.145369, 30.238845, 'island', '三潭印月', '湖中石塔三座，月夜塔孔映水成三十三个月亮。'],
  [120.122581, 30.247511, 'hill', '双峰插云', '洪春桥畔的御碑亭标示观景处，南北高峰遥相对望。'],
  [120.148634, 30.229094, 'pavilion', '南屏晚钟', '净慈寺的南屏晚钟，暮色中钟声悠远，回荡山湖之间。'],
  [120.148084, 30.260999, 'tower', '宝石山·保俶塔', '宝石山巅的纤秀砖塔，是西湖轮廓线上的标志。'],
];
const points = {
  type: 'FeatureCollection',
  features: places.map(([longitude, latitude, kind, name, description]) => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [longitude, latitude] },
    properties: { name, description, color: colors[kind] },
  })),
};

// 独立运行时，请先加载高德 JS API。
const map = new Map({
  container: 'map',
  map: (container) => new window.AMap.Map(container, {
    center: [120.144, 30.244], zoom: 14, viewMode: '2D',
    mapStyle: 'amap://styles/normal',
  }),
});
await map.ready;
const fitLake = () => map.fitBounds(lakeBounds, { padding: 40 });
fitLake();

await map.addLayer({
  id: 'watercolor', type: 'bitmap',
  image: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/west-lake-watercolor.jpg',
  bounds,
});

const content = document.createElement('div');
const title = document.createElement('strong');
const description = document.createElement('div');
content.style.cssText = 'width:min(200px, 55vw);line-height:1.5;padding-block:4px;';
content.append(title, description);
const popup = await map.addComponent({
  id: 'landmark', type: 'popup', coordinates: [120.144, 30.244],
  content, visible: false, closeButton: false, offsetY: -10,
});
content.closest('.l7-popup')?.style.setProperty('pointer-events', 'none');

await map.addLayer({
  id: 'landmark-points', type: 'point', data: points, pickable: true,
  radius: 5.5, fill: { field: 'color' }, stroke: '#fffdf4', strokeWidth: 1.5,
  onHover: (hit) => {
    if (!hit) return popup.update({ visible: false });
    const { geometry: { coordinates }, properties } = points.features[hit.featureIndex];
    title.textContent = properties.name;
    description.textContent = properties.description;
    popup.update({ coordinates, visible: true });
  },
});
await map.addLayer({
  id: 'landmark-labels', type: 'text', data: points, pickable: false,
  text: { field: 'name' }, fontSize: 12, fontWeight: '500', collision: true,
  anchor: [0.5, 1], offset: [0, -9], fill: '#294339', haloColor: '#fffdf4',
});

await map.addComponent({
  id: 'navigation', type: 'control', position: 'top-right', offsetX: -12, offsetY: 12,
  buttons: ['zoom-in', 'zoom-out', {
    id: 'fit-lake', label: '返回西湖全景', icon: '↺',
    onClick: () => { popup.update({ visible: false }); fitLake(); },
  }],
});
