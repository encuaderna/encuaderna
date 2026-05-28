import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, BookOpen, DollarSign } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

const COLORS = ["#2a7f5e", "#d4a574", "#a8c5c0", "#d4af37", "#b8860b", "#8b7355", "#a9927d"];

const bindingTypeLabels = {
  "cosido japonés": "Cosido japonés",
  "cosido copto": "Cosido copto",
  "cosido francés": "Cosido francés",
  "cosido belga": "Cosido belga",
  "cosido largo": "Cosido largo",
  "encuadernación de tapa dura": "Tapa dura",
  "encuadernación de tapa blanda": "Tapa blanda",
  "acordeón": "Acordeón",
  "canutillo": "Canutillo",
  "grapa": "Grapa",
  "otro": "Otro",
};

export default function Statistics() {
  const { data: books = [], isLoading } = useQuery({
    queryKey: ["books"],
    queryFn: async () => {
      const user = await base44.auth.me();
      return base44.entities.Book.filter({ created_by: user.email }, "-created_date");
    },
  });

  const finishedBooks = books.filter((b) => b.status === "terminado" || b.status === "entregado");

  // Calculate total material cost
  const totalMaterialCost = books.reduce((sum, book) => sum + (book.total_material_cost || 0), 0);

  // Books per month
  const booksByMonth = {};
  finishedBooks.forEach((book) => {
    if (book.date_completed) {
      const monthKey = format(new Date(book.date_completed), "MMM yyyy", { locale: es });
      booksByMonth[monthKey] = (booksByMonth[monthKey] || 0) + 1;
    }
  });

  const monthlyData = Object.entries(booksByMonth)
    .sort((a, b) => new Date(a[0]) - new Date(b[0]))
    .map(([month, count]) => ({
      month: month.charAt(0).toUpperCase() + month.slice(1),
      libros: count,
    }));

  // Binding types distribution
  const bindingDistribution = {};
  finishedBooks.forEach((book) => {
    if (book.binding_type) {
      const key = bindingTypeLabels[book.binding_type] || book.binding_type;
      bindingDistribution[key] = (bindingDistribution[key] || 0) + 1;
    }
  });

  const bindingData = Object.entries(bindingDistribution)
    .map(([type, count]) => ({
      name: type,
      value: count,
    }))
    .sort((a, b) => b.value - a.value);

  if (isLoading) {
    return (
      <div className="space-y-8 pb-12">
        <Skeleton className="h-10 w-48" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Array(3).fill(0).map((_, i) => (
            <Skeleton key={i} className="h-40 rounded-lg" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {Array(2).fill(0).map((_, i) => (
            <Skeleton key={i} className="h-80 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <div className="space-y-1">
        <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
          Resumen de productividad
        </h1>
        <p className="text-muted-foreground text-sm">
          Visualiza tu actividad, costos y patrones de producción
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Costo total de materiales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-mono">${totalMaterialCost.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-2">
              {books.length} {books.length === 1 ? "proyecto" : "proyectos"} registrados
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Libros terminados
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{finishedBooks.length}</div>
            <p className="text-xs text-muted-foreground mt-2">
              {books.length > 0 ? Math.round((finishedBooks.length / books.length) * 100) : 0}% de tus proyectos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Costo promedio por libro
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-mono">
              ${finishedBooks.length > 0 ? (totalMaterialCost / finishedBooks.length).toFixed(2) : "0.00"}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              en materiales
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Books per month */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Libros terminados por mes</CardTitle>
            <CardDescription>Distribución de proyectos completados</CardDescription>
          </CardHeader>
          <CardContent>
            {monthlyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.5rem",
                    }}
                    formatter={(value) => [value, "Libros"]}
                  />
                  <Bar dataKey="libros" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-80 flex items-center justify-center text-muted-foreground text-sm">
                No hay libros terminados aún
              </div>
            )}
          </CardContent>
        </Card>

        {/* Binding types distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Tipos de encuadernación más utilizados</CardTitle>
            <CardDescription>Distribución de técnicas aplicadas</CardDescription>
          </CardHeader>
          <CardContent>
            {bindingData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={bindingData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} (${value})`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {bindingData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.5rem",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-80 flex items-center justify-center text-muted-foreground text-sm">
                No hay encuadernaciones registradas aún
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Detailed binding breakdown */}
      {bindingData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Desglose por tipo de encuadernación</CardTitle>
            <CardDescription>Total de libros por técnica</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {bindingData.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                    />
                    <span className="font-medium text-sm">{item.name}</span>
                  </div>
                  <span className="font-bold text-primary">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}