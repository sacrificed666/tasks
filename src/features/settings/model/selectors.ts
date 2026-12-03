import type { RootState } from "@/app/store";

// Theme and language
export const selectSettings = (state: RootState) => state.settings;
