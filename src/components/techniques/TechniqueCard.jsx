import { Badge } from "@/components/ui/badge";
import { BookOpen, ChevronRight, ListChecks } from "lucide-react";

const difficultyStyles = {
  principiante: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
  intermedio: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400",
  avanzado: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400",
};

export default function TechniqueCard({ technique, onClick }) {
  const stepsCount = technique.steps?.length || 0;

  return (
    <button
      onClick={onClick}
      className="w-full text-left group rounded-xl border border-border/70 bg-card hover:border-primary/30 hover:shadow-md transition-all duration-300 overflow-hidden"
    >
      {technique.image_url ? (
        <div className="aspect-[3/2] overflow-hidden bg-muted">
          <img src={technique.image_url} alt={technique.name} className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500" />
        </div>
      ) : (
        <div className="aspect-[3/2] bg-muted/50 flex items-center justify-center">
          <BookOpen className="h-10 w-10 text-muted-foreground/30" />
        </div>
      )}
      <div className="p-4 space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading font-semibold text-base leading-snug group-hover:text-primary transition-colors line-clamp-2">
            {technique.name}
          </h3>
          <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
        </div>
        <div className="flex flex-wrap gap-2">
          {technique.difficulty && (
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${difficultyStyles[technique.difficulty]}`}>
              {technique.difficulty}
            </span>
          )}
          {technique.binding_type && (
            <Badge variant="secondary" className="text-xs">{technique.binding_type}</Badge>
          )}
        </div>
        {technique.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">{technique.description}</p>
        )}
        {stepsCount > 0 && (
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <ListChecks className="h-3.5 w-3.5" />
            {stepsCount} paso{stepsCount > 1 ? "s" : ""}
          </div>
        )}
      </div>
    </button>
  );
}