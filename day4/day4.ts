import { Grid, XY, filterGrid, getAt, neighbours8, setAt } from "../utils/grid";

function findReachable(grid: Grid<string>): Array<XY> {
  const reachable = filterGrid(grid, (val, xy) =>
    val === "@" ? countNeighbours(grid, xy) < 4 : false
  );
  return reachable;
}

function countNeighbours(grid: Grid<string>, xy: XY) {
  const neighbours = neighbours8(grid, xy);
  let count = 0;
  for (let neighbour of neighbours) {
    if (getAt(grid, neighbour) === "@") {
      count++;
    }
  }

  return count;
}

export function day4part1(input: string) {
  const grid: Grid<string> = input.split("\n").map((line) => line.split(""));

  return findReachable(grid).length;
}

export function day4part2(input: string) {
  let grid: Grid<string> = input.split("\n").map((line) => line.split(""));
  let total = 0;
  let remaining = findReachable(grid);
  let loopCount = 0;

  while (remaining.length) {
    total += remaining.length;

    for (let xy of remaining) {
      setAt(grid, xy, ".");
    }
    remaining = findReachable(grid);

    if (++loopCount > 10000) {
      throw new Error("possible infinite loop");
    }
  }

  return total;
}
