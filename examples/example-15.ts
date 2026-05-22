import { describe, expect, it } from "vitest";
import { CounterSimulator } from "../../src/simulator/counter-simulator";
import { GeneratedCounterDriver } from "../../src/simulator/generated-contract-driver";

describe("counter integration", () => {
  it("works against the local Docker stack", async () => {
    const simulator = new CounterSimulator(new GeneratedCounterDriver());

    await simulator.setValue(21n);
    await simulator.add(21n);

    expect(await simulator.value()).toBe(42n);
  });
});
