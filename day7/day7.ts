import { getAt } from "../utils/grid";

export function day7part1(input: string) {
  const grid = input.split("\n").map((line) => line.split(""));
  const start = grid[0].indexOf("S");
  let beams: Array<boolean> = [];
  beams[start] = true;
  let splits = 0;
  for (let y = 1; y < grid.length; y++) {
    let newBeams: Array<boolean> = beams.slice();
    for (let x = 0; x < grid[y].length; x++) {
      if (getAt(grid, [x, y]) === "^") {
        if (beams[x]) {
          splits++;
          newBeams[x] = false;
          newBeams[x - 1] = true;
          newBeams[x + 1] = true;
        }
      }
    }
    beams = newBeams;
  }
  return splits;
}

export function day7part2(input: string) {
  const grid = input.split("\n").map((line) => line.split(""));
  const start = grid[0].indexOf("S");
  let beams: Array<number> = [];
  beams[start] = 1;

  for (let y = 1; y < grid.length; y++) {
    let newBeams: Array<number> = beams.slice();
    for (let x = 0; x < grid[y].length; x++) {
      if (getAt(grid, [x, y]) === "^") {
        if (beams[x]) {
          newBeams[x] = 0;
          newBeams[x - 1] = newBeams[x - 1]
            ? newBeams[x - 1] + beams[x]
            : beams[x];
          newBeams[x + 1] = newBeams[x + 1]
            ? newBeams[x + 1] + beams[x]
            : beams[x];
        }
      }
    }
    beams = newBeams;
  }

  return beams.reduce((o, v) => o + v, 0);
}
