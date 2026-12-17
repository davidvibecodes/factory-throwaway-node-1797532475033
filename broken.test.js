import test from "node:test";
test("broken", () => { throw new Error("broken"); });
