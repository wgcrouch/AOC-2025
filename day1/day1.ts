function wrapValue(num: number, inc: number, max: number) {
  return (num + max + inc) % max;
}

const MAX = 100;

export function day1part1(input: string) {
  const lines = input.split("\n");
  let total = 0;
  let current = 50;

  for (let line of lines) {
    const dist = Number(line.slice(1)) * (line[0] === "L" ? -1 : 1);
    current = wrapValue(current, dist, MAX);

    if (current === 0) {
      total++;
    }
  }

  return total;
}

export function day1part2(input: string) {
  const lines = input.split("\n");
  let total = 0;
  let current = 50;

  for (let line of lines) {
    let dir = line[0] === "L" ? -1 : 1;
    const dist = Number(line.slice(1));

    for (let i = 0; i < dist; i++) {
      current = wrapValue(current, dir, MAX);
      if (current === 0) {
        total++;
      }
    }
  }

  return total;
}
