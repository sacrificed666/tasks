import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import PressLight from "./PressLight";

// The person's wish for less motion
const motion = (still: boolean) => {
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: still, media: query }));
};

// A drawn button of a size on the page
const button = (width = 100, color = "rgb(255, 255, 255)") => {
  const element = document.createElement("button");
  element.style.backgroundColor = "rgb(10, 20, 30)";
  element.style.color = color;
  document.body.append(element);
  vi.spyOn(element, "getBoundingClientRect").mockReturnValue(new DOMRect(10, 20, width, 40));
  return element;
};

// A left press on an element
const press = (element: Element) =>
  element.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, clientX: 30, clientY: 30 }));

describe("PressLight", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    document.body.innerHTML = "";
    delete document.documentElement.dataset.effects;
  });

  it("sends a ring from a pressed button that goes once it has spread", () => {
    motion(false);
    const { unmount } = render(<PressLight />);
    press(button());
    const ring = document.body.querySelector("span > span");
    expect(ring).not.toBeNull();
    ring?.dispatchEvent(new Event("animationend"));
    expect(document.body.querySelector("span > span")).toBeNull();
    press(button(100, "rgb(220, 40, 40)"));
    expect(document.body.querySelector<HTMLElement>("body > span")?.style.color).toBe("rgb(220, 40, 40)");
    unmount();
  });

  it("leaves tiles, plain words, reduced effects and less motion alone", () => {
    motion(false);
    render(<PressLight />);
    press(button(600));
    const plain = document.createElement("a");
    plain.href = "#";
    document.body.append(plain);
    press(plain);
    document.documentElement.dataset.effects = "reduced";
    press(button());
    expect(document.body.querySelector("span")).toBeNull();
  });

  it("does nothing for less motion", () => {
    motion(true);
    const { unmount } = render(<PressLight />);
    press(button());
    expect(document.body.querySelector("span")).toBeNull();
    unmount();
  });
});
