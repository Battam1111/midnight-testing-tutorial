// test/integration/counter-stack.test.ts

import { beforeAll, describe, expect, it } from "vitest";
import { CounterSimulator } from "../../src/simulator/counter-simulator";
import { GeneratedCounterDriver } from "../../src/simulator/generated-contract-driver";

let simulator: CounterSimulator;

describe("counter contract against local Docker stack", () => {
  beforeAll(async () => {
    // If your generated Contract class requires endpoint configuration,
    // read it from process.env here and pass it into the driver.
    simulator = new CounterSimulator(new GeneratedCounterDriver());
  });

  it("submits a state-changing call through the local stack", async () => {
    await simulator.setValue(11n);
    await simulator.add(31n);

    expect(await simulator.value()).toBe(42n);
  });
});
