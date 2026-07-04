import { Badge } from "@/components/ui/badge";
import { Package } from "lucide-react";

const typeIcons = {
  papel: "📄",
  hilo: "🧵",
  adhesivo: "💧",
  cuero: "🎒",
  tela: "🧵",
  decorativo: "✨",
  otro: "📦",
};

export default function MaterialsDisplay({ materials, totalCost }) {
  if (!materials || materials.length === 0) return null;

  return (
    <section>
      <h3 className="font-heading font-semibold text-base mb-4 flex items-center gap-2">
        <Package className="h-5 w-5" />
        Materiales utilizados
      </h3>

      <div className="space-y-2">
        {materials.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/30 text-sm">
            <div className="flex-1">
              <p className="font-medium">
                {typeIcons[item.material_type]} {item.material_name}
              </p>
              <p className="text-xs text-muted-foreground">
                {item.quantity_used} {item.unit} × ${(item.unit_cost ?? 0).toFixed(2)}
              </p>
            </div>
            <Badge variant="secondary" className="font-mono">
              ${(item.total_cost ?? 0).toFixed(2)}
            </Badge>
          </div>
        ))}
      </div>

      {totalCost > 0 && (
        <div className="flex justify-end items-center gap-2 mt-4 pt-3 border-t border-border">
          <span className="text-sm font-medium">Costo total de materiales:</span>
          <Badge className="text-base font-mono font-bold px-3 py-1">
            ${totalCost.toFixed(2)}
          </Badge>
        </div>
      )}
    </section>
  );
}