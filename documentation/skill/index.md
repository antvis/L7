# Agent Skill

The L7 Agent Skill helps build interactive maps, work on existing L7 3.x apps, draw and edit GeoJSON features, and [analyze GeoJSON with or without a map](https://l7.antv.vision/documentation/analysis/index.md).

## Install the skill

Run this in your application directory to install the skill for your coding agent.

```bash
npx skills add https://github.com/antvis/L7/tree/v3/skills/antv-l7
```

## Example prompts

After installing the skill, share your GeoJSON file with your coding agent and send this prompt:

```text
Use $antv-l7 to turn night-markets.geojson into a night-market food trail.
Mark each stall with a point and color it by food category. On click, show the stall's name, signature dish, and opening hours in a popup.
```

For spatial analysis:

```text
Use $antv-l7 to count the stalls in night-markets.geojson within each district in districts.geojson. Return the district GeoJSON with a stallCount field.
```

The skill helps a coding agent build the application. To let an AI assistant operate a map that is already running, see the [WebMCP guide](https://l7.antv.vision/documentation/advanced/webmcp/index.md).

See also: [Skill source](https://github.com/antvis/L7/tree/v3/skills/antv-l7), [quick start](https://l7.antv.vision/documentation/quickstart/index.md), [live examples](https://l7.antv.vision/examples/index.md), and [llms.txt](/llms.txt).
