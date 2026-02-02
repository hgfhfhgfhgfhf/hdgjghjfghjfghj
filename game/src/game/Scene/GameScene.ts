import { Scene, SceneContext } from './Scene';
import { Engine } from '../Engine';
import { EventBus, GameEvent } from '../Utils/helpers';
import { GameManager } from '../GameManager';
import { WorldState } from '../World/LocationManager';
import { PlayerController } from '../Player/PlayerController';
import { AIBrain } from '../Enemy/AIBrain';
import { QuestManager } from '../Narrative/QuestManager';
import { SoundManager } from '../Audio/SoundManager';

export class GameScene implements Scene {
  private context: SceneContext;
  private engine: Engine;
  private eventBus: EventBus;
  private world: WorldState;
  private player: PlayerController;
  private aiBrain: AIBrain;
  private questManager: QuestManager;
  private soundManager: SoundManager;

  constructor(engine: Engine, eventBus: EventBus, gameManager: GameManager) {
    this.engine = engine;
    this.eventBus = eventBus;
    this.world = new WorldState();
    this.player = new PlayerController(eventBus);
    this.aiBrain = new AIBrain(eventBus, this.world, this.player);
    this.questManager = new QuestManager(eventBus);
    this.soundManager = new SoundManager();
    this.context = {
      scene: 'game'
    };

    this.eventBus.on(GameEvent.RestoreState, (snapshot) => {
      this.player.restore(snapshot.player);
      this.world.restore(snapshot);
    });
  }

  onEnter(): void {
    this.eventBus.emit(GameEvent.SceneChanged, { scene: 'game' });
  }

  onExit(): void {
    this.eventBus.emit(GameEvent.SceneChanged, { scene: 'game-paused' });
  }

  update(delta: number): void {
    this.world.update(delta);
    this.player.update(delta, this.world);
    this.aiBrain.update(delta);
    this.questManager.update(delta, this.player.getSnapshot());
    this.soundManager.update(delta, this.context);

    this.context = {
      scene: 'game',
      player: this.player.getSnapshot(),
      enemies: this.aiBrain.getEnemiesSnapshot(),
      environment: this.world.getSnapshot(),
      effects: this.player.getEffectsSnapshot(),
      ui: {
        interactionHint: this.world.getInteractionHint(),
        questNote: this.questManager.getActiveQuestNote()
      }
    };
  }

  getContext(): SceneContext {
    return this.context;
  }
}
