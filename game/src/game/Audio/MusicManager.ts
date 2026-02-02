export class MusicManager {
  private currentTrack: string | null = null;

  play(track: string): void {
    this.currentTrack = track;
  }

  getCurrentTrack(): string | null {
    return this.currentTrack;
  }
}
