import test from "node:test";
import assert from "node:assert";
import { add, divide } from "./calc.js";
test("add", () => assert.equal(add(2, 2), 4));
test("divide", () => assert.equal(divide(6, 3), 2));
