import { expect, test } from "vitest";
import { day2part1, day2part2 } from "./day2";
import { day2input } from "../input/day2Input";

const day2Example1 = `11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124`;

test("day 2 part 1 example", () => {
  expect(day2part1(day2Example1)).toEqual(1227775554);
});

test("day 2 part 1 real", () => {
  expect(day2part1(day2input)).toEqual(18893502033);
});

test("day 2 part 2 example", () => {
  expect(day2part2(day2Example1)).toEqual(4174379265);
});

test("day 2 part 2 real", () => {
  expect(day2part2(day2input)).toEqual(26202168557);
});
