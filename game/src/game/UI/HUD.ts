import { SceneContext } from '../Scene/Scene';

export class HUD {
  private root: HTMLDivElement;
  private hudElement: HTMLDivElement;

  constructor(root: HTMLDivElement) {
    this.root = root;
    this.hudElement = document.createElement('div');
    this.hudElement.className = 'hud';
    this.root.appendChild(this.hudElement);
  }

  update(context: SceneContext): void {
    if (context.scene !== 'game') {
      this.hudElement.innerHTML = '';
      return;
    }

    const stats = context.player?.stats;
    const environment = context.environment;
    const effects = context.effects;
    const activeItem = context.player?.activeItem;

    this.hudElement.innerHTML = `
      <div class="hud-row">
        <div>Здоровье: ${stats?.health ?? 0}</div>
        <div>Санитас: ${stats?.sanity ?? 0}</div>
        <div>Голод: ${stats?.hunger ?? 0}</div>
        <div>Усталость: ${stats?.fatigue ?? 0}</div>
      </div>
      <div class="hud-row">
        <div>Локация: ${environment?.locationName ?? ''}</div>
        <div>Время: ${environment?.timeOfDay?.toFixed(1) ?? ''}</div>
        <div>Погода: ${environment?.weather ?? ''}</div>
      </div>
      <div class="hud-row">
        <div>Активный предмет: ${activeItem?.name ?? 'Пусто'}</div>
        <div>Батарея фонаря: 68%</div>
        <div>Эффекты: искажение ${effects?.sanityDistortion.toFixed(2) ?? '0.00'}</div>
      </div>
      <div class="hud-row hint">${context.ui?.interactionHint ?? ''}</div>
      <div class="hud-row quest">${context.ui?.questNote ?? ''}</div>
    `;
  }
}
