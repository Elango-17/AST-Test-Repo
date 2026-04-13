import { add, multiply } from "../src/utils/math.js";

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(message);
  }
}

assertEqual(add(2, 3), 5, "Add function failed");
assertEqual(multiply(2, 3), 6, "Multiply function failed");

console.log("All tests passed!");