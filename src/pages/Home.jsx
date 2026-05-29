import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Search, Lock, Bell } from "lucide-react";
import BookCard from "@/components/books/BookCard";
import EmptyState from "@/components/books/EmptyState";
import { Skeleton } from "@/components/ui/skeleton";
import DeadlineAlerts from "@/components/books/DeadlineAlerts";
import { getDeadlineUrgency } from "@/lib/deadlineUtils";
import PortfolioPDFGenerator from "@/components/books/PortfolioPDFGenerator";

export default function Home() {
  const [search, setSearch] = useState("");

  const { data: books = [], isLoading } = useQuery({
    queryKey: ["books"],
    queryFn: async () => {
      const user = await base44.auth.me();
      return base44.entities.Book.filter({ created_by: user.email }, "-created_date");
    },
  });

  const filtered = books.filter((b) =>
    [b.title, b.author, b.binding_type].some((f) =>
      f?.toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
              Mis libros encuadernados
            </h1>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
              <Lock className="h-3.5 w-3.5" />
              Privado
            </div>
          </div>
          <p className="text-muted-foreground text-sm">
            Tu registro de proyectos artesanales — solo visible para ti
          </p>
        </div>
        {books.length > 0 && <PortfolioPDFGenerator books={books} />}
      </div>

      {!isLoading && books.some((b) => getDeadlineUrgency(b)) && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Bell className="h-4 w-4" />
            Fechas próximas o vencidas
          </div>
          <DeadlineAlerts books={books} />
        </div>
      )}

      {!isLoading && books.length > 0 && (
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por título, autor o tipo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            aria-label="Buscar libros"
          />
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array(6).fill(0).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-[3/2] rounded-xl" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      ) : books.length === 0 ? (
        <EmptyState />
      ) : filtered.length === 0 ? (
        <p className="text-muted-foreground text-sm py-12 text-center">
          No se encontraron libros con "{search}"
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((book, i) => (
            <BookCard key={book.id} book={book} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}