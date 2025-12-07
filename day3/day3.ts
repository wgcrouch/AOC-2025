export function day3part1(input: string) {
  const banks = input.split("\n");
  let total = 0;
  for (let bank of banks) {
    let batteries = bank.split("").map((x) => +x);
    let max = 0;
    for (let i = 0; i < batteries.length - 1; i++) {
      for (let j = i + 1; j < batteries.length; j++) {
        let current = batteries[i] * 10 + batteries[j];
        if (current > max) {
          max = current;
        }
      }
    }
    total += max;
  }
  return total;
}

function getLargestSubsequence(str: string, n = 12) {
  const result = [];

  for (let i = 0; i < str.length; i++) {
    while (
      result.length > 0 &&
      result[result.length - 1] < str[i] &&
      result.length - 1 + (str.length - i) >= n
    ) {
      result.pop();
    }

    if (result.length < n) {
      result.push(str[i]);
    }
  }

  return result.join("");
}

export function day3part2(input: string) {
  const banks = input.split("\n");

  const largests = banks.map((bank) => getLargestSubsequence(bank, 12));

  return largests.reduce((o, v) => o + +v, 0);
}
