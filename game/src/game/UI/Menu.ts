export class Menu {
  private root: HTMLDivElement;
  private element: HTMLDivElement;

  constructor(root: HTMLDivElement) {
    this.root = root;
    this.element = document.createElement('div');
    this.element.className = 'menu';
    this.root.appendChild(this.element);
  }

  show(title: string, description: string): void {
    this.element.innerHTML = `
      <h1>${title}</h1>
      <p>${description}</p>
    `;
  }

  hide(): void {
    this.element.innerHTML = '';
  }
}
