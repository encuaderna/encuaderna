import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, BookOpen } from "lucide-react";

export default function Dashboard() {
  const { data: books = [], isLoading } = useQuery({
    queryKey: ["books"],
    queryFn: async () => {
      const user = await base44.auth.me();
      return base44.entities.Book.filter({ created_by: user.email }, "-created_date");
    },
  });

  // Procesar datos para gráfico de costos mensuales
  const monthlyCosts = (() => {
    const costs = {};
    books.forEach((book) => {
      if (book.date_completed && book.total_material_cost > 0) {
        const date = new Date(book.date_completed);
        const month = date.toLocaleString("es-ES", { year: "numeric", month: "short" });
        costs[month] = (costs[month] || 0) + book.total_material_cost;
      }
    });
    return Object.entries(costs)
      .map(([month, cost]) => ({ month, cost: Number(cost.toFixed(2)) }))
      .sort((a, b) => {
        const monthOrder = { ene: 0, feb: 1, mar: 2, abr: 3, may: 4, jun: 5, jul: 6, ago: 7, sep: 8, oct: 9, nov: 10, dic: 11 };
        const aMonth = parseInt(a.month.split(" ")[0].slice(0, 3).toLowerCase());
        const bMonth = parseInt(b.month.split(" ")[0].slice(0, 3).toLowerCase());
        return (monthOrder[a.month.split(" ")[0].toLowerCase().slice(0, 3)] ?? 0) - (monthOrder[b.month.split(" ")[0].toLowerCase().slice(0, 3)] ?? 0);
      });
  })();

  // Procesar datos para gráfico de distribución de estados
  const statusDistribution = (() => {
    const dist = {
      "en proceso": 0,
      "terminado": 0,
      "entregado": 0,
    };
    books.forEach((book) => {
      if (book.status) dist[book.status]++;
    });
    return Object.entries(dist)
      .filter(([_, count]) => count > 0)
      .map(([status, count]) => ({
        name: status.charAt(0).toUpperCase() + status.slice(1),
        value: count,
        originalStatus: status,
      }));
  })();

  const statusColors = {
    "en proceso": "hsl(var(--accent))",
    "terminado": "hsl(var(--primary))",
    "entregado": "hsl(var(--secondary))",
  };

  const totalCost = books.reduce((sum, b) => sum + (b.total_material_cost || 0), 0);
  const totalBooks = books.length;

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Skeleton className="h-24 rounded-xl" />
          <Skeleton className="h-24 rounded-xl" />
        </div>
        <Skeleton className="h-80 rounded-xl" />
        <Skeleton className="h-80 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="p-6 space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Costo total de materiales</p>
            <TrendingUp className="h-4 w-4 text-primary" />
          </div>
          <p className="font-heading text-2xl font-bold text-primary">${totalCost.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground">{books.filter(b => b.total_material_cost > 0).length} proyectos con costos</p>
        </Card>

        <Card className="p-6 space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Total de proyectos</p>
            <BookOpen className="h-4 w-4 text-primary" />
          </div>
          <p className="font-heading text-2xl font-bold text-primary">{totalBooks}</p>
          <p className="text-xs text-muted-foreground">{books.filter(b => b.status === "terminado").length} terminados</p>
        </Card>
      </div>

      {/* Gráfico de costos mensuales */}
      {monthlyCosts.length > 0 && (
        <Card className="p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="font-heading font-semibold text-lg">Evolución mensual de costos</h2>
            <p className="text-sm text-muted-foreground">Costo total de materiales por mes</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyCosts}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip 
                formatter={(value) => `$${value.toFixed(2)}`}
                contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px" }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="cost" 
                stroke="hsl(var(--primary))" 
                strokeWidth={2}
                dot={{ fill: "hsl(var(--primary))" }}
                name="Costo ($)"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      )}

      {/* Gráfico de distribución de estados */}
      {statusDistribution.length > 0 && (
        <Card className="p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="font-heading font-semibold text-lg">Distribución de estados</h2>
            <p className="text-sm text-muted-foreground">Proyectos por estado de avance</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value, percent }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusDistribution.map((entry) => (
                  <Cell key={`cell-${entry.originalStatus}`} fill={statusColors[entry.originalStatus]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value} proyecto${value > 1 ? "s" : ""}`} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      )}

      {books.length === 0 && (
        <div className="text-center py-12 space-y-3">
          <p className="text-muted-foreground">Sin datos para mostrar</p>
          <p className="text-sm text-muted-foreground">Crea tu primer proyecto para ver análisis</p>
        </div>
      )}
    </div>
  );
}