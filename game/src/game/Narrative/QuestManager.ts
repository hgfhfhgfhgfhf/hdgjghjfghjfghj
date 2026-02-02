import questsData from './quests.json';
import { EventBus, GameEvent } from '../Utils/helpers';
import { PlayerSnapshot } from '../Scene/Scene';

interface Quest {
  id: string;
  title: string;
  description: string;
  stage: string;
  objective: string;
}

export class QuestManager {
  private quests: Quest[] = questsData as Quest[];
  private activeQuestIndex = 0;
  private eventBus: EventBus;

  constructor(eventBus: EventBus) {
    this.eventBus = eventBus;
  }

  update(delta: number, player: PlayerSnapshot): void {
    if (player.stats.sanity < 50 && this.activeQuestIndex === 0) {
      this.advanceQuest('act1');
    }
    void delta;
  }

  advanceQuest(stage: string): void {
    const quest = this.quests[this.activeQuestIndex];
    if (!quest || quest.stage === stage) {
      return;
    }
    quest.stage = stage;
    this.eventBus.emit(GameEvent.QuestUpdated, { quest });
  }

  getActiveQuestNote(): string {
    const quest = this.quests[this.activeQuestIndex];
    return quest ? `${quest.title}: ${quest.objective}` : 'Исследуйте мир';
  }
}
