function sumInvalidIds(input: string, regex: RegExp): number {
  let total = 0;
  const ranges = input.split(",");

  for (let i = 0; i < ranges.length; i++) {
    const dashIndex = ranges[i].indexOf("-");
    const startNum = +ranges[i].slice(0, dashIndex);
    const endNum = +ranges[i].slice(dashIndex + 1);

    for (let id = startNum; id <= endNum; id++) {
      if (regex.test(id + "")) {
        total += id;
      }
    }
  }

  return total;
}

export function day2part1(input: string) {
  return sumInvalidIds(input, /^(.+)\1$/);
}

export function day2part2(input: string) {
  return sumInvalidIds(input, /^(.+)\1+$/);
}
