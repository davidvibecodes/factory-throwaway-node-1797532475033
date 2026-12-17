import test from "node:test";
import assert from "node:assert";
import { add, modulo } from "./calc.js";
test("add", () => assert.equal(add(2, 2), 4));
test("modulo", () => assert.equal(modulo(7, 3), 1));
