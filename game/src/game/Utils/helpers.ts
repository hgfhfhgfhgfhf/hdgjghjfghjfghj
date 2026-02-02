type Listener<T> = (payload: T) => void;

export enum GameEvent {
  SceneChanged = 'scene:changed',
  RequestSave = 'game:save',
  RequestLoad = 'game:load',
  RestoreState = 'game:restore',
  EnvironmentChanged = 'world:environment',
  PlayerInteract = 'player:interact',
  PlayerThreatened = 'player:threat',
  BossAwakened = 'enemy:boss',
  PlayerDied = 'player:died',
  QuestUpdated = 'quest:updated'
}

export class EventBus {
  private listeners = new Map<string, Listener<unknown>[]>();

  on<T>(event: GameEvent, handler: Listener<T>): void {
    const handlers = this.listeners.get(event) ?? [];
    handlers.push(handler as Listener<unknown>);
    this.listeners.set(event, handlers);
  }

  emit<T>(event: GameEvent, payload: T): void {
    const handlers = this.listeners.get(event) ?? [];
    handlers.forEach((handler) => handler(payload));
  }
}
