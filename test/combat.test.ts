import { describe, it } from "node:test";
import assert from "assert/strict"
import Character from "../src/character/index.js";
import { AttackAction, HealAction, HealAnotherAction } from "../src/actions/index.js";
import FactionManager from "../src/factions/index.js";
import Prop from "../src/prop/index.js";

describe("Character combat", () => {
  it("Allows characters to attack one another", () => {
    const attacker = new Character({ damage: 100 });
    const target = new Character({ health: 100 });

    new AttackAction(attacker, target).run();

    assert.strictEqual(target.health, 0);
  });

  it("Allows characters to heal themselves", () => {
    const healer = new Character({ health: 900, healing: 50 });

    new HealAction(healer).run();

    assert.strictEqual(healer.health, 950);
  });
});

describe("Factions", () => {
  it("Characters can join and leave a faction", () => {
    const factions = new FactionManager();
    const orc = new Character();

    factions.join("horde", orc);
    assert.strictEqual(factions.members("horde")?.has(orc), true)

    factions.leave("horde", orc);
    assert.strictEqual(factions.members("horde")?.has(orc), false)
  });

  it("Characters can heal an ally", () => {
    const healer = new Character({ healing: 50 });
    const target = new Character({ health: 50 });
    const factions = new FactionManager();
    factions.join("foo", healer);
    factions.join("foo", target);

    new HealAnotherAction(healer, target, factions).run();

    assert.strictEqual(target.health, 100);
  });

  it("Disallows characters to attack allies", () => {
    const attacker = new Character({ damage: 100 });
    const target = new Character();
    const factions = new FactionManager();
    factions.join("foo", attacker);
    factions.join("foo", target);
    const attack = new AttackAction(attacker, target, factions);

    assert.throws(()=>{attack.run()},'invalid attack target')
  });
});

describe("Props", () => {
  it("Cannot join factions", () => {
    const house = new Prop();
    const factions = new FactionManager();

    assert.throws(()=>{factions.join("foo", house)},'invalid member')
  });

  it("Can be damaged by characters", () => {
    const house = new Prop({ health: 1000 });
    const attacker = new Character({ damage: 100 });

    new AttackAction(attacker, house).run();

    assert.strictEqual(house.health, 900);
  });
});
