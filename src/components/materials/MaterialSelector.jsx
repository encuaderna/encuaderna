import { useState, useMemo } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Trash2, Plus, Package } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function MaterialSelector({ materialsUsed, onMaterialsChange }) {
  const [selectedMaterialId, setSelectedMaterialId] = useState("");
  const [quantity, setQuantity] = useState("");

  const { data: materials = [] } = useQuery({
    queryKey: ["materials"],
    queryFn: () => base44.entities.Material.list("-created_date"),
  });

  const selectedMaterial = materials.find((m) => m.id === selectedMaterialId);

  const totalCost = useMemo(() => {
    return (materialsUsed || []).reduce((sum, item) => sum + (item.total_cost || 0), 0);
  }, [materialsUsed]);

  const handleAddMaterial = () => {
    if (!selectedMaterialId || !quantity || parseFloat(quantity) <= 0) return;

    const material = materials.find((m) => m.id === selectedMaterialId);
    const qtys = parseFloat(quantity);
    const unitCost = material.cost_per_unit;
    const totalItemCost = qtys * unitCost;

    const newMaterial = {
      material_id: selectedMaterialId,
      material_name: material.name,
      material_type: material.type,
      unit: material.unit,
      quantity_used: qtys,
      unit_cost: unitCost,
      total_cost: totalItemCost,
    };

    const existing = materialsUsed?.findIndex((m) => m.material_id === selectedMaterialId) ?? -1;
    let updated;

    if (existing >= 0) {
      updated = [...(materialsUsed || [])];
      updated[existing] = {
        ...updated[existing],
        quantity_used: updated[existing].quantity_used + qtys,
        total_cost: (updated[existing].quantity_used + qtys) * unitCost,
      };
    } else {
      updated = [...(materialsUsed || []), newMaterial];
    }

    onMaterialsChange(updated);
    setSelectedMaterialId("");
    setQuantity("");
  };

  const handleRemoveMaterial = (materialId) => {
    onMaterialsChange((materialsUsed || []).filter((m) => m.material_id !== materialId));
  };

  const typeIcons = {
    papel: "📄",
    hilo: "🧵",
    adhesivo: "💧",
    cuero: "🎒",
    tela: "🧵",
    decorativo: "✨",
    otro: "📦",
  };

  return (
    <section className="space-y-4">
      <div>
        <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
          <Package className="h-4 w-4" />
          Materiales utilizados
        </h4>
        <div className="space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="space-y-1.5">
              <Label htmlFor="material-select" className="text-xs font-medium">
                Material
              </Label>
              <Select value={selectedMaterialId} onValueChange={setSelectedMaterialId}>
                <SelectTrigger id="material-select">
                  <SelectValue placeholder="Seleccionar..." />
                </SelectTrigger>
                <SelectContent>
                  {materials.map((mat) => (
                    <SelectItem key={mat.id} value={mat.id}>
                      {typeIcons[mat.type] || "📦"} {mat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="material-quantity" className="text-xs font-medium">
                Cantidad {selectedMaterial && `(${selectedMaterial.unit})`}
              </Label>
              <Input
                id="material-quantity"
                type="number"
                step="0.1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="0"
              />
            </div>

            <div className="flex items-end pt-1">
              <Button
                type="button"
                size="sm"
                onClick={handleAddMaterial}
                disabled={!selectedMaterialId || !quantity || parseFloat(quantity) <= 0}
                className="w-full gap-1.5"
              >
                <Plus className="h-3.5 w-3.5" />
                Añadir
              </Button>
            </div>
          </div>

          {selectedMaterial && (
            <p className="text-xs text-muted-foreground">
              Costo: ${(selectedMaterial.cost_per_unit * (parseFloat(quantity) || 0)).toFixed(2)}
            </p>
          )}
        </div>
      </div>

      {(materialsUsed || []).length > 0 && (
        <div className="space-y-2.5 pt-2">
          <div className="space-y-2">
            <AnimatePresence mode="popLayout">
              {(materialsUsed || []).map((item, idx) => (
                <motion.div
                  key={item.material_id}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-border bg-muted/40 text-sm"
                >
                  <div className="flex-1 min-w-0">
                    <div className="font-medium">
                      {typeIcons[item.material_type]} {item.material_name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {item.quantity_used} {item.unit} × ${item.unit_cost.toFixed(2)}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="font-mono">
                      ${item.total_cost.toFixed(2)}
                    </Badge>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive hover:text-destructive"
                      onClick={() => handleRemoveMaterial(item.material_id)}
                      aria-label="Eliminar material"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="flex justify-end items-center gap-2 pt-2 border-t border-border">
            <span className="text-sm font-medium">Costo total de materiales:</span>
            <Badge className="text-base font-mono font-bold px-3 py-1">
              ${totalCost.toFixed(2)}
            </Badge>
          </div>
        </div>
      )}
    </section>
  );
}