import { describe, it } from "node:test";
import assert from "node:assert/strict";
import FactionManager from "./factions.js";

describe("FactionManager", () => {
  it("Adds a member to a faction", () => {
    const fm = new FactionManager();

    fm.join("horde", "Garrosh");

    assert.deepStrictEqual(fm.members("horde"),new Set(["Garrosh"]));
  });

  it("Removes a member from a faction", () => {
    const fm = new FactionManager(
      new Map([["horde", new Set(["Garrosh", "Thrall"])]])
    );

    fm.leave("horde", "Garrosh");
    assert.deepStrictEqual(fm.members("horde"),new Set(["Thrall"]));
  });

  it("Disallow neutral entities to join factions", () => {
    const fm = new FactionManager();
    const neutral = { isNeutral: true };

    assert.throws(()=>fm.join("horde", neutral),'invalid member')
  });

  describe("Alliances", () => {
    it("Returns false when two members don't have a faction in common", () => {
      const fm = new FactionManager();
      fm.join("horde", "Garrosh");
      fm.join("alliance", "Anduin");
      assert.strictEqual(fm.areAllies("Garrosh", "Anduin"),false)
    });

    it("Returns true when two members have at least a faction in common", () => {
      const fm = new FactionManager();
      fm.join("horde", "Garrosh");
      fm.join("horde", "Thrall");

      assert.strictEqual(fm.areAllies("Garrosh", "Thrall"),true)
    });
  });
});
