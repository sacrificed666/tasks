import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { makeState, makeTask } from "@/test/factories";
import { renderWithStore } from "@/test/render";

import TaskList from "./TaskList";

const tasks = [makeTask({ id: "milk", title: "Buy milk" }), makeTask({ id: "call", title: "Call mum", notes: "" })];

describe("TaskList", () => {
  it("clears a search that found nothing", async () => {
    const { store, user } = renderWithStore(<TaskList />, { preloadedState: makeState(tasks, "all", "zebra") });
    expect(screen.getByText("No results")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Clear search" }));
    expect(store.getState().view.query).toBe("");
  });

  it("says when the kind shown leaves nothing and shows every task again", async () => {
    const state = makeState(tasks, "all");
    const { store, user } = renderWithStore(<TaskList />, {
      preloadedState: { ...state, view: { ...state.view!, show: "notes" } },
    });
    expect(screen.getByText("Nothing of this kind here")).toBeInTheDocument();
    expect(screen.getByText("The list shows only: with notes.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Show all tasks" }));
    expect(store.getState().view.show).toBe("all");
    expect(screen.getByText("Buy milk")).toBeInTheDocument();
  });
});
