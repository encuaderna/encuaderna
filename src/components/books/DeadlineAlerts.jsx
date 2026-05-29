import { Link } from "react-router-dom";
import { AlertTriangle, Clock } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { getDeadlineUrgency } from "@/lib/deadlineUtils";

export default function DeadlineAlerts({ books }) {
  const alerts = books
    .filter((b) => getDeadlineUrgency(b) !== null)
    .map((b) => ({ book: b, urgency: getDeadlineUrgency(b) }))
    .sort((a, b) => a.urgency.daysLeft - b.urgency.daysLeft);

  if (alerts.length === 0) return null;

  return (
    <div className="space-y-2">
      {alerts.map(({ book, urgency }) => (
        <Link
          key={book.id}
          to={`/books/${book.id}`}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-sm transition-colors hover:opacity-80
            ${urgency.level === "overdue"
              ? "bg-destructive/10 border-destructive/30 text-destructive"
              : urgency.level === "urgent"
              ? "bg-orange-50 border-orange-200 text-orange-700 dark:bg-orange-950/30 dark:border-orange-800 dark:text-orange-400"
              : "bg-yellow-50 border-yellow-200 text-yellow-700 dark:bg-yellow-950/30 dark:border-yellow-800 dark:text-yellow-400"
            }`}
        >
          {urgency.level === "overdue"
            ? <AlertTriangle className="h-4 w-4 shrink-0" />
            : <Clock className="h-4 w-4 shrink-0" />
          }
          <span className="flex-1 font-medium line-clamp-1">{book.title}</span>
          <span className="text-xs shrink-0">
            {urgency.level === "overdue"
              ? `Venció el ${format(new Date(book.date_completed), "d MMM", { locale: es })}`
              : urgency.daysLeft === 0
              ? "Vence hoy"
              : `Vence en ${urgency.daysLeft} día${urgency.daysLeft > 1 ? "s" : ""}`
            }
          </span>
        </Link>
      ))}
    </div>
  );
}