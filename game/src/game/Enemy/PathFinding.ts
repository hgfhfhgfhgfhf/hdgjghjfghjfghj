export interface PathNode {
  x: number;
  y: number;
  cost: number;
}

export class PathFinding {
  findPath(start: PathNode, end: PathNode): PathNode[] {
    return [start, { ...end, cost: start.cost + 1 }];
  }
}
