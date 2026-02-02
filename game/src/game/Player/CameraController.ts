export class CameraController {
  private distance = 6;
  private rotation = 0;

  update(delta: number): void {
    this.rotation += delta * 0.2;
  }

  getDistance(): number {
    return this.distance;
  }

  getRotation(): number {
    return this.rotation;
  }
}
