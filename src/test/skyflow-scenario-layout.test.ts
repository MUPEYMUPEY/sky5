import { describe, expect, it } from "vitest";
import { layoutGraph, sanitizeGraph } from "@/skyflow/lib/scenario-layout";

const known = (m: string) => ["trigger.webhook", "trigger.manual", "logic.filter", "bizcontacts.create_contact", "skytask.create_task"].includes(m);

describe("SKY FLOW AI generator", () => {
  it("drops modules that do not exist", () => {
    const r = sanitizeGraph([{ id: "a", module: "trigger.webhook", config: {} }, { id: "b", module: "fake.module", config: {} }], [{ source: "a", target: "b" }], known);
    expect(r.nodes.map((n) => n.module)).toEqual(["trigger.webhook"]);
    expect(r.edges).toEqual([]);
    expect(r.dropped).toEqual(["fake.module"]);
  });
  it("adds a manual trigger when none is given", () => {
    const r = sanitizeGraph([{ id: "b", module: "skytask.create_task", config: {} }], [], known);
    expect(r.nodes[0]?.module).toBe("trigger.manual");
    expect(r.edges).toEqual([{ source: "trigger", target: "b" }]);
  });
  it("lays out a sequence horizontally every 280px at y=150", () => {
    const g = layoutGraph([{ id: "a", module: "trigger.webhook", config: {} }, { id: "b", module: "bizcontacts.create_contact", config: {} }, { id: "c", module: "skytask.create_task", config: {} }], [{ source: "a", target: "b" }, { source: "b", target: "c" }]);
    expect(g.nodes.map((n) => n.position)).toEqual([{ x: 0, y: 150 }, { x: 280, y: 150 }, { x: 560, y: 150 }]);
  });
  it("places two branches at y=80 and y=240", () => {
    const g = layoutGraph([{ id: "a", module: "trigger.webhook", config: {} }, { id: "yes", module: "skytask.create_task", config: {} }, { id: "no", module: "skytask.create_task", config: {} }], [{ source: "a", target: "yes" }, { source: "a", target: "no" }]);
    expect(g.nodes.slice(1).map((n) => n.position)).toEqual([{ x: 280, y: 80 }, { x: 280, y: 240 }]);
  });
});
