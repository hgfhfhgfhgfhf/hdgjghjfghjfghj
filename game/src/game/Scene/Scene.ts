export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export interface StatsSnapshot {
  health: number;
  sanity: number;
  hunger: number;
  fatigue: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  description?: string;
}

export interface PlayerSnapshot {
  position: Vector3;
  rotation: number;
  stats: StatsSnapshot;
  inventory: InventoryItem[];
  activeItem?: InventoryItem;
  statusNote?: string;
}

export interface EnemySnapshot {
  id: string;
  type: string;
  state: string;
  position: Vector3;
  threatLevel: number;
}

export interface SceneContext {
  scene: string;
  player?: PlayerSnapshot;
  enemies?: EnemySnapshot[];
  environment?: {
    timeOfDay: number;
    weather: 'clear' | 'fog' | 'storm';
    locationName: string;
    ambientMood: string;
  };
  effects?: {
    sanityDistortion: number;
    vignette: number;
    grain: number;
  };
  ui?: {
    interactionHint?: string;
    questNote?: string;
  };
}

export interface Scene {
  onEnter(): void;
  onExit(): void;
  update(delta: number): void;
  getContext(): SceneContext;
}
