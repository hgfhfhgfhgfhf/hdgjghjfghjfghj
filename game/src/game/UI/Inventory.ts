import { InventoryItem } from '../Scene/Scene';

export class InventoryUI {
  private root: HTMLDivElement;
  private element: HTMLDivElement;

  constructor(root: HTMLDivElement) {
    this.root = root;
    this.element = document.createElement('div');
    this.element.className = 'inventory';
    this.root.appendChild(this.element);
  }

  render(items: InventoryItem[]): void {
    this.element.innerHTML = items
      .slice(0, 4)
      .map(
        (item) => `
          <div class="inventory-slot">
            <strong>${item.name}</strong>
            <span>x${item.quantity}</span>
          </div>
        `
      )
      .join('');
  }
}
