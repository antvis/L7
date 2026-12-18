# 东坡行旅图

独立工具页 `/maps/sushi/`，从 `site/` 运行 `npm run dev` 即可预览。

- 播放直接读取 [`life-stages.json`](data/life-stages.json) 和 [`works.geojson`](data/works.geojson)，没有作品的年份仍有一帧，有多首作品则依记录次序逐首播放。作品地点未定时，不以生平驻地代替作品落点。其他字段见[资料说明](data/README.md)。
- 站点是城区、县城或历史地点的现代参考位置。作品已有的点从 GeoJSON 复用；其他城市参考 [GeoNames](https://www.geonames.org/)（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)）及 [UNGEGN](https://ungegn.un.org/dashboard/)。连线只表示所选站点的先后，不是历史道路或实际航线。
- [知乎行迹文章](https://zhuanlan.zhihu.com/p/1949997911153808702)用于查找候选途经地；详情中的线索采用年谱、《南行前集叙》和行踪研究可互证的部分。未采用文章的里程、全程复原或与年谱冲突的凤翔到任年份。
- 底图复用 [Natural Earth 陆地](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/)和[江山时序地形及河湖](../../public/atlas-data/NOTICE.md)，将地形阴影转成半透明墨色。河湖为示意，无行政疆界复原。
- `handscroll.jpg` 为克利夫兰艺术博物馆开源藏品 [溪山无尽图（1953.126）](https://www.clevelandart.org/art/1953.126)的网页尺寸图片，许可 CC0，不用作地理依据。
- 分享封面 [`sushi-preview.jpg`](../../public/atlas-data/sushi-preview.jpg) 使用同一件 CC0 藏品的局部和原创排版，不含地形图截屏。

## 素材与权利边界

- 宋代原文与现代整理、标点、译注、排版和录音的权利不同。这里保留原文及所据版本，不转载现代译注、研究正文或录音。再次分发前应逐篇确认现代整理文字及 Wikisource 等转录的适用条款；引用链接不等于取得转载授权。
- [底图来源与许可](../../public/atlas-data/NOTICE.md) 随站点发布，江山时序地形的水墨效果保留上游素材来源和 GPL-3.0 许可，不把这些素材改标成项目代码的 MIT 许可。
- 地图点线用作历史示意；著作权核对不替代部署地适用的公开地图审核或内容要求。
