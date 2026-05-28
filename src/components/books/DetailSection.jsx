export default function DetailSection({ label, value }) {
  if (!value && value !== 0) return null;
  return (
    <div className="space-y-0.5">
      <dt className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{label}</dt>
      <dd className="text-sm">{value}</dd>
    </div>
  );
}