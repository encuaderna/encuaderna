import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Calendar, Ruler } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function PublicGallery() {
  const bookId = window.location.pathname.split("/gallery/")[1];
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [lightbox, setLightbox] = useState(null); // image url

  useEffect(() => {
    base44.entities.Book.filter({ id: bookId })
      .then((res) => {
        if (res[0]) setBook(res[0]);
        else setNotFound(true);
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [bookId]);

  if (loading) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
    </div>
  );

  if (notFound) return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4 text-center px-4">
      <BookOpen className="h-12 w-12 text-muted-foreground/40" />
      <h1 className="font-heading text-2xl font-bold">Proyecto no encontrado</h1>
      <p className="text-muted-foreground">Este enlace no corresponde a ningún proyecto.</p>
    </div>
  );

  // Collect all images (cover + any additional if added in future)
  const images = [book.cover_image].filter(Boolean);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative bg-gradient-to-b from-primary/10 to-background pt-16 pb-12 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium mb-2">
            <BookOpen className="h-3.5 w-3.5" />
            Bitácora de encuadernación
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">{book.title}</h1>
          {book.author && <p className="text-muted-foreground text-lg">{book.author}</p>}
          <div className="flex flex-wrap gap-2 justify-center">
            {book.status && (
              <Badge variant="secondary" className="text-sm">{book.status}</Badge>
            )}
            {book.binding_type && (
              <Badge variant="outline" className="text-sm">{book.binding_type}</Badge>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 pb-20 space-y-10">

        {/* Gallery */}
        {images.length > 0 && (
          <section className="space-y-3">
            <h2 className="font-heading font-semibold text-lg">Galería</h2>
            <div className={`grid gap-3 ${images.length === 1 ? "grid-cols-1" : "grid-cols-2 sm:grid-cols-3"}`}>
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setLightbox(img)}
                  className="rounded-xl overflow-hidden border border-border aspect-[3/2] bg-muted hover:opacity-90 transition-opacity"
                >
                  <img src={img} alt={`Imagen ${i + 1} de ${book.title}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Info grid */}
        <section className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {book.date_completed && (
            <div className="bg-card border border-border rounded-xl p-4 space-y-1">
              <p className="text-xs text-muted-foreground flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> Fecha</p>
              <p className="font-medium text-sm">{format(new Date(book.date_completed), "d MMM yyyy", { locale: es })}</p>
            </div>
          )}
          {book.page_count && (
            <div className="bg-card border border-border rounded-xl p-4 space-y-1">
              <p className="text-xs text-muted-foreground">Páginas</p>
              <p className="font-medium text-sm">{book.page_count}</p>
            </div>
          )}
          {book.book_width_cm && book.book_height_cm && (
            <div className="bg-card border border-border rounded-xl p-4 space-y-1">
              <p className="text-xs text-muted-foreground flex items-center gap-1"><Ruler className="h-3.5 w-3.5" /> Tamaño</p>
              <p className="font-medium text-sm">{book.book_width_cm} × {book.book_height_cm} cm</p>
            </div>
          )}
          {book.paper_type && (
            <div className="bg-card border border-border rounded-xl p-4 space-y-1">
              <p className="text-xs text-muted-foreground">Papel</p>
              <p className="font-medium text-sm">{book.paper_type}</p>
            </div>
          )}
          {book.cover_material && (
            <div className="bg-card border border-border rounded-xl p-4 space-y-1">
              <p className="text-xs text-muted-foreground">Cubierta</p>
              <p className="font-medium text-sm">{book.cover_material}</p>
            </div>
          )}
          {book.thread_type && (
            <div className="bg-card border border-border rounded-xl p-4 space-y-1">
              <p className="text-xs text-muted-foreground">Hilo</p>
              <p className="font-medium text-sm">{book.thread_type}{book.thread_color ? ` · ${book.thread_color}` : ""}</p>
            </div>
          )}
        </section>

        {book.notes && (
          <section className="space-y-2">
            <h2 className="font-heading font-semibold text-lg">Notas del proyecto</h2>
            <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">{book.notes}</p>
          </section>
        )}

        <footer className="text-center text-xs text-muted-foreground pt-8 border-t border-border">
          Creado con <span className="font-medium text-primary">Bitácora de encuadernación</span>
        </footer>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <img src={lightbox} alt="Vista ampliada" className="max-w-full max-h-full rounded-xl object-contain" />
        </div>
      )}
    </div>
  );
}