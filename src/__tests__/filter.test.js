import { describe, it, expect } from "vitest";

const filter = (items, q) =>
  items.filter((x) => x.name.toLowerCase().includes(q.toLowerCase()));

describe("filter", () => {
  it("filters items by name", () => {
    const items = [
      { name: "Alpha" },
      { name: "Beta" },
      { name: "Gamma" }
    ];
    const result = filter(items, "a");
    expect(result.length).toBe(3);
  });
});
