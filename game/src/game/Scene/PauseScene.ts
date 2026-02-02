import { Scene, SceneContext } from './Scene';
import { Engine } from '../Engine';
import { EventBus, GameEvent } from '../Utils/helpers';
import { GameManager } from '../GameManager';

export class PauseScene implements Scene {
  private context: SceneContext;
  private eventBus: EventBus;
  private engine: Engine;

  constructor(engine: Engine, eventBus: EventBus, gameManager: GameManager) {
    this.engine = engine;
    this.eventBus = eventBus;
    this.context = {
      scene: 'pause',
      ui: {
        interactionHint: 'Пауза. Нажмите Esc, чтобы вернуться в игру',
        questNote: 'Инвентарь доступен в меню'
      }
    };

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        this.engine.setScene('game');
      }
      if (event.key === 's') {
        gameManager.save();
      }
    });
  }

  onEnter(): void {
    this.eventBus.emit(GameEvent.SceneChanged, { scene: 'pause' });
  }

  onExit(): void {
    this.eventBus.emit(GameEvent.SceneChanged, { scene: 'game' });
  }

  update(): void {
    this.context = {
      ...this.context,
      scene: 'pause'
    };
  }

  getContext(): SceneContext {
    return this.context;
  }
}
