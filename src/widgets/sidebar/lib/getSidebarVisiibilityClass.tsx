export function getSidebarVisiibilityClass(isOpen: boolean) {
  return `transition-opacity duration-350 ${isOpen ? "opacity-100" : "opacity-0"}`;
}
