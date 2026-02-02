import { BaseEnemy } from './BaseEnemy';

export class PossessedHuman extends BaseEnemy {
  private whisperRange = 12;

  constructor(id: string) {
    super(id, 'PossessedHuman');
    this.threatLevel = 0.5;
  }

  update(delta: number, playerPosition: { x: number; y: number; z: number }): void {
    const dx = playerPosition.x - this.position.x;
    const dz = playerPosition.z - this.position.z;
    const distance = Math.sqrt(dx * dx + dz * dz);

    if (distance < 6) {
      this.state = 'Flee';
      this.position.x -= dx * delta * 0.15;
      this.position.z -= dz * delta * 0.15;
    } else if (distance < this.whisperRange) {
      this.state = 'Chase';
      this.position.x += dx * delta * 0.1;
      this.position.z += dz * delta * 0.1;
    } else {
      this.state = 'Idle';
    }
  }
}
