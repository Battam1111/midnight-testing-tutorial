it("handles zero correctly", async () => {
  await simulator.setValue(0n);
  await simulator.add(0n);

  expect(await simulator.value()).toBe(0n);
});
