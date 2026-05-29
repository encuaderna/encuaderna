import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, GripVertical } from "lucide-react";

const BINDING_TYPES = [
  "cosido japonés","cosido copto","cosido francés","cosido belga","cosido largo",
  "encuadernación de tapa dura","encuadernación de tapa blanda","acordeón","canutillo","grapa","otro"
];

const DIFFICULTIES = ["principiante", "intermedio", "avanzado"];

const difficultyColors = {
  principiante: "text-green-600",
  intermedio: "text-yellow-600",
  avanzado: "text-red-600",
};

export default function TechniqueForm({ technique, onSubmit, onCancel, isLoading }) {
  const [form, setForm] = useState(technique || {
    name: "", binding_type: "", difficulty: "principiante",
    description: "", materials_needed: "", tips: "", references: "", image_url: "",
    steps: []
  });

  const set = (field, value) => setForm(f => ({ ...f, [field]: value }));

  const addStep = () => {
    setForm(f => ({
      ...f,
      steps: [...(f.steps || []), { order: (f.steps?.length || 0) + 1, title: "", description: "" }]
    }));
  };

  const updateStep = (i, field, value) => {
    setForm(f => {
      const steps = [...(f.steps || [])];
      steps[i] = { ...steps[i], [field]: value };
      return { ...f, steps };
    });
  };

  const removeStep = (i) => {
    setForm(f => {
      const steps = f.steps.filter((_, idx) => idx !== i).map((s, idx) => ({ ...s, order: idx + 1 }));
      return { ...f, steps };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Nombre de la técnica *</Label>
          <Input value={form.name} onChange={e => set("name", e.target.value)} required placeholder="Ej: Cosido copto con tapa flexible" />
        </div>
        <div className="space-y-1.5">
          <Label>Tipo de encuadernación</Label>
          <Select value={form.binding_type} onValueChange={v => set("binding_type", v)}>
            <SelectTrigger><SelectValue placeholder="Seleccionar..." /></SelectTrigger>
            <SelectContent>
              {BINDING_TYPES.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Dificultad</Label>
          <Select value={form.difficulty} onValueChange={v => set("difficulty", v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {DIFFICULTIES.map(d => (
                <SelectItem key={d} value={d}>
                  <span className={difficultyColors[d]}>{d}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>URL de imagen ilustrativa</Label>
          <Input value={form.image_url} onChange={e => set("image_url", e.target.value)} placeholder="https://..." />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>Descripción general</Label>
        <Textarea rows={3} value={form.description} onChange={e => set("description", e.target.value)} placeholder="¿En qué consiste esta técnica?" />
      </div>

      <div className="space-y-1.5">
        <Label>Materiales necesarios</Label>
        <Textarea rows={2} value={form.materials_needed} onChange={e => set("materials_needed", e.target.value)} placeholder="Ej: aguja curva, hilo encerado, punzón, cartón..." />
      </div>

      {/* Steps */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Pasos del proceso</Label>
          <Button type="button" variant="outline" size="sm" onClick={addStep} className="gap-1.5">
            <Plus className="h-3.5 w-3.5" /> Añadir paso
          </Button>
        </div>
        {(form.steps || []).length === 0 && (
          <p className="text-sm text-muted-foreground italic">No hay pasos definidos aún.</p>
        )}
        <div className="space-y-2">
          {(form.steps || []).map((step, i) => (
            <div key={i} className="flex gap-2 items-start bg-muted/40 rounded-lg p-3">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/15 text-primary text-xs font-bold shrink-0 mt-0.5">
                {i + 1}
              </div>
              <div className="flex-1 space-y-2">
                <Input
                  placeholder="Título del paso"
                  value={step.title}
                  onChange={e => updateStep(i, "title", e.target.value)}
                  className="bg-background"
                />
                <Textarea
                  placeholder="Descripción detallada..."
                  rows={2}
                  value={step.description}
                  onChange={e => updateStep(i, "description", e.target.value)}
                  className="bg-background"
                />
              </div>
              <Button type="button" variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive shrink-0" onClick={() => removeStep(i)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>Consejos y trucos</Label>
        <Textarea rows={2} value={form.tips} onChange={e => set("tips", e.target.value)} placeholder="Lo que aprendí con la práctica..." />
      </div>

      <div className="space-y-1.5">
        <Label>Referencias y recursos</Label>
        <Textarea rows={2} value={form.references} onChange={e => set("references", e.target.value)} placeholder="Libros, videos de YouTube, blogs..." />
      </div>

      <div className="flex gap-3 justify-end pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>Cancelar</Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Guardando..." : technique ? "Guardar cambios" : "Crear técnica"}
        </Button>
      </div>
    </form>
  );
}