# Component overview

Components add controls, information, and editing tools to the map. Controls, popups, markers, and scale bars are DOM overlays and do not appear in PNG exports. Draw uses layers to render geometries.

## Choose a component

| Component | What it displays | When to use it |
| --- | --- | --- |
| [`control`](/documentation/components/configuration/#control) | Zoom, reset, or custom buttons | Put common actions directly on the map |
| [`popup`](/documentation/components/configuration/#popup) | Text or DOM content anchored at a map coordinate | Show landmark information or details about a selected feature |
| [`marker`](/documentation/components/configuration/#marker) | A pin or custom DOM anchored at a map coordinate | Show or drag a few key locations; use a point or icon layer for many features |
| [`scale`](/documentation/components/configuration/#scale) | The ground distance represented on screen | Help readers estimate distances |
| [`draw`](/documentation/components/configuration/#draw) | Drawing toolbar and editable shapes | Create, edit, or measure geometries on the map |

## Work with components

Use `map` from the [quick start](/documentation/quickstart/) to put two button groups in the top-right corner: one for zooming and one for resetting the view.

```typescript
await map.addComponent({
  id: 'navigation',
  type: 'control',
  buttons: [['zoom-in', 'zoom-out'], ['reset-view']],
});
```

- [Component configuration](/documentation/components/configuration/): examples, options, and defaults for each type.
- [Map methods for components](/documentation/map/#map-methods-for-components): add, find, update, and remove components by ID.
