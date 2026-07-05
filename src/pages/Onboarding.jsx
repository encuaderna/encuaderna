import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen, Plus, Lightbulb, ChevronRight, Check } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import useAppPreferences from "@/hooks/useAppPreferences";

const STEPS = [
  {
    id: 1,
    icon: BookOpen,
    title: (name) => `¡Bienvenida/o${name ? `, ${name}` : ""}! 🎉`,
    subtitle: "Tu bitácora personal de encuadernación está lista.",
    description:
      "Aquí podrás registrar cada proyecto que completes: técnicas, materiales, medidas, costos y tus reflexiones personales. Todo privado, todo tuyo.",
    cta: "Siguiente",
  },
  {
    id: 2,
    icon: Plus,
    title: () => "Agrega tu primer libro",
    subtitle: "Empieza documentando un proyecto.",
    description:
      "Completa los datos de tu primer libro encuadernado: título, tipo de encuadernación, materiales usados y tus notas. Puedes empezar con lo básico y completar el resto más tarde.",
    cta: "Ir a crear mi primer libro",
    ctaLink: "/books/new",
  },
  {
    id: 3,
    icon: Lightbulb,
    title: () => "Tip rápido para aprovechar la app",
    subtitle: "Saca el máximo partido desde el primer día.",
    description: null,
    tips: [
      "📸 Sube fotos de portada para recordar cómo quedó cada libro.",
      "💰 Registra los materiales usados para calcular el costo real de cada proyecto.",
      "📝 Usa la sección de Reflexiones para anotar qué aprendiste — ¡es lo más valioso!",
      "📊 El Dashboard te mostrará estadísticas de tu progreso a medida que agregues libros.",
    ],
    cta: "¡Empezar!",
  },
];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const { user } = useAuth();
  const { update } = useAppPreferences();
  const navigate = useNavigate();

  const current = STEPS[step];
  const Icon = current.icon;
  const firstName = user?.full_name?.split(" ")[0] || "";

  const finishOnboarding = () => {
    update("onboardingShown", true);
  };

  const handleNext = () => {
    if (current.ctaLink) {
      finishOnboarding();
      navigate(current.ctaLink);
      return;
    }
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      finishOnboarding();
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center p-4">
      <div className="max-w-lg w-full">
        {/* Step indicators */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div
              key={s.id}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === step ? "w-8 bg-primary" : i < step ? "w-4 bg-primary/40" : "w-4 bg-muted"
              }`}
            />
          ))}
        </div>

        {/* Card */}
        <div className="bg-card rounded-2xl border border-border shadow-sm p-8 space-y-6">
          {/* Icon */}
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Icon className="h-8 w-8 text-primary" />
            </div>
          </div>

          {/* Text */}
          <div className="text-center space-y-2">
            <h1 className="font-heading text-2xl font-bold tracking-tight">
              {current.title(firstName)}
            </h1>
            <p className="text-muted-foreground text-sm font-medium">{current.subtitle}</p>
          </div>

          {current.description && (
            <p className="text-sm text-muted-foreground text-center leading-relaxed">
              {current.description}
            </p>
          )}

          {current.tips && (
            <ul className="space-y-3">
              {current.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          )}

          {/* CTA */}
          <div className="space-y-3 pt-2">
            <Button onClick={handleNext} size="lg" className="w-full gap-2">
              {current.cta}
              <ChevronRight className="h-4 w-4" />
            </Button>
            {step < STEPS.length - 1 && (
              <button
                onClick={() => { finishOnboarding(); navigate("/"); }}
                className="w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Saltar introducción
              </button>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-4">
          Paso {step + 1} de {STEPS.length}
        </p>
      </div>
    </div>
  );
}