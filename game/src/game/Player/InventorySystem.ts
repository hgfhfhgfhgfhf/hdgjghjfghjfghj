import { InventoryItem } from '../Scene/Scene';

export class InventorySystem {
  private items: InventoryItem[] = [
    {
      id: 'flashlight',
      name: 'Фонарик',
      quantity: 1,
      description: 'Слабый источник света, отпугивает тени.'
    },
    {
      id: 'bandage',
      name: 'Перевязка',
      quantity: 2,
      description: 'Останавливает кровотечение и восстанавливает здоровье.'
    }
  ];

  getItems(): InventoryItem[] {
    return [...this.items];
  }

  addItem(item: InventoryItem): void {
    const existing = this.items.find((entry) => entry.id === item.id);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      this.items.push({ ...item });
    }
  }

  consumeItem(id: string): void {
    const item = this.items.find((entry) => entry.id === id);
    if (!item) {
      return;
    }
    item.quantity -= 1;
    if (item.quantity <= 0) {
      this.items = this.items.filter((entry) => entry.id !== id);
    }
  }
}
