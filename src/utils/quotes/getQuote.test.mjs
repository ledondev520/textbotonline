import assert from "node:assert/strict";
import test from "node:test";
import { getQuote } from "./getQuote.js";

test("getQuote can pick the first quote", (t) => {
  t.mock.method(Math, "random", () => 0);
  assert.match(getQuote().statement, /^Life isn’t about getting and having/);
});

test("getQuote can pick the last quote", (t) => {
  t.mock.method(Math, "random", () => 1 - Number.EPSILON);
  assert.match(getQuote().statement, /^We are what we repeatedly do/);
});
