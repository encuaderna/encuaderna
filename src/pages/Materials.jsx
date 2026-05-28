import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Package, Plus, Trash2, Search, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const MATERIAL_TYPES = ["papel", "hilo", "adhesivo", "cuero", "tela", "decorativo", "otro"];
const UNITS = ["pieza", "metro", "kg", "g", "ml", "rollo", "bobina", "hoja", "paquete"];

const typeIcons = {
  papel: "📄",
  hilo: "🧵",
  adhesivo: "💧",
  cuero: "🎒",
  tela: "🧵",
  decorativo: "✨",
  otro: "📦",
};

function MaterialForm({ onSuccess, initialData = null }) {
  const [data, setData] = useState(initialData || {});
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (formData) =>
      initialData
        ? base44.entities.Material.update(initialData.id, formData)
        : base44.entities.Material.create(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["materials"] });
      setData({});
      onSuccess?.();
    },
  });

  const handleChange = (name, value) => {
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!data.name || !data.type || !data.unit || !data.cost_per_unit) return;
    const { id, created_date, updated_date, created_by, ...cleanData } = data;
    createMutation.mutate(cleanData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 p-4 border border-border rounded-lg bg-muted/30">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label className="text-xs font-medium">Nombre *</Label>
          <Input
            value={data.name || ""}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Ej: Papel Fabriano Artistico"
          />
        </div>

        <div className="space-y-1">
          <Label className="text-xs font-medium">Tipo *</Label>
          <Select value={data.type || ""} onValueChange={(v) => handleChange("type", v)}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar..." />
            </SelectTrigger>
            <SelectContent>
              {MATERIAL_TYPES.map((t) => (
                <SelectItem key={t} value={t}>
                  {typeIcons[t]} {t.charAt(0).toUpperCase() + t.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <Label className="text-xs font-medium">Unidad *</Label>
          <Select value={data.unit || ""} onValueChange={(v) => handleChange("unit", v)}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar..." />
            </SelectTrigger>
            <SelectContent>
              {UNITS.map((u) => (
                <SelectItem key={u} value={u}>
                  {u}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <Label className="text-xs font-medium">Costo por unidad *</Label>
          <Input
            type="number"
            step="0.01"
            value={data.cost_per_unit || ""}
            onChange={(e) => handleChange("cost_per_unit", parseFloat(e.target.value) || "")}
            placeholder="0.00"
          />
        </div>

        <div className="space-y-1">
          <Label className="text-xs font-medium">Stock</Label>
          <Input
            type="number"
            step="0.1"
            value={data.stock_quantity || ""}
            onChange={(e) => handleChange("stock_quantity", parseFloat(e.target.value) || 0)}
            placeholder="0"
          />
        </div>

        <div className="space-y-1">
          <Label className="text-xs font-medium">Proveedor</Label>
          <Input
            value={data.supplier || ""}
            onChange={(e) => handleChange("supplier", e.target.value)}
            placeholder="Ej: Papelería Local"
          />
        </div>

        <div className="space-y-1">
          <Label className="text-xs font-medium">Color</Label>
          <Input
            value={data.color || ""}
            onChange={(e) => handleChange("color", e.target.value)}
            placeholder="Ej: Azul marino"
          />
        </div>
      </div>

      <div className="space-y-1">
        <Label className="text-xs font-medium">Notas</Label>
        <Textarea
          value={data.notes || ""}
          onChange={(e) => handleChange("notes", e.target.value)}
          placeholder="Propiedades especiales, recomendaciones..."
          rows={2}
        />
      </div>

      <Button type="submit" disabled={createMutation.isPending} className="w-full gap-2">
        {createMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
        {initialData ? "Actualizar" : "Añadir material"}
      </Button>
    </form>
  );
}

export default function Materials() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const queryClient = useQueryClient();

  const { data: materials = [], isLoading } = useQuery({
    queryKey: ["materials"],
    queryFn: () => base44.entities.Material.list("-created_date"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Material.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["materials"] }),
  });

  const filtered = materials.filter((m) => {
    const matchSearch =
      m.name?.toLowerCase().includes(search.toLowerCase()) ||
      m.supplier?.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || m.type === typeFilter;
    return matchSearch && matchType;
  });

  const editingMaterial = editingId ? materials.find((m) => m.id === editingId) : null;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">Inventario de materiales</h1>
        <p className="text-muted-foreground text-sm">Gestiona tu catálogo de insumos y costos</p>
      </div>

      {!isLoading && materials.length > 0 && (
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre o proveedor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Filtrar..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los tipos</SelectItem>
              {MATERIAL_TYPES.map((t) => (
                <SelectItem key={t} value={t}>
                  {typeIcons[t]} {t.charAt(0).toUpperCase() + t.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {showForm && (
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}>
          <MaterialForm
            onSuccess={() => {
              setShowForm(false);
              setEditingId(null);
            }}
            initialData={editingMaterial}
          />
        </motion.div>
      )}

      {!showForm && (
        <Button onClick={() => setShowForm(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Nuevo material
        </Button>
      )}

      {isLoading ? (
        <div className="grid gap-3">
          {Array(4).fill(0).map((_, i) => (
            <Skeleton key={i} className="h-20 rounded-lg" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-center text-muted-foreground py-12 text-sm">
          {materials.length === 0 ? "Comienza añadiendo tus primeros materiales" : "No se encontraron materiales"}
        </p>
      ) : (
        <div className="grid gap-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((material, idx) => (
              <motion.div
                key={material.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, delay: idx * 0.05 }}
                className="p-4 rounded-lg border border-border bg-card hover:border-primary/30 transition-colors"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-start">
                  <div>
                    <h3 className="font-medium text-sm">
                      {typeIcons[material.type]} {material.name}
                    </h3>
                    {material.color && <p className="text-xs text-muted-foreground mt-0.5">{material.color}</p>}
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Precio</p>
                    <p className="text-sm font-mono">${material.cost_per_unit.toFixed(2)}/{material.unit}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Stock</p>
                    <p className="text-sm font-medium">{material.stock_quantity} {material.unit}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Proveedor</p>
                    <p className="text-sm">{material.supplier || "—"}</p>
                  </div>

                  <div className="flex gap-2 sm:col-span-2 lg:col-span-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditingId(material.id);
                        setShowForm(true);
                      }}
                      className="flex-1"
                    >
                      Editar
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>¿Eliminar este material?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Se eliminarán todos los registros asociados a este material.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => deleteMutation.mutate(material.id)}
                            disabled={deleteMutation.isPending}
                          >
                            Eliminar
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}