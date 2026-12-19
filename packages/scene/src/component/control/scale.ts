import { DOM, lnglatDistance } from '@antv/l7-utils';
import type { IControlOption } from './baseControl';
import { Control, PositionType } from './baseControl';

export interface IScaleControlOption extends IControlOption {
  lockWidth: boolean;
  maxWidth: number;
  metric: boolean;
  updateWhenIdle: boolean;
  imperial: boolean;
}

export { Scale };

export default class Scale extends Control<IScaleControlOption> {
  private mScale: HTMLElement;
  private iScale: HTMLElement;

  public getDefault(option: Partial<IScaleControlOption>) {
    return {
      ...super.getDefault(option),
      name: 'scale',
      position: PositionType.BOTTOMLEFT,
      maxWidth: 100,
      metric: true,
      updateWhenIdle: false,
      imperial: false,
      lockWidth: true,
    };
  }

  public onAdd() {
    const className = 'l7-control-scale';
    const container = DOM.create('div', className);
    this.resetScaleLines(container);
    const { updateWhenIdle } = this.controlOption;
    this.mapsService.on(updateWhenIdle ? 'moveend' : 'mapmove', this.update);
    this.mapsService.on(updateWhenIdle ? 'zoomend' : 'zoomchange', this.update);
    return container;
  }

  public onRemove() {
    const { updateWhenIdle } = this.controlOption;
    this.mapsService.off(updateWhenIdle ? 'zoomend' : 'zoomchange', this.update);
    this.mapsService.off(updateWhenIdle ? 'moveend' : 'mapmove', this.update);
  }

  public setOptions(newOption: Partial<IScaleControlOption>) {
    super.setOptions(newOption);
    if (
      this.checkUpdateOption(newOption, [
        'lockWidth',
        'maxWidth',
        'metric',
        'updateWhenIdle',
        'imperial',
      ])
    ) {
      this.resetScaleLines(this.container);
    }
  }

  public update = () => {
    const mapsService = this.mapsService;
    const { maxWidth } = this.controlOption;
    const y = mapsService.getSize()[1] / 2;

    const p1 = mapsService.containerToLngLat([0, y]);
    const p2 = mapsService.containerToLngLat([maxWidth, y]);
    const maxMeters = lnglatDistance([p1.lng, p1.lat], [p2.lng, p2.lat]);
    this.updateScales(maxMeters);
  };

  public updateScales(maxMeters: number) {
    const { metric, imperial } = this.controlOption;
    if (metric && maxMeters) {
      this.updateMetric(maxMeters);
    }
    if (imperial && maxMeters) {
      this.updateImperial(maxMeters);
    }
  }

  private resetScaleLines(container: HTMLElement) {
    DOM.clearChildren(container);
    const { metric, imperial, maxWidth, lockWidth } = this.controlOption;
    if (lockWidth) {
      DOM.addStyle(container, `width: ${maxWidth}px`);
    }
    if (metric) {
      this.mScale = DOM.create('div', 'l7-control-scale-line', container);
    }
    if (imperial) {
      this.iScale = DOM.create('div', 'l7-control-scale-line', container);
    }
    this.update();
  }

  private updateScale(scale: HTMLElement, text: string, ratio: number) {
    const { maxWidth } = this.controlOption;
    scale.style.width = Math.round(maxWidth * ratio) + 'px';
    scale.innerHTML = text;
  }
  private getRoundNum(num: number) {
    // below 1 the integer part always has one digit, so take the exponent from log10
    const exponent = num < 1 ? Math.floor(Math.log10(num)) : (Math.floor(num) + '').length - 1;
    // multiply for negative exponents: 0.3 * 10 is 3, but 0.3 / 0.1 is 2.9999999999999996
    let d = exponent < 0 ? num * Math.pow(10, -exponent) : num / Math.pow(10, exponent);

    d = d >= 10 ? 10 : d >= 5 ? 5 : d >= 3 ? 3 : d >= 2 ? 2 : 1;

    // divide for negative exponents: 3 / 10 is 0.3, but 3 * 0.1 is 0.30000000000000004
    return exponent < 0 ? d / Math.pow(10, -exponent) : d * Math.pow(10, exponent);
  }

  private updateMetric(maxMeters: number) {
    const meters = this.getRoundNum(maxMeters);
    const label = meters < 1000 ? meters + ' m' : meters / 1000 + ' km';
    this.updateScale(this.mScale, label, meters / maxMeters);
  }

  private updateImperial(maxMeters: number) {
    const maxFeet = maxMeters * 3.2808399;
    let maxMiles: number;
    let miles: number;
    let feet: number;

    if (maxFeet > 5280) {
      maxMiles = maxFeet / 5280;
      miles = this.getRoundNum(maxMiles);
      this.updateScale(this.iScale, miles + ' mi', miles / maxMiles);
    } else {
      feet = this.getRoundNum(maxFeet);
      this.updateScale(this.iScale, feet + ' ft', feet / maxFeet);
    }
  }
}
