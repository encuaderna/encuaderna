import { Link } from "react-router-dom";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Calendar, Ruler, Lock, AlertTriangle, Clock } from "lucide-react";
import { motion } from "framer-motion";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { getDeadlineUrgency } from "@/lib/deadlineUtils";

const statusStyles = {
  "en proceso": "bg-accent text-accent-foreground",
  "terminado": "bg-primary/15 text-primary",
  "entregado": "bg-secondary text-secondary-foreground",
};

export default function BookCard({ book, index }) {
  const urgency = getDeadlineUrgency(book);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
    >
      <Link
        to={`/books/${book.id}`}
        className="block group rounded-xl border border-border/70 bg-card hover:border-primary/30 hover:shadow-md transition-all duration-300 overflow-hidden"
        aria-label={`Ver detalles de ${book.title}`}
      >
        <div className="relative">
          {book.cover_image ? (
            <div className="aspect-[3/2] overflow-hidden bg-muted">
              <img
                src={book.cover_image}
                alt={`Portada de ${book.title}`}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          ) : (
            <div className="aspect-[3/2] bg-muted/50 flex items-center justify-center">
              <BookOpen className="h-10 w-10 text-muted-foreground/30" />
            </div>
          )}
          {urgency && (
            <div className={`absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold
              ${urgency.level === "overdue"
                ? "bg-destructive text-destructive-foreground"
                : urgency.level === "urgent"
                ? "bg-orange-500 text-white"
                : "bg-yellow-400 text-yellow-900"
              }`}>
              {urgency.level === "overdue"
                ? <AlertTriangle className="h-3 w-3" />
                : <Clock className="h-3 w-3" />
              }
              {urgency.level === "overdue" ? "Vencido" : urgency.daysLeft === 0 ? "Hoy" : urgency.label}
            </div>
          )}
        </div>

        <div className="p-4 space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-heading font-semibold text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors">
              {book.title}
            </h3>
            <div className="flex items-center gap-1.5 shrink-0">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="flex items-center justify-center h-6 w-6 rounded-full bg-primary/10">
                      <Lock className="h-3 w-3 text-primary" />
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="left" className="text-xs">
                    Solo visible para ti
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              {book.status && (
                <Badge variant="secondary" className={`text-xs ${statusStyles[book.status] || ""}`}>
                  {book.status}
                </Badge>
              )}
            </div>
          </div>

          {book.author && (
            <p className="text-sm text-muted-foreground">{book.author}</p>
          )}

          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground pt-1">
            {book.binding_type && (
              <span className="flex items-center gap-1">
                <BookOpen className="h-3 w-3" />
                {book.binding_type}
              </span>
            )}
            {(book.book_width_cm && book.book_height_cm) && (
              <span className="flex items-center gap-1">
                <Ruler className="h-3 w-3" />
                {book.book_width_cm}×{book.book_height_cm} cm
              </span>
            )}
            {book.date_completed && (
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {format(new Date(book.date_completed), "d MMM yyyy", { locale: es })}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}