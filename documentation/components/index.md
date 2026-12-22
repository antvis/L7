# Component overview

Components add controls, information, and editing tools to the map. Controls, popups, markers, and scale bars are DOM overlays and do not appear in PNG exports. Draw uses layers to render geometries.

## Choose a component

| Component | What it displays | When to use it |
| --- | --- | --- |
| [`control`](https://l7.antv.vision/documentation/components/configuration/index.md#control) | Zoom, reset, or custom buttons | Put common actions directly on the map |
| [`popup`](https://l7.antv.vision/documentation/components/configuration/index.md#popup) | Text or DOM content anchored at a map coordinate | Show landmark information or details about a selected feature |
| [`marker`](https://l7.antv.vision/documentation/components/configuration/index.md#marker) | A pin or custom DOM anchored at a map coordinate | Show or drag a few key locations; use a point or icon layer for many features |
| [`scale`](https://l7.antv.vision/documentation/components/configuration/index.md#scale) | The ground distance represented on screen | Help readers estimate distances |
| [`draw`](https://l7.antv.vision/documentation/components/configuration/index.md#draw) | Drawing toolbar and editable shapes | Create, edit, or measure geometries on the map |

## Work with components

Use `map` from the [quick start](https://l7.antv.vision/documentation/quickstart/index.md) to put two button groups in the top-right corner: one for zooming and one for resetting the view.

```typescript
await map.addComponent({
  id: 'navigation',
  type: 'control',
  buttons: [['zoom-in', 'zoom-out'], ['reset-view']],
});
```

- [Component configuration](https://l7.antv.vision/documentation/components/configuration/index.md): examples, options, and defaults for each type.
- [Map methods for components](https://l7.antv.vision/documentation/map/index.md#map-methods-for-components): add, find, update, and remove components by ID.
