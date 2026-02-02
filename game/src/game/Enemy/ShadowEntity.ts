import { BaseEnemy } from './BaseEnemy';

export class ShadowEntity extends BaseEnemy {
  private fearAura = 0.4;

  constructor(id: string) {
    super(id, 'ShadowEntity');
  }

  update(delta: number, playerPosition: { x: number; y: number; z: number }): void {
    const dx = playerPosition.x - this.position.x;
    const dz = playerPosition.z - this.position.z;
    const distance = Math.sqrt(dx * dx + dz * dz);
    if (distance < 4) {
      this.state = 'Attack';
      this.threatLevel = 0.8;
    } else if (distance < 10) {
      this.state = 'Chase';
      this.position.x += dx * delta * 0.2;
      this.position.z += dz * delta * 0.2;
    } else {
      this.state = 'Idle';
      this.position.x += Math.sin(Date.now() * 0.001) * delta;
      this.position.z += Math.cos(Date.now() * 0.001) * delta;
    }
  }

  getFearAura(): number {
    return this.fearAura;
  }
}
