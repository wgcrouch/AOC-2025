export function day5part1(input: string) {
  const [rangesText, idsText] = input.split("\n\n");

  const ranges = rangesText
    .split("\n")
    .map((line) => line.split("-").map(Number));
  const ids = idsText.split("\n").map(Number);
  let matches = [];
  idlabel: for (let id of ids) {
    for (let [start, end] of ranges) {
      if (id >= start && id <= end) {
        matches.push(id);
        continue idlabel;
      }
    }
  }

  return matches.length;
}

export function day5part2(input: string) {
  const [rangesText] = input.split("\n\n");
  const ranges = rangesText
    .split("\n")
    .map((line) => line.split("-").map(Number));

  ranges.sort((a, b) => {
    if (a[0] === b[0]) {
      return a[1] - b[1];
    }
    return a[0] - b[0];
  });

  let i = 0;

  while (i < ranges.length - 1) {
    let [firstStart, firstEnd] = ranges[i];
    let [secondStart, secondEnd] = ranges[i + 1];

    if (secondStart <= firstEnd) {
      let start = Math.min(firstStart, secondStart);
      let end = Math.max(firstEnd, secondEnd);
      let merged = [start, end];
      ranges.splice(i, 2, merged);
    } else {
      i++;
    }
  }

  return ranges.reduce((o, [start, end]) => o + end - start + 1, 0);
}
