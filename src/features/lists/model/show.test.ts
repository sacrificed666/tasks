import { describe, expect, it } from "vitest";

import { makeTask } from "@/test/factories";

import { isShowFilter, showsTask } from "./show";

describe("show filters", () => {
  it("keeps the tasks of each kind", () => {
    const plain = makeTask({ id: "plain", title: "Plain" });
    const rich = makeTask({
      id: "rich",
      title: "Rich",
      dueDate: "2026-10-09",
      repeat: "weekly",
      notes: "Bring the forms",
      tags: ["home"],
      subtasks: [{ id: "s1", title: "Call", completed: false }],
    });
    expect(showsTask(plain, "all")).toBe(true);
    expect([plain, rich].filter((task) => showsTask(task, "dated"))).toEqual([rich]);
    expect([plain, rich].filter((task) => showsTask(task, "undated"))).toEqual([plain]);
    for (const filter of ["subtasks", "notes", "repeating", "tagged"] as const) {
      expect([plain, rich].filter((task) => showsTask(task, filter))).toEqual([rich]);
    }
  });

  it("knows its own names", () => {
    expect(isShowFilter("notes")).toBe(true);
    expect(isShowFilter("everything")).toBe(false);
    expect(isShowFilter(3)).toBe(false);
  });
});
