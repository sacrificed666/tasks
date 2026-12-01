import { describe, expect, it } from "vitest";

import { applySettings, DEFAULT_SETTINGS, readSettings } from "./settings";

describe("applySettings", () => {
  it("puts the theme and the language on the document, with no effects level", () => {
    const root = document.createElement("html");
    applySettings({ ...DEFAULT_SETTINGS, appearance: "dark", locale: "uk" }, root);
    expect(root.dataset.appearance).toBe("dark");
    expect(root.lang).toBe("uk");
    expect(root.dataset.effects).toBeUndefined();
  });
});

describe("readSettings", () => {
  it("validates every stored value", () => {
    expect(
      readSettings({ appearance: "dark", accent: "sunset", backdrop: "plain", glass: "tinted", locale: "it" }, []),
    ).toEqual({
      appearance: "dark",
      accent: "sunset",
      backdrop: "plain",
      glass: "tinted",
      locale: "it",
    });
    expect(readSettings({ backdrop: "photo", glass: "frosted" }, [])).toMatchObject({
      backdrop: "aurora",
      glass: "clear",
    });
    expect(readSettings({ effects: "reduced", locale: "xx" }, ["nl-BE"])).toEqual({
      ...DEFAULT_SETTINGS,
      locale: "nl",
    });
  });
});
