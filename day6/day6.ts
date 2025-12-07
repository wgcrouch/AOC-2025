import { getAt } from "../utils/grid";

export function day6part1(input: string) {
  const grid = input.split("\n").map((line) => line.trim().split(/\s+/));
  let total = 0;
  for (let col = 0; col < grid[0].length; col++) {
    const operation = getAt(grid, [col, grid.length - 1]);
    let colTotal = operation === "*" ? 1 : 0;
    for (let row = 0; row < grid.length - 1; row++) {
      colTotal =
        operation === "*"
          ? colTotal * Number(getAt(grid, [col, row]))
          : colTotal + Number(getAt(grid, [col, row]));
    }
    total += colTotal;
  }
  return total;
}

export function day6part2(input: string) {
  const rows = input.split("\n");

  let operatorString = rows.slice(-1)[0];
  let numberRows = rows.slice(0, -1);

  // Find the operators and their positions, and length of the column
  let operations: Array<[operator: string, index: number, length: number]> = [];
  let i = operatorString.length - 1;
  let length = 1;

  while (i >= 0) {
    if (operatorString[i] !== " ") {
      operations.unshift([operatorString[i], i, length]);
      length = 1;
      i--;
    } else {
      length++;
    }
    i--;
  }

  // total up the operations for each column
  let total = 0;

  for (let [operator, index, length] of operations) {
    let numbers: string[] = [];
    for (let i = length - 1; i >= 0; i--) {
      for (let row of numberRows) {
        const val = row[index + i];
        if (val !== " ") {
          numbers[i] = (numbers[i] ?? "") + val;
        }
      }
    }

    total += eval(numbers.join(operator));
  }

  return total;
}
