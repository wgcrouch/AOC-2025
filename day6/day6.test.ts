import { expect, test } from "vitest";
import { day6part1, day6part2 } from "./day6";
import { day6input } from "../input/day6Input";

const day6Example1 = `123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   +  `;

test("day 6 part 1 example", () => {
  expect(day6part1(day6Example1)).toEqual(4277556);
});

test("day 6 part 1 real", () => {
  expect(day6part1(day6input)).toEqual(6635273135233);
});

test("day 6 part 2 example", () => {
  expect(day6part2(day6Example1)).toEqual(3263827);
});

test("day 6 part 2 real", () => {
  expect(day6part2(day6input)).toEqual(12542543681221);
});
