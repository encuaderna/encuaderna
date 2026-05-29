import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { ArrowLeft, BookOpen, Palette, Lightbulb, Pencil, Trash2, Loader2 } from "lucide-react";
import SectionHeading from "@/components/books/SectionHeading";
import DetailSection from "@/components/books/DetailSection";
import ReflectionCard from "@/components/books/ReflectionCard";
import MaterialsDisplay from "@/components/books/MaterialsDisplay";
import PDFGenerator from "@/components/books/PDFGenerator";
import ShareButton from "@/components/books/ShareButton";
import ProjectCard from "@/components/books/ProjectCard";

export default function BookDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const bookId = window.location.pathname.split("/books/")[1];
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: book, isLoading } = useQuery({
    queryKey: ["book", bookId],
    queryFn: async () => {
      const books = await base44.entities.Book.filter({ id: bookId });
      return books[0];
    },
    enabled: !!bookId,
  });

  const deleteMutation = useMutation({
    mutationFn: () => base44.entities.Book.delete(bookId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      navigate("/");
    },
  });

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="aspect-[3/2] rounded-xl" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    );
  }

  if (!book) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground">Libro no encontrado</p>
        <Button variant="link" onClick={() => navigate("/")}>Volver al inicio</Button>
      </div>
    );
  }

  const statusStyles = {
    "en proceso": "bg-accent text-accent-foreground",
    "terminado": "bg-primary/15 text-primary",
    "entregado": "bg-secondary text-secondary-foreground",
  };

  const hasBookSpecs = book.binding_type || book.page_count || book.paper_type || book.cover_material || book.thread_type;
  const hasDesignSpecs = book.heading_font || book.body_font || book.font_size_body || book.margins || book.printing_method;
  const hasReflections = book.reflection_learned || book.reflection_well_done || book.reflection_improve || book.reflection_next_time;
  const hasMaterials = book.materials_used && book.materials_used.length > 0;

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-12">
      <div className="flex items-center justify-between gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate("/")} aria-label="Volver" className="rounded-full">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex gap-2 flex-wrap">
          <PDFGenerator book={book} />
          <ProjectCard book={book} />
          <ShareButton bookId={bookId} />
          <Button variant="outline" size="sm" onClick={() => navigate(`/books/${bookId}/edit`)} className="gap-1.5">
            <Pencil className="h-3.5 w-3.5" /> Editar
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1.5 text-destructive hover:text-destructive">
                <Trash2 className="h-3.5 w-3.5" /> Eliminar
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>¿Eliminar este libro?</AlertDialogTitle>
                <AlertDialogDescription>Esta acción no se puede deshacer. Se eliminará permanentemente el registro de este libro.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={() => deleteMutation.mutate()} disabled={deleteMutation.isPending}>
                  {deleteMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin mr-1" /> : null}
                  Eliminar
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      {/* Header */}
      <div className="space-y-3">
        {book.cover_image && (
          <div className="rounded-xl overflow-hidden border border-border aspect-[3/2] bg-muted">
            <img src={book.cover_image} alt={`Portada de ${book.title}`} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="font-heading text-2xl font-bold tracking-tight">{book.title}</h1>
            {book.author && <p className="text-muted-foreground mt-0.5">{book.author}</p>}
          </div>
          {book.status && <Badge className={statusStyles[book.status]}>{book.status}</Badge>}
        </div>
        {book.date_completed && (
          <p className="text-sm text-muted-foreground">
            Completado el {format(new Date(book.date_completed), "d 'de' MMMM 'de' yyyy", { locale: es })}
          </p>
        )}
      </div>

      {/* Book specs */}
      {hasBookSpecs && (
        <>
          <Separator />
          <section>
            <SectionHeading icon={BookOpen} title="Especificaciones del libro" />
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <DetailSection label="Encuadernación" value={book.binding_type} />
              <DetailSection label="Páginas" value={book.page_count} />
              <DetailSection label="Tamaño" value={(book.book_width_cm && book.book_height_cm) ? `${book.book_width_cm} × ${book.book_height_cm} cm` : null} />
              <DetailSection label="Lomo" value={book.spine_width_cm ? `${book.spine_width_cm} cm` : null} />
              <DetailSection label="Papel" value={book.paper_type} />
              <DetailSection label="Fibra" value={book.paper_grain} />
              <DetailSection label="Cubierta" value={book.cover_material} />
              <DetailSection label="Hilo" value={[book.thread_type, book.thread_color].filter(Boolean).join(" — ") || null} />
              <DetailSection label="Adhesivo" value={book.adhesive_type} />
            </dl>
          </section>
        </>
      )}

      {/* Materials */}
      {hasMaterials && (
        <>
          <Separator />
          <MaterialsDisplay materials={book.materials_used} totalCost={book.total_material_cost} />
        </>
      )}

      {/* Design specs */}
      {hasDesignSpecs && (
        <>
          <Separator />
          <section>
            <SectionHeading icon={Palette} title="Diseño y maquetación" />
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <DetailSection label="Fuente títulos" value={book.heading_font} />
              <DetailSection label="Fuente cuerpo" value={book.body_font} />
              <DetailSection label="Tamaño fuente" value={book.font_size_body} />
              <DetailSection label="Interlineado" value={book.line_spacing} />
              <DetailSection label="Márgenes" value={book.margins} />
              <DetailSection label="Paleta de colores" value={book.color_palette} />
              <DetailSection label="Impresión" value={book.printing_method} />
              <div className="col-span-2 sm:col-span-3">
                <DetailSection label="Elementos decorativos" value={book.decorative_elements} />
              </div>
            </dl>
          </section>
        </>
      )}

      {/* Reflections */}
      {hasReflections && (
        <>
          <Separator />
          <section>
            <SectionHeading icon={Lightbulb} title="Metacognición" />
            <div className="space-y-3">
              <ReflectionCard emoji="💡" title="Lo que aprendí" text={book.reflection_learned} />
              <ReflectionCard emoji="✨" title="Lo que me quedó bien" text={book.reflection_well_done} />
              <ReflectionCard emoji="🔧" title="Lo que podría mejorar" text={book.reflection_improve} />
              <ReflectionCard emoji="🔄" title="Lo que haría diferente" text={book.reflection_next_time} />
            </div>
          </section>
        </>
      )}

      {/* Notes */}
      {book.notes && (
        <>
          <Separator />
          <section>
            <h3 className="font-heading font-semibold text-base mb-2">Notas</h3>
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{book.notes}</p>
          </section>
        </>
      )}
    </div>
  );
}