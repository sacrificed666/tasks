import { useLayoutEffect, type RefObject } from "react";

import { attachRefraction, isRefractionSupported, type RefractionOptions } from "../lib/refraction";

// Bends the backdrop at the edges of a glass panel
export const useRefraction = (ref: RefObject<HTMLElement | null>, { bezel, scale }: RefractionOptions = {}) => {
  // Attaches the filter before paint and removes it on cleanup
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || !isRefractionSupported()) return;
    return attachRefraction(element, { bezel, scale });
  }, [ref, bezel, scale]);
};
