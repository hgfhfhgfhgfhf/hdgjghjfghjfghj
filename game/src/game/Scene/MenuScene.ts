import { Scene, SceneContext } from './Scene';
import { Engine } from '../Engine';
import { EventBus, GameEvent } from '../Utils/helpers';
import { GameManager } from '../GameManager';

export class MenuScene implements Scene {
  private context: SceneContext;
  private engine: Engine;
  private eventBus: EventBus;
  private gameManager: GameManager;

  constructor(engine: Engine, eventBus: EventBus, gameManager: GameManager) {
    this.engine = engine;
    this.eventBus = eventBus;
    this.gameManager = gameManager;
    this.context = {
      scene: 'menu',
      ui: {
        interactionHint: 'Нажмите Enter, чтобы начать',
        questNote: 'Forgotten Echo'
      }
    };

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        this.engine.setScene('game');
      }
    });
  }

  onEnter(): void {
    this.eventBus.emit(GameEvent.SceneChanged, { scene: 'menu' });
  }

  onExit(): void {
    this.gameManager.save();
  }

  update(): void {
    this.context = {
      ...this.context,
      scene: 'menu'
    };
  }

  getContext(): SceneContext {
    return this.context;
  }
}
