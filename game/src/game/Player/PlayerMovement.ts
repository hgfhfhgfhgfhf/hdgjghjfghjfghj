export interface MovementInput {
  forward: number;
  right: number;
  jump: boolean;
  sprint: boolean;
}

export class PlayerMovement {
  private speed = 3.2;
  private sprintMultiplier = 1.4;

  update(delta: number, input: MovementInput): { x: number; y: number; z: number } {
    const velocity = this.speed * (input.sprint ? this.sprintMultiplier : 1);
    const dx = input.right * velocity * delta;
    const dz = input.forward * velocity * delta;
    return {
      x: dx,
      y: input.jump ? 0.1 : 0,
      z: dz
    };
  }
}
