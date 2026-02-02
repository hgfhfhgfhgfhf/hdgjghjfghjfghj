import { Scene } from './Scene/Scene';
import { SceneManager } from './Scene/SceneManager';
import { CameraController } from './Player/CameraController';
import { LightingSystem } from './World/LocationManager';
import { PostProcessing } from './Effects/PostProcessing';
import { HUD } from './UI/HUD';

export class Engine {
  private canvas: HTMLCanvasElement;
  private uiRoot: HTMLDivElement;
  private sceneManager: SceneManager;
  private cameraController: CameraController;
  private lightingSystem: LightingSystem;
  private postProcessing: PostProcessing;
  private hud: HUD;
  private lastFrame = performance.now();

  constructor(canvas: HTMLCanvasElement, uiRoot: HTMLDivElement) {
    this.canvas = canvas;
    this.uiRoot = uiRoot;
    this.sceneManager = new SceneManager();
    this.cameraController = new CameraController();
    this.lightingSystem = new LightingSystem();
    this.postProcessing = new PostProcessing();
    this.hud = new HUD(uiRoot);
  }

  registerScene(name: string, scene: Scene): void {
    this.sceneManager.registerScene(name, scene);
  }

  setScene(name: string): void {
    this.sceneManager.setScene(name);
  }

  getActiveSceneName(): string {
    return this.sceneManager.getActiveSceneName();
  }

  start(update: (delta: number) => void): void {
    const loop = (time: number) => {
      const delta = (time - this.lastFrame) / 1000;
      this.lastFrame = time;
      this.sceneManager.update(delta);
      this.cameraController.update(delta);
      this.lightingSystem.update(delta, this.sceneManager.getSceneContext());
      this.postProcessing.update(delta, this.sceneManager.getSceneContext());
      this.hud.update(this.sceneManager.getSceneContext());
      update(delta);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  getCanvas(): HTMLCanvasElement {
    return this.canvas;
  }

  getUiRoot(): HTMLDivElement {
    return this.uiRoot;
  }
}
