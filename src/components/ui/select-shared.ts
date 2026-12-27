import type { CSSObjectWithLabel } from "react-select";

// Shared by Select and MultiSelect so a portal fix can't miss one.
export const SELECT_MENU_PORTAL_PROPS = {
  // Portalled: an overflow container would otherwise clip the menu.
  menuPortalTarget: typeof document !== "undefined" ? document.body : undefined,
  menuPosition: "fixed" as const,
  // zIndex clears the Modal; Radix sets pointer-events none on <body>.
  styles: {
    menuPortal: (base: CSSObjectWithLabel): CSSObjectWithLabel => ({
      ...base,
      zIndex: 100,
      pointerEvents: "auto" as const,
    }),
  },
};
