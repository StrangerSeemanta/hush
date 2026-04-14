export interface Theme {
  name: "light" | "dark";
}

export function detectTheme(): Theme {
  if (typeof window !== "undefined") {
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      return { name: "dark" };
    }
  }
  return { name: "light" }; // Default theme
}

export function isDarkMode(): boolean {
  return detectTheme().name === "dark";
}
