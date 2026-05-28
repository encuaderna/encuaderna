import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Loader2, Save } from "lucide-react";
import FormField from "@/components/books/FormField";
import CoverUploader from "@/components/books/CoverUploader";
import BookSpecsForm from "@/components/books/BookSpecsForm";
import DesignSpecsForm from "@/components/books/DesignSpecsForm";
import ReflectionForm from "@/components/books/ReflectionForm";
import MaterialSelector from "@/components/materials/MaterialSelector";

const STATUS_OPTIONS = ["en proceso", "terminado", "entregado"];

export default function BookEdit() {
  const bookId = window.location.pathname.split("/books/")[1]?.split("/edit")[0];
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [data, setData] = useState(null);

  const { data: book, isLoading } = useQuery({
    queryKey: ["book", bookId],
    queryFn: async () => {
      const books = await base44.entities.Book.filter({ id: bookId });
      return books[0];
    },
    enabled: !!bookId,
  });

  useEffect(() => {
    if (book && !data) {
      setData({ ...book });
    }
  }, [book]);

  const handleChange = (name, value) => {
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const updateMutation = useMutation({
    mutationFn: (bookData) => base44.entities.Book.update(bookId, bookData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      queryClient.invalidateQueries({ queryKey: ["book", bookId] });
      navigate(`/books/${bookId}`);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!data?.title?.trim()) return;
    const { id, created_date, updated_date, created_by, ...cleanData } = data;
    updateMutation.mutate(cleanData);
  };

  if (isLoading || !data) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto pb-12">
      <div className="flex items-center gap-3">
        <Button type="button" variant="ghost" size="icon" onClick={() => navigate(-1)} aria-label="Volver" className="rounded-full">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="font-heading text-xl sm:text-2xl font-bold tracking-tight">
          Editar libro
        </h1>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Título *" name="title" value={data.title} onChange={handleChange} placeholder="Nombre del proyecto" />
          <FormField label="Autor / destinatario" name="author" value={data.author} onChange={handleChange} placeholder="¿Para quién es?" />
          <FormField label="Fecha de finalización" name="date_completed" value={data.date_completed} onChange={handleChange} type="date" />
          <FormField label="Estado" name="status" value={data.status} onChange={handleChange} type="select" options={STATUS_OPTIONS} />
        </div>
        <CoverUploader value={data.cover_image} onChange={handleChange} />
      </div>

      <Separator />
      <BookSpecsForm data={data} onChange={handleChange} />

      <Separator />
      <DesignSpecsForm data={data} onChange={handleChange} />

      <Separator />
      <ReflectionForm data={data} onChange={handleChange} />

      <Separator />
      <MaterialSelector
        materialsUsed={data.materials_used || []}
        onMaterialsChange={(materials) => {
          const totalCost = materials.reduce((sum, m) => sum + (m.total_cost || 0), 0);
          handleChange("materials_used", materials);
          handleChange("total_material_cost", totalCost);
        }}
      />

      <Separator />
      <FormField label="Notas generales" name="notes" value={data.notes} onChange={handleChange} type="textarea" placeholder="Cualquier otra observación del proyecto..." rows={3} />

      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={() => navigate(-1)}>
          Cancelar
        </Button>
        <Button type="submit" disabled={updateMutation.isPending || !data.title?.trim()} className="gap-2">
          {updateMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Guardar cambios
        </Button>
      </div>
    </form>
  );
}