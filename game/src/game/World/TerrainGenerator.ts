export interface TerrainTile {
  id: string;
  height: number;
  biome: 'forest' | 'ruins' | 'lake' | 'manor' | 'underground';
}

export class TerrainGenerator {
  generate(seed: number): TerrainTile[] {
    const tiles: TerrainTile[] = [];
    for (let i = 0; i < 12; i += 1) {
      tiles.push({
        id: `${seed}-${i}`,
        height: Math.random() * 5,
        biome: i % 2 === 0 ? 'forest' : 'ruins'
      });
    }
    return tiles;
  }
}
