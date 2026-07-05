import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, ArrowLeft, BookMarked, Palette, Package, UserPlus } from "lucide-react";

const DEMO_BOOKS = [
  {
    id: "demo-1",
    title: "Diario de viaje — Patagonia",
    author: "Regalo para Sofía",
    binding_type: "cosido copto",
    status: "terminado",
    date_completed: "2024-11-15",
    cover_material: "Cuero café envejecido",
    page_count: 120,
    paper_type: "Bond 90g, fibra larga",
    total_material_cost: 18500,
    reflection_learned: "Aprendí a tensar el hilo correctamente para evitar que las hojas se abran.",
    cover_image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80",
  },
  {
    id: "demo-2",
    title: "Recetario familiar",
    author: "Para mamá",
    binding_type: "encuadernación de tapa dura",
    status: "en proceso",
    cover_material: "Tela de lino natural",
    page_count: 80,
    paper_type: "Couché 120g",
    total_material_cost: 12300,
    reflection_learned: "La tela de lino es más difícil de pegar que el papel decorativo.",
    cover_image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80",
  },
  {
    id: "demo-3",
    title: "Álbum fotográfico — 2024",
    author: "Uso personal",
    binding_type: "acordeón",
    status: "terminado",
    date_completed: "2024-12-30",
    cover_material: "Papel Lokta con flores prensadas",
    page_count: 32,
    paper_type: "Papel fotográfico 200g",
    total_material_cost: 8900,
    reflection_learned: "El acordeón es ideal para álbumes panorámicos. Necesito más práctica con el plegado.",
    cover_image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80",
  },
];

const DEMO_MATERIALS = [
  { name: "Hilo encerado n°18", type: "hilo", stock_quantity: 2, unit: "bobina", cost_per_unit: 3500 },
  { name: "PVA flexible", type: "adhesivo", stock_quantity: 1, unit: "kg", cost_per_unit: 8900 },
  { name: "Cuero café envejecido", type: "cuero", stock_quantity: 0.3, unit: "metro", cost_per_unit: 42000 },
  { name: "Tela de lino natural", type: "tela", stock_quantity: 1.2, unit: "metro", cost_per_unit: 15000 },
];

const statusColors = {
  "terminado": "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  "en proceso": "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  "entregado": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
};

export default function DemoView() {
  return (
    <div className="min-h-screen bg-background">
      {/* Demo Banner */}
      <div className="sticky top-0 z-50 bg-primary text-primary-foreground px-4 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <BookOpen className="h-4 w-4 shrink-0" />
          <span>Vista de demostración — datos ficticios para explorar la app</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Link to="/register">
            <Button size="sm" variant="secondary" className="gap-1.5 text-xs h-7">
              <UserPlus className="h-3.5 w-3.5" />
              Crear cuenta gratis
            </Button>
          </Link>
          <Link to="/">
            <Button size="sm" variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/20 h-7 text-xs gap-1.5">
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver
            </Button>
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* Header */}
        <div className="space-y-1">
          <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
            Mis libros encuadernados
          </h1>
          <p className="text-muted-foreground text-sm">Ejemplo de cómo se verá tu bitácora personal</p>
        </div>

        {/* Books Grid */}
        <section>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DEMO_BOOKS.map((book) => (
              <div key={book.id} className="rounded-xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="aspect-[3/2] overflow-hidden bg-muted">
                  <img src={book.cover_image} alt={book.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-heading font-semibold text-sm leading-tight">{book.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${statusColors[book.status]}`}>
                      {book.status}
                    </span>
                  </div>
                  {book.author && <p className="text-xs text-muted-foreground">{book.author}</p>}
                  <div className="flex flex-wrap gap-1 pt-1">
                    <Badge variant="outline" className="text-xs capitalize">{book.binding_type}</Badge>
                    {book.page_count && <Badge variant="outline" className="text-xs">{book.page_count} págs.</Badge>}
                  </div>
                  {book.total_material_cost > 0 && (
                    <p className="text-xs text-muted-foreground pt-1">
                      Costo materiales: <span className="font-medium text-foreground">${book.total_material_cost.toLocaleString("es-CL")}</span>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Materials preview */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-primary" />
            <h2 className="font-heading text-xl font-bold">Inventario de materiales</h2>
          </div>
          <div className="rounded-xl border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-4 py-3 font-medium">Material</th>
                  <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">Tipo</th>
                  <th className="text-right px-4 py-3 font-medium">Stock</th>
                  <th className="text-right px-4 py-3 font-medium">Precio/u</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {DEMO_MATERIALS.map((mat, i) => (
                  <tr key={i} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-medium">{mat.name}</td>
                    <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell capitalize">{mat.type}</td>
                    <td className="px-4 py-3 text-right">{mat.stock_quantity} {mat.unit}</td>
                    <td className="px-4 py-3 text-right">${mat.cost_per_unit.toLocaleString("es-CL")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* CTA bottom */}
        <section className="rounded-xl bg-primary/5 border border-primary/20 p-6 sm:p-8 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-primary">
            <BookMarked className="h-6 w-6" />
          </div>
          <h2 className="font-heading text-xl font-bold">¿Listo para tu propia bitácora?</h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            Crea tu cuenta gratis y empieza a registrar tus proyectos de encuadernación. Tus datos son completamente privados.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/register">
              <Button size="lg" className="gap-2">
                <UserPlus className="h-4 w-4" />
                Crear cuenta gratis
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline">
                Ya tengo cuenta
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}