import { StatsSnapshot } from '../Scene/Scene';

export class StatsManager {
  private stats: StatsSnapshot = {
    health: 100,
    sanity: 85,
    hunger: 25,
    fatigue: 10
  };

  update(delta: number, inSafeZone: boolean): void {
    this.stats.hunger = Math.min(100, this.stats.hunger + delta * 0.4);
    this.stats.fatigue = Math.min(100, this.stats.fatigue + delta * 0.3);
    if (!inSafeZone) {
      this.stats.sanity = Math.max(0, this.stats.sanity - delta * 0.6);
    } else {
      this.stats.sanity = Math.min(100, this.stats.sanity + delta * 0.5);
    }
  }

  damage(amount: number): void {
    this.stats.health = Math.max(0, this.stats.health - amount);
  }

  restore(snapshot: StatsSnapshot): void {
    this.stats = { ...snapshot };
  }

  getSnapshot(): StatsSnapshot {
    return { ...this.stats };
  }

  getSanityLevel(): number {
    return this.stats.sanity;
  }
}
