import { Lightbulb } from "lucide-react";
import SectionHeading from "./SectionHeading";
import FormField from "./FormField";

export default function ReflectionForm({ data, onChange }) {
  return (
    <section aria-labelledby="reflection-heading">
      <SectionHeading
        icon={Lightbulb}
        title="Metacognición"
        description="Reflexiona sobre tu proceso creativo y técnico"
      />
      <div className="space-y-4">
        <FormField
          label="💡 ¿Qué aprendí en este proyecto?"
          name="reflection_learned"
          value={data.reflection_learned}
          onChange={onChange}
          type="textarea"
          placeholder="Nuevas técnicas, descubrimientos sobre materiales, soluciones a problemas..."
          rows={3}
        />
        <FormField
          label="✨ ¿Qué me quedó bien?"
          name="reflection_well_done"
          value={data.reflection_well_done}
          onChange={onChange}
          type="textarea"
          placeholder="Aspectos del resultado final que me satisfacen..."
          rows={3}
        />
        <FormField
          label="🔧 ¿Qué podría mejorar?"
          name="reflection_improve"
          value={data.reflection_improve}
          onChange={onChange}
          type="textarea"
          placeholder="Áreas donde veo oportunidad de crecimiento..."
          rows={3}
        />
        <FormField
          label="🔄 ¿Qué haría diferente la próxima vez?"
          name="reflection_next_time"
          value={data.reflection_next_time}
          onChange={onChange}
          type="textarea"
          placeholder="Cambios concretos que aplicaría en futuros proyectos..."
          rows={3}
        />
      </div>
    </section>
  );
}