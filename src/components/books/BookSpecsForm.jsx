import { BookOpen } from "lucide-react";
import SectionHeading from "./SectionHeading";
import FormField from "./FormField";

const BINDING_TYPES = [
  "cosido japonés", "cosido copto", "cosido francés", "cosido belga",
  "cosido largo", "encuadernación de tapa dura", "encuadernación de tapa blanda",
  "acordeón", "canutillo", "grapa", "otro"
];

const PAPER_GRAINS = ["fibra larga", "fibra corta", "sin definir"];

export default function BookSpecsForm({ data, onChange }) {
  return (
    <section aria-labelledby="book-specs-heading">
      <SectionHeading
        icon={BookOpen}
        title="Especificaciones del libro"
        description="Dimensiones, materiales y técnica de encuadernación"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Tipo de encuadernación" name="binding_type" value={data.binding_type} onChange={onChange} type="select" options={BINDING_TYPES} />
        <FormField label="Nº de páginas" name="page_count" value={data.page_count} onChange={onChange} type="number" placeholder="Ej: 120" />
        <FormField label="Ancho (cm)" name="book_width_cm" value={data.book_width_cm} onChange={onChange} type="number" placeholder="Ej: 15" />
        <FormField label="Alto (cm)" name="book_height_cm" value={data.book_height_cm} onChange={onChange} type="number" placeholder="Ej: 21" />
        <FormField label="Ancho del lomo (cm)" name="spine_width_cm" value={data.spine_width_cm} onChange={onChange} type="number" placeholder="Ej: 1.5" />
        <FormField label="Tipo de papel" name="paper_type" value={data.paper_type} onChange={onChange} placeholder="Ej: Bond 90g, Couché 150g" />
        <FormField label="Dirección de fibra" name="paper_grain" value={data.paper_grain} onChange={onChange} type="select" options={PAPER_GRAINS} />
        <FormField label="Material de cubierta" name="cover_material" value={data.cover_material} onChange={onChange} placeholder="Ej: Tela de lino, Cuero" />
        <FormField label="Tipo de hilo" name="thread_type" value={data.thread_type} onChange={onChange} placeholder="Ej: Hilo encerado, lino" />
        <FormField label="Color del hilo" name="thread_color" value={data.thread_color} onChange={onChange} placeholder="Ej: Crudo, rojo" />
        <div className="sm:col-span-2">
          <FormField label="Tipo de adhesivo" name="adhesive_type" value={data.adhesive_type} onChange={onChange} placeholder="Ej: PVA, cola de contacto" />
        </div>
      </div>
    </section>
  );
}