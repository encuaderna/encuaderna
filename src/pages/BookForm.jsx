import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Loader2, Save } from "lucide-react";
import FormField from "@/components/books/FormField";
import CoverUploader from "@/components/books/CoverUploader";
import BookSpecsForm from "@/components/books/BookSpecsForm";
import DesignSpecsForm from "@/components/books/DesignSpecsForm";
import ReflectionForm from "@/components/books/ReflectionForm";
import MaterialSelector from "@/components/materials/MaterialSelector";

const STATUS_OPTIONS = ["en proceso", "terminado", "entregado"];

export default function BookForm() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [data, setData] = useState({});

  const handleChange = (name, value) => {
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const createMutation = useMutation({
    mutationFn: (bookData) => base44.entities.Book.create(bookData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      navigate("/");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!data.title?.trim()) return;
    createMutation.mutate(data);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto pb-12">
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => navigate(-1)}
          aria-label="Volver"
          className="rounded-full"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="font-heading text-xl sm:text-2xl font-bold tracking-tight">
          Nuevo libro
        </h1>
      </div>

      {/* Basic info */}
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
        <Button type="submit" disabled={createMutation.isPending || !data.title?.trim()} className="gap-2">
          {createMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Guardar libro
        </Button>
      </div>
    </form>
  );
}