import { SceneContext } from '../Scene/Scene';

export class PostProcessing {
  private distortion = 0;

  update(delta: number, context: SceneContext): void {
    const sanity = context.player?.stats.sanity ?? 100;
    this.distortion = Math.min(1, (100 - sanity) / 100);
    context.effects = {
      sanityDistortion: this.distortion,
      vignette: Math.min(0.9, this.distortion + 0.1),
      grain: Math.min(0.7, this.distortion + 0.2)
    };
    void delta;
  }
}
