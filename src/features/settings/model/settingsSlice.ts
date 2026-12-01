import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { Locale } from "@/shared/i18n/locales";

import { DEFAULT_SETTINGS } from "./settings";
import type { Accent, Appearance, Backdrop, GlassStyle } from "./theme";

// Appearance, accent, backdrop, glass and language
export const settingsSlice = createSlice({
  name: "settings",
  initialState: { ...DEFAULT_SETTINGS },
  reducers: {
    appearanceChanged(state, action: PayloadAction<Appearance>) {
      state.appearance = action.payload;
    },
    accentChanged(state, action: PayloadAction<Accent>) {
      state.accent = action.payload;
    },
    backdropChanged(state, action: PayloadAction<Backdrop>) {
      state.backdrop = action.payload;
    },
    glassChanged(state, action: PayloadAction<GlassStyle>) {
      state.glass = action.payload;
    },
    localeChanged(state, action: PayloadAction<Locale>) {
      state.locale = action.payload;
    },
  },
});

export const { appearanceChanged, accentChanged, backdropChanged, glassChanged, localeChanged } = settingsSlice.actions;
