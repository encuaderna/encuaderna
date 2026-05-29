import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import { Accessibility, Type, Focus, Eye, Moon, Sun } from "lucide-react";
import useAppPreferences from "@/hooks/useAppPreferences";

export default function AccessibilityControls() {
  const { prefs, toggle, update } = useAppPreferences();
  const { dyslexicFont, focusMode, highContrast, textScale } = prefs;

  const [dark, setDark] = useState(() =>
    typeof window !== "undefined" && document.documentElement.classList.contains("dark")
  );

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  // Register keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Alt + D: Toggle dyslexic font
      if (e.altKey && e.key.toLowerCase() === "d") {
        e.preventDefault();
        toggle("dyslexicFont");
      }
      // Alt + F: Toggle focus mode
      if (e.altKey && e.key.toLowerCase() === "f") {
        e.preventDefault();
        toggle("focusMode");
      }
      // Alt + C: Toggle high contrast
      if (e.altKey && e.key.toLowerCase() === "c") {
        e.preventDefault();
        toggle("highContrast");
      }
      // Alt + =: Increase text scale
      if (e.altKey && (e.key === "=" || e.key === "+")) {
        e.preventDefault();
        update("textScale", Math.min(textScale + 0.1, 1.5));
      }
      // Alt + -: Decrease text scale
      if (e.altKey && e.key === "-") {
        e.preventDefault();
        update("textScale", Math.max(textScale - 0.1, 0.8));
      }
      // Alt + T: Toggle dark mode
      if (e.altKey && e.key.toLowerCase() === "t") {
        e.preventDefault();
        toggleDark();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggle, update, textScale, dark]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="rounded-full" aria-label="Controles de accesibilidad">
          <Accessibility className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">

        {/* Modo oscuro */}
        <DropdownMenuLabel className="text-xs font-semibold text-muted-foreground">
          APARIENCIA
        </DropdownMenuLabel>
        <DropdownMenuCheckboxItem
          checked={dark}
          onCheckedChange={toggleDark}
          className="gap-2"
        >
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          <div className="flex-1">
            <div>Modo oscuro</div>
            <div className="text-xs text-muted-foreground">Alt + T</div>
          </div>
        </DropdownMenuCheckboxItem>

        <DropdownMenuSeparator />

        {/* Accesibilidad */}
        <DropdownMenuLabel className="text-xs font-semibold text-muted-foreground">
          ACCESIBILIDAD
        </DropdownMenuLabel>

        <DropdownMenuCheckboxItem
          checked={dyslexicFont}
          onCheckedChange={() => toggle("dyslexicFont")}
          className="gap-2"
        >
          <Type className="h-4 w-4" />
          <div className="flex-1">
            <div>Fuente para dislexia</div>
            <div className="text-xs text-muted-foreground">Alt + D</div>
          </div>
        </DropdownMenuCheckboxItem>

        <DropdownMenuCheckboxItem
          checked={focusMode}
          onCheckedChange={() => toggle("focusMode")}
          className="gap-2"
        >
          <Focus className="h-4 w-4" />
          <div className="flex-1">
            <div>Modo enfoque</div>
            <div className="text-xs text-muted-foreground">Alt + F</div>
          </div>
        </DropdownMenuCheckboxItem>

        <DropdownMenuCheckboxItem
          checked={highContrast}
          onCheckedChange={() => toggle("highContrast")}
          className="gap-2"
        >
          <Eye className="h-4 w-4" />
          <div className="flex-1">
            <div>Alto contraste</div>
            <div className="text-xs text-muted-foreground">Alt + C</div>
          </div>
        </DropdownMenuCheckboxItem>

        <DropdownMenuSeparator />

        {/* Escala de texto */}
        <DropdownMenuLabel className="text-xs font-semibold text-muted-foreground">
          ESCALA DE TEXTO
        </DropdownMenuLabel>

        <div className="px-2 py-2">
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => update("textScale", Math.max(textScale - 0.1, 0.8))}
              className="w-8 h-8 rounded flex items-center justify-center text-sm font-bold hover:bg-muted transition-colors"
              aria-label="Disminuir tamaño de texto (Alt + -)"
            >
              A−
            </button>
            <span className="text-sm font-medium tabular-nums">{(textScale * 100).toFixed(0)}%</span>
            <button
              onClick={() => update("textScale", Math.min(textScale + 0.1, 1.5))}
              className="w-8 h-8 rounded flex items-center justify-center text-sm font-bold hover:bg-muted transition-colors"
              aria-label="Aumentar tamaño de texto (Alt + =)"
            >
              A+
            </button>
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}