import { expect, test } from "vitest";
import { day3part1, day3part2 } from "./day3";
import { day3input } from "../input/day3Input";

const day3Example1 = `987654321111111
811111111111119
234234234234278
818181911112111`;

test("day 3 part 1 example", () => {
  expect(day3part1(day3Example1)).toEqual(357);
});

test("day 3 part 1 real", () => {
  expect(day3part1(day3input)).toEqual(17412);
});

test("day 3 part 2 example", () => {
  expect(day3part2(day3Example1)).toEqual(3121910778619);
});

test("day 3 part 2 real", () => {
  expect(day3part2(day3input)).toEqual(172681562473501);
});
