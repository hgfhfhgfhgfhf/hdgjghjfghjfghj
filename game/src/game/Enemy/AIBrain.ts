import { EventBus, GameEvent } from '../Utils/helpers';
import { BaseEnemy } from './BaseEnemy';
import { ShadowEntity } from './ShadowEntity';
import { PossessedHuman } from './PossessedHuman';
import { BossEntity } from './BossEntity';
import { WorldState } from '../World/LocationManager';
import { PlayerController } from '../Player/PlayerController';

export class AIBrain {
  private enemies: BaseEnemy[] = [];
  private eventBus: EventBus;
  private world: WorldState;
  private player: PlayerController;
  private spawnTimer = 0;

  constructor(eventBus: EventBus, world: WorldState, player: PlayerController) {
    this.eventBus = eventBus;
    this.world = world;
    this.player = player;
    this.enemies = [new ShadowEntity('shadow-1'), new PossessedHuman('possessed-1')];
  }

  update(delta: number): void {
    this.spawnTimer += delta;
    const playerPosition = this.player.getSnapshot().position;
    this.enemies.forEach((enemy) => enemy.update(delta, playerPosition));

    if (this.spawnTimer > 35) {
      this.enemies.push(new ShadowEntity(`shadow-${Date.now()}`));
      this.spawnTimer = 0;
    }

    if (this.player.getSnapshot().stats.sanity < 30 && !this.enemies.find((enemy) => enemy instanceof BossEntity)) {
      this.enemies.push(new BossEntity('entity-1'));
      this.eventBus.emit(GameEvent.BossAwakened, { message: 'The Entity has emerged.' });
    }

    const threat = this.enemies.reduce((acc, enemy) => acc + enemy.getSnapshot().threatLevel, 0);
    if (threat > 2) {
      this.eventBus.emit(GameEvent.PlayerThreatened, { threatLevel: threat });
    }
  }

  getEnemiesSnapshot() {
    return this.enemies.map((enemy) => enemy.getSnapshot());
  }
}
