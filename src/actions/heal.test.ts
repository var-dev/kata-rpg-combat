import { describe, it } from "node:test";
import assert from 'assert/strict'
import { HealAction, HealAnotherAction } from "./heal.js";

const anyHealer = ({ health = 1000, healing = 1 } = {}) => {
  return { health, healing, isAlive: health > 0 };
};

const anyTarget = ({ health = 1000 } = {}) => {
  return { health, isAlive: health > 0 };
};

describe("Heal action", () => {
  it("Healers heal themselves", () => {
    const source = anyHealer({ health: 100, healing: 50 });
    const heal = new HealAction(source);

    heal.run();

    assert.strictEqual(source.health, 150)
  });

  it("Throws exception if the healer is dead", () => {
    const source = anyHealer({ healing: 50, health: 0 });
    const heal = new HealAction(source);

    assert.throws(()=>heal.run(),'dead characters cannot heal')
  });
});

describe("HealAnother action", () => {
  it("Healers can heal an ally", () => {
    const source = anyHealer({ health: 100, healing: 50 });
    const target = anyTarget({ health: 100 });
    const informerOfAlliance = { areAllies: () => true };
    const heal = new HealAnotherAction(source, target, informerOfAlliance);

    heal.run();

    assert.strictEqual(target.health, 150)
  });

  it("Throws exception if the target is not an ally", () => {
    const source = anyHealer({ health: 100, healing: 50 });
    const target = anyTarget({ health: 100 });
    const informerOfNoAlliance = { areAllies: () => false };
    const heal = new HealAnotherAction(source, target, informerOfNoAlliance);

    assert.throws(()=>heal.run(),'invalid heal target')
  });

  it("Throws exception if the healer is dead", () => {
    const source = anyHealer({ healing: 50, health: 0 });
    const target = anyTarget();
    const informerOfAlliance = { areAllies: () => true };
    const heal = new HealAnotherAction(source, target, informerOfAlliance);

    assert.throws(()=>heal.run(),'dead characters cannot heal')
  });

  it("Throws exception if the target is dead", () => {
    const source = anyHealer({ healing: 50, health: 100 });
    const target = anyTarget({ health: 0 });
    const informerOfAlliance = { areAllies: () => true };
    const heal = new HealAnotherAction(source, target, informerOfAlliance);

    assert.throws(()=>heal.run(),'invalid heal target')
  });
});
