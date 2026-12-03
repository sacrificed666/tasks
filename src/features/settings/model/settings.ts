import { detectLocale, isLocale, type Locale } from "@/shared/i18n/locales";
import { isRecord } from "@/shared/lib/guards";

import {
  applyTheme,
  DEFAULT_THEME,
  isAccent,
  isAppearance,
  isBackdrop,
  isGlassStyle,
  type ThemeSettings,
} from "./theme";

export interface Settings extends ThemeSettings {
  locale: Locale;
}

export const DEFAULT_SETTINGS: Settings = { ...DEFAULT_THEME, locale: "en" };

// Saved settings with defaults for anything missing or invalid
export const readSettings = (stored: unknown, languages: readonly string[]): Settings => {
  const value = isRecord(stored) ? stored : {};
  return {
    appearance: isAppearance(value.appearance) ? value.appearance : DEFAULT_SETTINGS.appearance,
    accent: isAccent(value.accent) ? value.accent : DEFAULT_SETTINGS.accent,
    backdrop: isBackdrop(value.backdrop) ? value.backdrop : DEFAULT_SETTINGS.backdrop,
    glass: isGlassStyle(value.glass) ? value.glass : DEFAULT_SETTINGS.glass,
    locale: isLocale(value.locale) ? value.locale : detectLocale(languages),
  };
};

// Puts theme and language on the document
export const applySettings = (settings: Settings, root: HTMLElement = document.documentElement) => {
  applyTheme(settings, root);
  root.lang = settings.locale;
};
