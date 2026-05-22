import { describe, expect, it } from "vitest";
import { CounterSimulator } from "../../src/simulator/counter-simulator";
import { GeneratedCounterDriver } from "../../src/simulator/generated-contract-driver";

describe("counter unit simulation", () => {
  it("updates public ledger state", async () => {
    const simulator = new CounterSimulator(new GeneratedCounterDriver());

    await simulator.setValue(40n);
    await simulator.add(2n);

    expect(await simulator.value()).toBe(42n);
  });
});
