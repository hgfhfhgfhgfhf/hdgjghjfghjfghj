import { SceneContext } from '../Scene/Scene';

export interface WorldSnapshot {
  timeOfDay: number;
  weather: 'clear' | 'fog' | 'storm';
  locationName: string;
  ambientMood: string;
}

export class WorldState {
  private locations = [
    'Заброшенное поместье',
    'Темный лес с руинами',
    'Подземелья под имением',
    'Церковь в руинах',
    'Озеро с кладбищем'
  ];
  private currentLocation = 0;
  private timeAccumulator = 0;
  private interactionHint = 'E: Осмотреть окружение';
  private ambientMood = 'Тревожная тишина';

  update(delta: number): void {
    this.timeAccumulator += delta;
    if (this.timeAccumulator > 18) {
      this.currentLocation = (this.currentLocation + 1) % this.locations.length;
      this.timeAccumulator = 0;
      this.interactionHint = 'E: Взаимодействовать с объектом';
      this.ambientMood = 'Туман усиливается';
    }
  }

  getSnapshot(): WorldSnapshot {
    return {
      timeOfDay: 20.5,
      weather: 'fog',
      locationName: this.locations[this.currentLocation],
      ambientMood: this.ambientMood
    };
  }

  getInteractionHint(): string {
    return this.interactionHint;
  }

  restore(snapshot: { timeOfDay: number; weather: 'clear' | 'fog' | 'storm' }): void {
    if (snapshot.weather === 'storm') {
      this.ambientMood = 'Грозовой разряд';
    }
  }
}

export class LightingSystem {
  update(delta: number, context: SceneContext): void {
    if (context.environment && context.environment.timeOfDay < 6) {
      context.environment.ambientMood = 'Ночь сгущается';
    }
    void delta;
  }
}
