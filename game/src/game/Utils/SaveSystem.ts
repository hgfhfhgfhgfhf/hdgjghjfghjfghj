import { GameStateSnapshot } from '../GameManager';

const STORAGE_KEY = 'forgotten-echo-save';

export class SaveSystem {
  save(snapshot: GameStateSnapshot): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  }

  load(): GameStateSnapshot | null {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      return null;
    }
    return JSON.parse(data) as GameStateSnapshot;
  }
}
