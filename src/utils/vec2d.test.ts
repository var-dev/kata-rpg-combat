import { describe, it, } from "node:test";
import assert from "assert/strict";
import Vec2d from "./vec2d.js";

describe("Vec2d", () => {
  it("Gets created at 0,0 by default", () => {
    const v = new Vec2d();
    assert.strictEqual(v.x, 0)
    assert.strictEqual(v.y, 0)
  });

  it("Gets created at the provided coordinates", () => {
    const v = new Vec2d(1, 2);
    assert.strictEqual(v.x, 1)
    assert.strictEqual(v.y, 2)
  });

  it("Returns the distance between two positions", () => {
    const v = new Vec2d(0, 0);
    const u = new Vec2d(2, 2);
    assert.equal(Math.floor(v.distanceTo(u)*10000), 28284 )
    // expect(v.distanceTo(u)).toBeCloseTo(2.828427);
  });
});
