import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Camera, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CoverUploader({ value, onChange }) {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    onChange("cover_image", file_url);
    setUploading(false);
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Imagen de portada</label>
      {value ? (
        <div className="relative rounded-lg overflow-hidden border border-border aspect-[3/2] bg-muted">
          <img src={value} alt="Portada del libro" className="w-full h-full object-cover" />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 h-7 w-7 rounded-full"
            onClick={() => onChange("cover_image", "")}
            aria-label="Eliminar imagen"
          >
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
      ) : (
        <label
          className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border hover:border-primary/40 bg-muted/30 cursor-pointer transition-colors aspect-[3/2]"
          role="button"
          tabIndex={0}
          aria-label="Subir imagen de portada"
        >
          {uploading ? (
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          ) : (
            <>
              <Camera className="h-6 w-6 text-muted-foreground/60" />
              <span className="text-xs text-muted-foreground">Subir foto</span>
            </>
          )}
          <input type="file" accept="image/*" className="sr-only" onChange={handleUpload} disabled={uploading} />
        </label>
      )}
    </div>
  );
}