import { Link } from "react-router-dom";
import { BookOpen, Plus, BarChart3, GraduationCap, LineChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import AccessibilityControls from "./AccessibilityControls";
import ThemeToggle from "./ThemeToggle";

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group" aria-label="Ir al inicio">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <BookOpen className="h-5 w-5 text-primary" />
          </div>
          <span className="font-heading text-lg font-semibold tracking-tight hidden sm:inline">
            Bitácora de encuadernación
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <AccessibilityControls />
          <ThemeToggle />
          <Link to="/dashboard" aria-label="Ver análisis y gráficos">
            <Button variant="outline" size="sm" className="hidden sm:inline-flex gap-1.5 font-body">
              <LineChart className="h-4 w-4" />
              <span>Dashboard</span>
            </Button>
          </Link>
          <Link to="/statistics" aria-label="Ver resumen de productividad">
            <Button variant="outline" size="sm" className="hidden sm:inline-flex gap-1.5 font-body">
              <BarChart3 className="h-4 w-4" />
              <span>Resumen</span>
            </Button>
          </Link>
          <Link to="/techniques" aria-label="Ir a biblioteca de técnicas">
            <Button variant="outline" size="sm" className="hidden sm:inline-flex gap-1.5 font-body">
              <GraduationCap className="h-4 w-4" />
              <span>Técnicas</span>
            </Button>
          </Link>
          <Link to="/materials" aria-label="Ir a inventario de materiales">
            <Button variant="outline" size="sm" className="hidden sm:inline-flex gap-1.5 font-body">
              <span>Materiales</span>
            </Button>
          </Link>
          <Link to="/books/new">
            <Button size="sm" className="gap-1.5 font-body">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Nuevo libro</span>
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}