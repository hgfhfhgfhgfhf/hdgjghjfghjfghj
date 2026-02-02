export interface DialogueLine {
  id: string;
  speaker: string;
  text: string;
  choices?: { text: string; nextId: string }[];
}

export class DialogueSystem {
  private lines: DialogueLine[] = [];

  load(lines: DialogueLine[]): void {
    this.lines = lines;
  }

  getLine(id: string): DialogueLine | undefined {
    return this.lines.find((line) => line.id === id);
  }
}
