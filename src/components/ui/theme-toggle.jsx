import { Sun, Moon } from "lucide-react";
export function ThemeToggle() {
  return (
    <button
      aria-label="Toggle theme"
      className="cursor-pointer p-2 text-muted-foreground hover:text-foreground"
      onClick={() => {
        const dark = document.documentElement.classList.toggle("dark");
        try {
          localStorage.theme = dark ? "dark" : "light";
        } catch {}
      }}
    >
      <Sun size={17} className="hidden dark:block" />
      <Moon size={17} className="dark:hidden" />
    </button>
  );
}
