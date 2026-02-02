import { Engine } from './Engine';
import { SaveSystem } from './Utils/SaveSystem';
import { GameScene } from './Scene/GameScene';
import { MenuScene } from './Scene/MenuScene';
import { PauseScene } from './Scene/PauseScene';
import { DeathScene } from './Scene/DeathScene';
import { EventBus, GameEvent } from './Utils/helpers';

export interface GameStateSnapshot {
  timeOfDay: number;
  weather: 'clear' | 'fog' | 'storm';
  player: {
    position: { x: number; y: number; z: number };
    stats: {
      health: number;
      sanity: number;
      hunger: number;
      fatigue: number;
    };
    inventory: string[];
  };
  activeScene: string;
}

export class GameManager {
  private engine: Engine;
  private saveSystem: SaveSystem;
  private eventBus: EventBus;
  private timeOfDay = 20.5;
  private weather: GameStateSnapshot['weather'] = 'fog';
  private lastUpdate = performance.now();

  constructor(engine: Engine) {
    this.engine = engine;
    this.saveSystem = new SaveSystem();
    this.eventBus = new EventBus();

    this.engine.registerScene('menu', new MenuScene(this.engine, this.eventBus, this));
    this.engine.registerScene('game', new GameScene(this.engine, this.eventBus, this));
    this.engine.registerScene('pause', new PauseScene(this.engine, this.eventBus, this));
    this.engine.registerScene('death', new DeathScene(this.engine, this.eventBus, this));

    this.eventBus.on(GameEvent.RequestSave, () => this.save());
    this.eventBus.on(GameEvent.RequestLoad, () => this.load());
  }

  start(): void {
    const savedState = this.saveSystem.load();
    if (savedState) {
      this.applySnapshot(savedState);
      this.engine.setScene('game');
    } else {
      this.engine.setScene('menu');
    }

    this.engine.start((delta) => this.update(delta));
  }

  update(delta: number): void {
    this.timeOfDay = (this.timeOfDay + delta * 0.005) % 24;
    if (Math.random() < 0.002) {
      this.weather = this.weather === 'storm' ? 'fog' : 'storm';
    }
    this.eventBus.emit(GameEvent.EnvironmentChanged, {
      timeOfDay: this.timeOfDay,
      weather: this.weather
    });
    this.lastUpdate = performance.now();
  }

  createSnapshot(): GameStateSnapshot {
    return {
      timeOfDay: this.timeOfDay,
      weather: this.weather,
      player: {
        position: { x: 0, y: 1.5, z: 0 },
        stats: {
          health: 100,
          sanity: 85,
          hunger: 25,
          fatigue: 15
        },
        inventory: ['flashlight', 'journal', 'bandage']
      },
      activeScene: this.engine.getActiveSceneName()
    };
  }

  applySnapshot(snapshot: GameStateSnapshot): void {
    this.timeOfDay = snapshot.timeOfDay;
    this.weather = snapshot.weather;
    this.eventBus.emit(GameEvent.RestoreState, snapshot);
  }

  save(): void {
    this.saveSystem.save(this.createSnapshot());
  }

  load(): void {
    const snapshot = this.saveSystem.load();
    if (snapshot) {
      this.applySnapshot(snapshot);
      this.engine.setScene(snapshot.activeScene || 'game');
    }
  }

  getEventBus(): EventBus {
    return this.eventBus;
  }

  getTimeOfDay(): number {
    return this.timeOfDay;
  }

  getWeather(): GameStateSnapshot['weather'] {
    return this.weather;
  }
}
