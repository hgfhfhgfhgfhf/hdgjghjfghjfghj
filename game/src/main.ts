import './game/UI/styles.css';
import { Engine } from './game/Engine';
import { GameManager } from './game/GameManager';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
const uiRoot = document.getElementById('ui-root') as HTMLDivElement | null;

if (!canvas || !uiRoot) {
  throw new Error('Missing required DOM elements for initialization.');
}

const engine = new Engine(canvas, uiRoot);
const gameManager = new GameManager(engine);

gameManager.start();
