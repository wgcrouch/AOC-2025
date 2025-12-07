import { expect, test } from "vitest";
import { day5part1, day5part2 } from "./day5";
import { day5input } from "../input/day5Input";

const day5Example1 = `3-5
10-14
16-20
12-18

1
5
8
11
17
32`;

test("day 5 part 1 example", () => {
  expect(day5part1(day5Example1)).toEqual(3);
});

test("day 5 part 1 real", () => {
  expect(day5part1(day5input)).toEqual(638);
});

test("day 5 part 2 example", () => {
  expect(day5part2(day5Example1)).toEqual(14);
});

test("day 5 part 2 real", () => {
  expect(day5part2(day5input)).toEqual(352946349407338);
});
