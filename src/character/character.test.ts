import { describe, it,  } from "node:test";
import assert from 'assert/strict'
import Character, { Vec2d } from "./index.js";

describe("Character", () => {
  it("Gets created with 1000 health points by default", () => {
    const c = new Character();
    assert.strictEqual(c.health, 1000)
  });

  it("Gets created with the specified options", () => {
    const c = new Character({
      health: 123,
      damage: 50,
      healing: 10,
      level: 5,
      attackType: "ranged",
      position: new Vec2d(1, 2),
    });
    assert.strictEqual(c.health, 123)
    assert.strictEqual(c.damage, 50)
    assert.strictEqual(c.healing, 10)
    assert.strictEqual(c.level, 5)
    assert.strictEqual(c.attackType, 'ranged')
    assert.deepStrictEqual(c.position, new Vec2d(1, 2))
  });

  describe("Health", () => {
    it("Cannot be above 1000 health points", () => {
      const c = new Character();
      c.health = 2000;
      assert.strictEqual(c.health, 1000)
    });

    it("Cannot be below 0 health points", () => {
      const c = new Character();
      c.health = -100;
      assert.strictEqual(c.health, 0)
    });
  });

  describe("Death", () => {
    it("Returns whether they are dead or alive", () => {
      const alive = new Character({ health: 1 });
      const dead = new Character({ health: 0 });


      assert.strictEqual(alive.isAlive, true)
      assert.strictEqual(dead.isAlive, false)
    });
  });

  describe("Range", () => {
    it("Returns 2 if they are a melee fighter", () => {
      const c = new Character({ attackType: "melee" });
      assert.strictEqual(c.range, 2)
    });

    it("Returns 20 if they are a ranged fighter", () => {
      const c = new Character({ attackType: "ranged" });
      assert.strictEqual(c.range, 20)
    });
  });
});
