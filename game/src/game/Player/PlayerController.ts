import { EventBus, GameEvent } from '../Utils/helpers';
import { PlayerSnapshot } from '../Scene/Scene';
import { PlayerMovement, MovementInput } from './PlayerMovement';
import { InventorySystem } from './InventorySystem';
import { StatsManager } from './StatsManager';
import { WorldState } from '../World/LocationManager';

export class PlayerController {
  private position = { x: 0, y: 1.5, z: 0 };
  private rotation = 0;
  private movement = new PlayerMovement();
  private inventory = new InventorySystem();
  private stats = new StatsManager();
  private eventBus: EventBus;
  private lastDamageTime = 0;
  private interactionHint = 'E: Осмотреть окружение';
  private currentInput: MovementInput = {
    forward: 0,
    right: 0,
    jump: false,
    sprint: false
  };

  constructor(eventBus: EventBus) {
    this.eventBus = eventBus;
    window.addEventListener('keydown', (event) => this.handleKey(event, true));
    window.addEventListener('keyup', (event) => this.handleKey(event, false));
  }

  private handleKey(event: KeyboardEvent, isPressed: boolean): void {
    switch (event.key.toLowerCase()) {
      case 'w':
      case 'arrowup':
        this.currentInput.forward = isPressed ? 1 : 0;
        break;
      case 's':
      case 'arrowdown':
        this.currentInput.forward = isPressed ? -1 : 0;
        break;
      case 'a':
      case 'arrowleft':
        this.currentInput.right = isPressed ? -1 : 0;
        break;
      case 'd':
      case 'arrowright':
        this.currentInput.right = isPressed ? 1 : 0;
        break;
      case ' ':
        this.currentInput.jump = isPressed;
        break;
      case 'shift':
        this.currentInput.sprint = isPressed;
        break;
      case 'e':
        if (isPressed) {
          this.eventBus.emit(GameEvent.PlayerInteract, { message: this.interactionHint });
        }
        break;
      default:
        break;
    }
  }

  update(delta: number, world: WorldState): void {
    const velocity = this.movement.update(delta, this.currentInput);
    this.position.x += velocity.x;
    this.position.z += velocity.z;
    this.position.y = 1.5 + velocity.y;
    this.rotation += (this.currentInput.right || 0) * delta * 0.5;

    this.stats.update(delta, world.getSnapshot().locationName === 'Заброшенное поместье');
    this.interactionHint = world.getInteractionHint();

    if (this.stats.getSnapshot().health <= 0) {
      this.eventBus.emit(GameEvent.PlayerDied, {});
    }
  }

  getSnapshot(): PlayerSnapshot {
    return {
      position: { ...this.position },
      rotation: this.rotation,
      stats: this.stats.getSnapshot(),
      inventory: this.inventory.getItems(),
      activeItem: this.inventory.getItems()[0],
      statusNote: this.interactionHint
    };
  }

  getEffectsSnapshot(): { sanityDistortion: number; vignette: number; grain: number } {
    const sanity = this.stats.getSanityLevel();
    return {
      sanityDistortion: Math.max(0, (100 - sanity) / 100),
      vignette: Math.min(0.8, (100 - sanity) / 120),
      grain: Math.min(0.6, (100 - sanity) / 140)
    };
  }

  restore(snapshot: PlayerSnapshot): void {
    this.position = { ...snapshot.position };
    this.rotation = snapshot.rotation;
    this.stats.restore(snapshot.stats);
  }
}
