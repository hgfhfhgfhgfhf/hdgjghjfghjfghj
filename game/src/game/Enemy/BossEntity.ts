import { BaseEnemy } from './BaseEnemy';

export class BossEntity extends BaseEnemy {
  private manifestation = 0;

  constructor(id: string) {
    super(id, 'TheEntity');
    this.threatLevel = 1;
  }

  update(delta: number, playerPosition: { x: number; y: number; z: number }): void {
    this.manifestation = Math.min(1, this.manifestation + delta * 0.05);
    const dx = playerPosition.x - this.position.x;
    const dz = playerPosition.z - this.position.z;
    if (this.manifestation > 0.7) {
      this.state = 'Attack';
      this.position.x += dx * delta * 0.05;
      this.position.z += dz * delta * 0.05;
    } else {
      this.state = 'Idle';
    }
  }
}
