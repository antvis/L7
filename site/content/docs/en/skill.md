# Agent Skill

The L7 Agent Skill helps create viewable maps from data or work on an existing L7 3.x app. It includes a standalone HTML starter and recipes for built-in layers and the drawing component.

## Install the skill

Run this in your application directory to install the skill for your coding agent.

```bash
npx skills add https://github.com/antvis/L7/tree/v3/skills/antv-l7
```

## Example prompt

After installing the skill, share your GeoJSON file with your coding agent and send this prompt:

```text
Use $antv-l7 to turn night-markets.geojson into a night-market food trail.
Mark each stall with a point and color it by food category. On click, show the stall's name, signature dish, and opening hours in a popup.
```

See also: [Skill source](https://github.com/antvis/L7/tree/v3/skills/antv-l7), [quick start](/documentation/quickstart/), [live examples](/examples/), and [llms.txt](/llms.txt).
