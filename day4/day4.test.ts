import { expect, test } from "vitest";
import { day4part1, day4part2 } from "./day4";
import { day4input } from "../input/day4Input";

const day4Example1 = `..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@
@.@@@@..@.
@@.@@@@.@@
.@@@@@@@.@
.@.@.@.@@@
@.@@@.@@@@
.@@@@@@@@.
@.@.@@@.@.
`;

test("day 4 part 1 example", () => {
  expect(day4part1(day4Example1)).toEqual(13);
});

test("day 4 part 1 real", () => {
  expect(day4part1(day4input)).toEqual(1486);
});

test("day 4 part 2 example", () => {
  expect(day4part2(day4Example1)).toEqual(43);
});

test("day 4 part 2 real", () => {
  expect(day4part2(day4input)).toEqual(9024);
});
