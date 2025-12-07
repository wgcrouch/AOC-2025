import { expect, test } from "vitest";
import { day1part1, day1part2 } from "./day1";
import { day1input } from "../input/day1Input";

const day1Example1 = `L68
L30
R48
L5
R60
L55
L1
L99
R14
L82`;

test("day 1 part 1 example", () => {
  expect(day1part1(day1Example1)).toEqual(3);
});

test("day 1 part 1 real", () => {
  expect(day1part1(day1input)).toEqual(1026);
});

test("day 1 part 2 example", () => {
  expect(day1part2(day1Example1)).toEqual(6);
});

test("day 1 part 2 real", () => {
  expect(day1part2(day1input)).toEqual(5923);
});
