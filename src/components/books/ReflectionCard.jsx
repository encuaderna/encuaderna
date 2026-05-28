export default function ReflectionCard({ emoji, title, text }) {
  if (!text) return null;
  return (
    <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-1.5">
      <h4 className="text-sm font-medium flex items-center gap-1.5">
        <span>{emoji}</span> {title}
      </h4>
      <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{text}</p>
    </div>
  );
}