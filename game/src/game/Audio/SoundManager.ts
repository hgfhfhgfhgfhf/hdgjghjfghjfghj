import { SceneContext } from '../Scene/Scene';

export class SoundManager {
  private context: AudioContext | null = null;
  private ambientGain: GainNode | null = null;
  private lastThreat = 0;

  constructor() {
    if ('AudioContext' in window) {
      this.context = new AudioContext();
      this.ambientGain = this.context.createGain();
      this.ambientGain.connect(this.context.destination);
    }
  }

  update(delta: number, sceneContext: SceneContext): void {
    if (!this.context || !this.ambientGain) {
      return;
    }
    const threat = sceneContext.enemies?.reduce((acc, enemy) => acc + enemy.threatLevel, 0) || 0;
    const intensity = Math.min(1, 0.3 + threat / 5);
    this.ambientGain.gain.value = intensity;
    this.lastThreat = threat;
    void delta;
  }
}
