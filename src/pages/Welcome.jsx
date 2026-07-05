import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Eye, Type, Focus, Zap, Accessibility, Play, UserPlus } from "lucide-react";
import useAppPreferences from "@/hooks/useAppPreferences";

export default function Welcome() {
  const { update } = useAppPreferences();

  const handleStart = () => {
    update("welcomeShown", true);
  };

  const features = [
    {
      icon: Type,
      title: "Fuente para dislexia",
      description: "Activa OpenDyslexic para una lectura más cómoda",
    },
    {
      icon: Focus,
      title: "Modo enfoque",
      description: "Reduce distracciones y simplifica la interfaz",
    },
    {
      icon: Eye,
      title: "Alto contraste",
      description: "Aumenta el contraste para mejor legibilidad",
    },
    {
      icon: Zap,
      title: "Escala de texto",
      description: "Ajusta el tamaño del texto a tu preferencia",
    },
    {
      icon: Accessibility,
      title: "Atajos de teclado",
      description: "Navega rápidamente con combinaciones de teclas",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight">
            Te damos la bienvenida a la bitácora de encuadernación
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Hemos diseñado esta herramienta pensando en tu comodidad y accesibilidad. Descubre nuestras características inclusivas:
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="rounded-lg border border-border/50 bg-card/50 backdrop-blur-sm p-4 space-y-2 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-primary/10 p-2.5 mt-0.5 shrink-0">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-semibold text-sm leading-tight">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="space-y-4 pt-6">
          <p className="text-sm text-muted-foreground text-center">
            Puedes cambiar estas preferencias en cualquier momento desde el encabezado de la aplicación.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={handleStart}
              size="lg"
            >
              Empezar
            </Button>
            <Link to="/demo">
              <Button
                variant="outline"
                size="lg"
                className="gap-2 w-full sm:w-auto"
              >
                <Play className="h-4 w-4" />
                Ver demo
              </Button>
            </Link>
          </div>
          <p className="text-center text-sm text-muted-foreground">
            ¿No tienes cuenta?{" "}
            <Link to="/register" className="text-primary font-medium hover:underline">
              Regístrate gratis
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}