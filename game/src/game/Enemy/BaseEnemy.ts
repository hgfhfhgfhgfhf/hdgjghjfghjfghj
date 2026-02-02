import { EnemySnapshot } from '../Scene/Scene';

export type EnemyState = 'Idle' | 'Chase' | 'Attack' | 'Flee';

export abstract class BaseEnemy {
  protected id: string;
  protected type: string;
  protected state: EnemyState = 'Idle';
  protected position = { x: 0, y: 0, z: 0 };
  protected threatLevel = 0.3;

  constructor(id: string, type: string) {
    this.id = id;
    this.type = type;
  }

  abstract update(delta: number, playerPosition: { x: number; y: number; z: number }): void;

  getSnapshot(): EnemySnapshot {
    return {
      id: this.id,
      type: this.type,
      state: this.state,
      position: { ...this.position },
      threatLevel: this.threatLevel
    };
  }
}
