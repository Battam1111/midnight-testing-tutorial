async function seeded(value: bigint): Promise<CounterSimulator> {
  const simulator = new CounterSimulator(new GeneratedCounterDriver());
  await simulator.setValue(value);
  return simulator;
}
