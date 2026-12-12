export const SIDEBAR_TEXT_CLASS =
  "leading-ui text-secondary text-sm whitespace-nowrap";
export const SIDEBAR_ICON_CLASS =
  "size-5.5 stroke-[1.5] text-secondary shrink-0";

export function getSidebarVisibilityClass(isOpen: boolean) {
  return `transition-opacity duration-350 ${
    isOpen ? "opacity-100" : "opacity-0"
  }`;
}

export function getSidebarBackgroundClass(isActive: boolean) {
  return isActive ? "bg-purple" : "bg-white hover:bg-background";
}
