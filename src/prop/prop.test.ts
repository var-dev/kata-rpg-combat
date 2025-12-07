import { describe, it } from "node:test";
import assert from "assert/strict";
import Prop from "./prop.js";

describe("Prop", () => {
  it("Has health", () => {
    const p = new Prop({ health: 1000 });
    assert.strictEqual(p.health, 1000)
  });

  it("Has level 1", () => {
    const p = new Prop();
    assert.strictEqual(p.level, 1)
  });
});
