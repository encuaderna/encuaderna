import { Palette } from "lucide-react";
import SectionHeading from "./SectionHeading";
import FormField from "./FormField";

const PRINTING_METHODS = [
  "impresión láser", "impresión inkjet", "letterpress",
  "serigrafía", "estampado en caliente", "manuscrito", "otro"
];

export default function DesignSpecsForm({ data, onChange }) {
  return (
    <section aria-labelledby="design-specs-heading">
      <SectionHeading
        icon={Palette}
        title="Diseño y maquetación"
        description="Tipografía, márgenes y elementos decorativos"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Fuente de títulos" name="heading_font" value={data.heading_font} onChange={onChange} placeholder="Ej: Garamond, Bodoni" />
        <FormField label="Fuente del cuerpo" name="body_font" value={data.body_font} onChange={onChange} placeholder="Ej: Caslon, Baskerville" />
        <FormField label="Tamaño de fuente" name="font_size_body" value={data.font_size_body} onChange={onChange} placeholder="Ej: 11pt" />
        <FormField label="Interlineado" name="line_spacing" value={data.line_spacing} onChange={onChange} placeholder="Ej: 1.5, doble" />
        <div className="sm:col-span-2">
          <FormField label="Márgenes" name="margins" value={data.margins} onChange={onChange} placeholder="Ej: Sup 2cm, Inf 2.5cm, Int 3cm, Ext 2cm" />
        </div>
        <FormField label="Paleta de colores" name="color_palette" value={data.color_palette} onChange={onChange} placeholder="Ej: Azul marino y dorado" />
        <FormField label="Método de impresión" name="printing_method" value={data.printing_method} onChange={onChange} type="select" options={PRINTING_METHODS} />
        <div className="sm:col-span-2">
          <FormField label="Elementos decorativos" name="decorative_elements" value={data.decorative_elements} onChange={onChange} type="textarea" placeholder="Capitulares, viñetas, guardas decorativas, etc." rows={2} />
        </div>
      </div>
    </section>
  );
}