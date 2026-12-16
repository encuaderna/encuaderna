import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

export default function AppFooter() {
  const apps = [
    { name: "ImpoSimple", url: "https://encuaderna.github.io/imposimple/" },
    { name: "Encuadernación Artesanal", url: "https://bind-craft-calm.base44.app" },
    { name: "CajaLibro Fácil", url: "https://encuaderna.github.io/cajalibro-facil/" },
    { name: "EncuaTaller", url: "https://bind-build-lab.base44.app" },
  ];

  return (
    <footer className="border-t border-border mt-16 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="space-y-4">
          <p className="text-xs text-muted-foreground">Mis otras herramientas</p>
          <div className="flex flex-wrap gap-2">
            {apps.map((app) => (
              <a key={app.name} href={app.url} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="gap-1.5">
                  {app.name}
                  <ExternalLink className="h-3.5 w-3.5" />
                </Button>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}