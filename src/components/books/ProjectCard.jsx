import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Download, Loader2, ImageIcon } from "lucide-react";
import html2canvas from "html2canvas";

function CardPreview({ book }) {
  return (
    <div
      id="project-card-render"
      style={{
        width: "600px",
        height: "340px",
        background: "linear-gradient(135deg, #f5f0e8 0%, #e8f0eb 100%)",
        display: "flex",
        overflow: "hidden",
        fontFamily: "'Inter', sans-serif",
        position: "relative",
      }}
    >
      {/* Left: image */}
      <div style={{ width: "240px", flexShrink: 0, overflow: "hidden" }}>
        {book.cover_image ? (
          <img src={book.cover_image} alt={book.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <div style={{ width: "100%", height: "100%", background: "#d4e8d8", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: "4rem" }}>📚</span>
          </div>
        )}
      </div>

      {/* Right: info */}
      <div style={{ flex: 1, padding: "32px 28px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <p style={{ fontSize: "10px", color: "#5a8a6a", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px", margin: "0 0 8px 0" }}>
            Proyecto de encuadernación
          </p>
          <h2 style={{ fontSize: "22px", fontWeight: "700", color: "#1a2e1a", margin: "0 0 6px 0", lineHeight: "1.2", fontFamily: "'Lora', Georgia, serif" }}>
            {book.title}
          </h2>
          {book.author && (
            <p style={{ fontSize: "13px", color: "#5a6a5a", margin: "0 0 16px 0" }}>{book.author}</p>
          )}
          {book.binding_type && (
            <div style={{ display: "inline-block", background: "#2a7f5e22", color: "#2a7f5e", fontSize: "11px", fontWeight: "600", padding: "4px 10px", borderRadius: "20px", marginBottom: "8px" }}>
              {book.binding_type}
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {book.page_count && (
            <p style={{ fontSize: "12px", color: "#7a8a7a", margin: "0" }}>📄 {book.page_count} páginas</p>
          )}
          {book.book_width_cm && book.book_height_cm && (
            <p style={{ fontSize: "12px", color: "#7a8a7a", margin: "0" }}>📐 {book.book_width_cm} × {book.book_height_cm} cm</p>
          )}
          {book.date_completed && (
            <p style={{ fontSize: "12px", color: "#7a8a7a", margin: "0" }}>
              📅 {new Date(book.date_completed).toLocaleDateString("es-ES", { year: "numeric", month: "long" })}
            </p>
          )}
        </div>

        <p style={{ fontSize: "10px", color: "#aaa", margin: "0", textAlign: "right" }}>
          Bitácora de encuadernación
        </p>
      </div>
    </div>
  );
}

export default function ProjectCard({ book }) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    const el = document.getElementById("project-card-render");
    const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: null });
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `${book.title.replace(/[^a-z0-9]/gi, "_").toLowerCase()}_tarjeta.png`;
    a.click();
    setDownloading(false);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-1.5">
          <ImageIcon className="h-3.5 w-3.5" />
          Tarjeta
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-heading">Tarjeta del proyecto</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="rounded-xl overflow-hidden border border-border">
            <CardPreview book={book} />
          </div>
          <div className="flex justify-end">
            <Button onClick={handleDownload} disabled={downloading} className="gap-1.5">
              {downloading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
              {downloading ? "Descargando..." : "Descargar imagen"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}