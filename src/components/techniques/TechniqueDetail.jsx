import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { X, Pencil, Trash2, BookOpen, ListChecks, Lightbulb, ExternalLink } from "lucide-react";

const difficultyStyles = {
  principiante: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
  intermedio: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400",
  avanzado: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400",
};

export default function TechniqueDetail({ technique, onClose, onEdit, onDelete }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <h2 className="font-heading text-xl font-bold">{technique.name}</h2>
          <div className="flex flex-wrap gap-2">
            {technique.difficulty && (
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${difficultyStyles[technique.difficulty]}`}>
                {technique.difficulty}
              </span>
            )}
            {technique.binding_type && (
              <Badge variant="secondary">{technique.binding_type}</Badge>
            )}
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}><X className="h-4 w-4" /></Button>
      </div>

      {technique.image_url && (
        <img src={technique.image_url} alt={technique.name} className="w-full rounded-xl object-cover max-h-52" />
      )}

      {technique.description && (
        <div>
          <h3 className="font-medium text-sm text-muted-foreground mb-1.5">Descripción</h3>
          <p className="text-sm leading-relaxed">{technique.description}</p>
        </div>
      )}

      {technique.materials_needed && (
        <>
          <Separator />
          <div>
            <h3 className="font-medium text-sm flex items-center gap-1.5 mb-2">
              <BookOpen className="h-4 w-4 text-primary" /> Materiales necesarios
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{technique.materials_needed}</p>
          </div>
        </>
      )}

      {technique.steps?.length > 0 && (
        <>
          <Separator />
          <div>
            <h3 className="font-medium text-sm flex items-center gap-1.5 mb-3">
              <ListChecks className="h-4 w-4 text-primary" /> Pasos del proceso
            </h3>
            <ol className="space-y-3">
              {technique.steps.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/15 text-primary text-xs font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <div>
                    {step.title && <p className="font-medium text-sm">{step.title}</p>}
                    {step.description && <p className="text-sm text-muted-foreground mt-0.5">{step.description}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </>
      )}

      {technique.tips && (
        <>
          <Separator />
          <div>
            <h3 className="font-medium text-sm flex items-center gap-1.5 mb-2">
              <Lightbulb className="h-4 w-4 text-yellow-500" /> Consejos y trucos
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{technique.tips}</p>
          </div>
        </>
      )}

      {technique.references && (
        <>
          <Separator />
          <div>
            <h3 className="font-medium text-sm flex items-center gap-1.5 mb-2">
              <ExternalLink className="h-4 w-4 text-primary" /> Referencias y recursos
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{technique.references}</p>
          </div>
        </>
      )}

      <Separator />
      <div className="flex gap-2 justify-end">
        <Button variant="outline" size="sm" onClick={onDelete} className="text-destructive hover:text-destructive gap-1.5">
          <Trash2 className="h-3.5 w-3.5" /> Eliminar
        </Button>
        <Button size="sm" onClick={onEdit} className="gap-1.5">
          <Pencil className="h-3.5 w-3.5" /> Editar
        </Button>
      </div>
    </div>
  );
}