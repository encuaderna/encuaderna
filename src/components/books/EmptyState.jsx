import { Link } from "react-router-dom";
import { BookOpen, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
        <BookOpen className="h-8 w-8 text-primary/60" />
      </div>
      <h2 className="font-heading text-xl font-semibold mb-2">
        Tu cuaderno está vacío
      </h2>
      <p className="text-muted-foreground max-w-sm mb-8 text-sm leading-relaxed">
        Comienza registrando tu primer libro encuadernado. Guarda las especificaciones técnicas y tus reflexiones de cada proyecto.
      </p>
      <Link to="/books/new">
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Registrar mi primer libro
        </Button>
      </Link>
    </div>
  );
}