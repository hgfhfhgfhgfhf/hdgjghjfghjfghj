import { Scene, SceneContext } from './Scene';

export class SceneManager {
  private scenes = new Map<string, Scene>();
  private activeSceneName = 'menu';

  registerScene(name: string, scene: Scene): void {
    this.scenes.set(name, scene);
  }

  setScene(name: string): void {
    const next = this.scenes.get(name);
    const current = this.scenes.get(this.activeSceneName);
    if (!next) {
      throw new Error(`Scene ${name} not registered.`);
    }
    if (current && this.activeSceneName !== name) {
      current.onExit();
    }
    this.activeSceneName = name;
    next.onEnter();
  }

  update(delta: number): void {
    const scene = this.scenes.get(this.activeSceneName);
    if (scene) {
      scene.update(delta);
    }
  }

  getSceneContext(): SceneContext {
    const scene = this.scenes.get(this.activeSceneName);
    return scene ? scene.getContext() : { scene: this.activeSceneName };
  }

  getActiveSceneName(): string {
    return this.activeSceneName;
  }
}
