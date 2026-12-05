import type { ControlPosition } from '../control';

export const POSITION: Record<ControlPosition, [number, number]> = {
  'top-left': [0, 0],
  top: [50, 0],
  'top-right': [100, 0],
  'left-top': [0, 0],
  left: [0, 50],
  'left-bottom': [0, 100],
  'right-top': [100, 0],
  right: [100, 50],
  'right-bottom': [100, 100],
  'bottom-left': [0, 100],
  bottom: [50, 100],
  'bottom-right': [100, 100],
};
