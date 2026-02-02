export interface InteractiveObject {
  id: string;
  name: string;
  description: string;
  interact: () => string;
}

export const interactiveObjects: InteractiveObject[] = [
  {
    id: 'manor-door',
    name: 'Скрипучая дверь',
    description: 'Старая дверь с резьбой, ведущая в поместье.',
    interact: () => 'Вы толкаете дверь, и она медленно открывается.'
  },
  {
    id: 'grave',
    name: 'Старое надгробие',
    description: 'На камне выгравировано знакомое имя.',
    interact: () => 'Холод пробегает по спине, когда вы читаете надпись.'
  }
];
