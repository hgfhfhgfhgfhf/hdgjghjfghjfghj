import { Scene, SceneContext } from './Scene';
import { Engine } from '../Engine';
import { EventBus, GameEvent } from '../Utils/helpers';
import { GameManager } from '../GameManager';

export class DeathScene implements Scene {
  private context: SceneContext;
  private eventBus: EventBus;
  private engine: Engine;
  private gameManager: GameManager;

  constructor(engine: Engine, eventBus: EventBus, gameManager: GameManager) {
    this.engine = engine;
    this.eventBus = eventBus;
    this.gameManager = gameManager;
    this.context = {
      scene: 'death',
      ui: {
        interactionHint: 'Вы пали. Нажмите R для загрузки, M для меню',
        questNote: 'Конец?'
      }
    };

    window.addEventListener('keydown', (event) => {
      if (event.key.toLowerCase() === 'r') {
        this.gameManager.load();
      }
      if (event.key.toLowerCase() === 'm') {
        this.engine.setScene('menu');
      }
    });
  }

  onEnter(): void {
    this.eventBus.emit(GameEvent.SceneChanged, { scene: 'death' });
  }

  onExit(): void {
    this.eventBus.emit(GameEvent.SceneChanged, { scene: 'game' });
  }

  update(): void {
    this.context = {
      ...this.context,
      scene: 'death'
    };
  }

  getContext(): SceneContext {
    return this.context;
  }
}
