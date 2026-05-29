import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Plus, Search, GraduationCap } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import TechniqueCard from "@/components/techniques/TechniqueCard";
import TechniqueForm from "@/components/techniques/TechniqueForm";
import TechniqueDetail from "@/components/techniques/TechniqueDetail";

export default function Techniques() {
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null); // technique being viewed
  const [editing, setEditing] = useState(null);   // null | "new" | technique object
  const [sheetOpen, setSheetOpen] = useState(false);

  const { data: techniques = [], isLoading } = useQuery({
    queryKey: ["techniques"],
    queryFn: async () => {
      const user = await base44.auth.me();
      return base44.entities.Technique.filter({ created_by: user.email }, "-created_date");
    },
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Technique.create(data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["techniques"] }); closeSheet(); },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Technique.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["techniques"] }); closeSheet(); },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Technique.delete(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["techniques"] }); setSelected(null); setSheetOpen(false); },
  });

  const openNew = () => { setEditing("new"); setSelected(null); setSheetOpen(true); };
  const openEdit = (t) => { setEditing(t); setSelected(null); setSheetOpen(true); };
  const openDetail = (t) => { setSelected(t); setEditing(null); setSheetOpen(true); };
  const closeSheet = () => { setSheetOpen(false); setSelected(null); setEditing(null); };

  const handleSubmit = (data) => {
    if (editing === "new") createMutation.mutate(data);
    else updateMutation.mutate({ id: editing.id, data });
  };

  const filtered = techniques.filter(t =>
    [t.name, t.binding_type, t.difficulty, t.description].some(f =>
      f?.toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
            Biblioteca de técnicas
          </h1>
          <p className="text-muted-foreground text-sm">
            Tus notas personales sobre cada técnica de encuadernación
          </p>
        </div>
        <Button onClick={openNew} size="sm" className="gap-1.5 shrink-0">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Nueva técnica</span>
        </Button>
      </div>

      {!isLoading && techniques.length > 0 && (
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar técnica..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array(3).fill(0).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-[3/2] rounded-xl" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      ) : techniques.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <GraduationCap className="h-8 w-8 text-primary/60" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-lg">Sin técnicas aún</h3>
            <p className="text-muted-foreground text-sm mt-1">
              Documenta tus técnicas favoritas con pasos, consejos y referencias.
            </p>
          </div>
          <Button onClick={openNew} className="gap-1.5">
            <Plus className="h-4 w-4" /> Añadir primera técnica
          </Button>
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-muted-foreground text-sm py-12 text-center">
          No se encontraron técnicas con "{search}"
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(t => (
            <TechniqueCard key={t.id} technique={t} onClick={() => openDetail(t)} />
          ))}
        </div>
      )}

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="overflow-y-auto sm:max-w-xl w-full">
          <SheetHeader className="mb-6">
            <SheetTitle className="font-heading">
              {editing === "new" ? "Nueva técnica" : editing ? "Editar técnica" : "Detalle"}
            </SheetTitle>
          </SheetHeader>

          {editing ? (
            <TechniqueForm
              technique={editing === "new" ? null : editing}
              onSubmit={handleSubmit}
              onCancel={closeSheet}
              isLoading={createMutation.isPending || updateMutation.isPending}
            />
          ) : selected ? (
            <TechniqueDetail
              technique={selected}
              onClose={closeSheet}
              onEdit={() => openEdit(selected)}
              onDelete={() => deleteMutation.mutate(selected.id)}
            />
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}