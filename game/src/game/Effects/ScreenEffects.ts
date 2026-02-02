export interface ScreenEffectState {
  vignette: number;
  grain: number;
  distortion: number;
}

export class ScreenEffects {
  private state: ScreenEffectState = {
    vignette: 0.2,
    grain: 0.1,
    distortion: 0
  };

  update(state: ScreenEffectState): void {
    this.state = { ...state };
  }

  getState(): ScreenEffectState {
    return { ...this.state };
  }
}
