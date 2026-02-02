export interface ParticleEmitter {
  id: string;
  intensity: number;
  color: string;
}

export class ParticleSystem {
  private emitters: ParticleEmitter[] = [];

  addEmitter(emitter: ParticleEmitter): void {
    this.emitters.push(emitter);
  }

  getEmitters(): ParticleEmitter[] {
    return [...this.emitters];
  }
}
