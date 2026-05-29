import { useState } from "react";
import { jsPDF } from "jspdf";
import { Button } from "@/components/ui/button";
import { FileDown, Loader2 } from "lucide-react";

export default function PortfolioPDFGenerator({ books }) {
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async () => {
    setGenerating(true);

    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const W = 210, H = 297;
    const green = [42, 127, 94];
    const gray = [100, 100, 100];
    const lightGray = [240, 240, 240];

    // ── COVER PAGE ──────────────────────────────────────────────────────────
    pdf.setFillColor(245, 240, 232);
    pdf.rect(0, 0, W, H, "F");
    pdf.setFillColor(...green);
    pdf.rect(0, 0, W, 8, "F");
    pdf.rect(0, H - 8, W, 8, "F");

    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(...green);
    pdf.setFontSize(28);
    pdf.text("Portafolio de encuadernación", W / 2, 90, { align: "center" });

    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(...gray);
    pdf.setFontSize(13);
    pdf.text(`${books.length} proyecto${books.length !== 1 ? "s" : ""}`, W / 2, 105, { align: "center" });

    pdf.setFontSize(10);
    pdf.text(new Date().toLocaleDateString("es-ES", { year: "numeric", month: "long", day: "numeric" }), W / 2, 118, { align: "center" });

    // ── ONE PAGE PER BOOK ────────────────────────────────────────────────────
    for (let i = 0; i < books.length; i++) {
      const book = books[i];
      pdf.addPage();

      // Header bar
      pdf.setFillColor(...green);
      pdf.rect(0, 0, W, 14, "F");

      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(11);
      pdf.text(`${i + 1} / ${books.length}  ·  ${book.title}`, 10, 9);

      let y = 24;

      // Title
      pdf.setTextColor(20, 20, 20);
      pdf.setFontSize(20);
      pdf.setFont("helvetica", "bold");
      const titleLines = pdf.splitTextToSize(book.title, W - 20);
      pdf.text(titleLines, 10, y);
      y += titleLines.length * 8 + 2;

      if (book.author) {
        pdf.setFontSize(12);
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(...gray);
        pdf.text(book.author, 10, y);
        y += 7;
      }

      if (book.date_completed) {
        pdf.setFontSize(9);
        pdf.text(
          `Finalizado: ${new Date(book.date_completed).toLocaleDateString("es-ES", { year: "numeric", month: "long", day: "numeric" })}`,
          10, y
        );
        y += 6;
      }

      y += 4;

      // Cover image (small, right side)
      if (book.cover_image) {
        try {
          const imgX = W - 65;
          const imgY = 20;
          pdf.addImage(book.cover_image, "JPEG", imgX, imgY, 55, 37, undefined, "FAST");
        } catch (_) { /* skip if image fails */ }
      }

      // Divider
      pdf.setDrawColor(...green);
      pdf.setLineWidth(0.5);
      pdf.line(10, y, W - 10, y);
      y += 6;

      // Quick info chips
      const chips = [];
      if (book.binding_type) chips.push(`📎 ${book.binding_type}`);
      if (book.status) chips.push(`● ${book.status}`);
      if (book.page_count) chips.push(`📄 ${book.page_count} págs`);
      if (book.book_width_cm && book.book_height_cm) chips.push(`📐 ${book.book_width_cm}×${book.book_height_cm} cm`);

      if (chips.length > 0) {
        pdf.setFontSize(9);
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(...gray);
        let cx = 10;
        chips.forEach(chip => {
          const w = pdf.getTextWidth(chip) + 6;
          pdf.setFillColor(...lightGray);
          pdf.roundedRect(cx, y - 3.5, w, 6, 1, 1, "F");
          pdf.setTextColor(50, 50, 50);
          pdf.text(chip, cx + 3, y);
          cx += w + 3;
          if (cx > W - 30) { cx = 10; y += 9; }
        });
        y += 9;
      }

      // Specs
      const specRows = [];
      if (book.paper_type) specRows.push(["Papel", book.paper_type]);
      if (book.cover_material) specRows.push(["Cubierta", book.cover_material]);
      if (book.thread_type) specRows.push(["Hilo", `${book.thread_type}${book.thread_color ? " · " + book.thread_color : ""}`]);
      if (book.adhesive_type) specRows.push(["Adhesivo", book.adhesive_type]);
      if (book.printing_method) specRows.push(["Impresión", book.printing_method]);

      if (specRows.length > 0) {
        pdf.setFontSize(9);
        specRows.forEach(([label, val]) => {
          pdf.setFont("helvetica", "bold");
          pdf.setTextColor(...gray);
          pdf.text(label, 10, y);
          pdf.setFont("helvetica", "normal");
          pdf.setTextColor(30, 30, 30);
          pdf.text(val, 52, y);
          y += 6;
        });
        y += 2;
      }

      // Reflections (brief)
      if (book.reflection_learned) {
        pdf.setDrawColor(...lightGray);
        pdf.setLineWidth(0.3);
        pdf.line(10, y, W - 10, y);
        y += 5;
        pdf.setFontSize(9);
        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(...green);
        pdf.text("💡 Lo que aprendí", 10, y);
        y += 5;
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(60, 60, 60);
        const lines = pdf.splitTextToSize(book.reflection_learned, W - 20);
        pdf.text(lines.slice(0, 3), 10, y);
        y += lines.slice(0, 3).length * 5;
      }

      // Notes
      if (book.notes) {
        y += 2;
        pdf.setFontSize(9);
        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(...gray);
        pdf.text("Notas:", 10, y);
        y += 5;
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(60, 60, 60);
        const noteLines = pdf.splitTextToSize(book.notes, W - 20);
        pdf.text(noteLines.slice(0, 4), 10, y);
      }

      // Cost footer
      if (book.total_material_cost > 0) {
        pdf.setFillColor(...lightGray);
        pdf.rect(0, H - 18, W, 18, "F");
        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(...green);
        pdf.setFontSize(10);
        pdf.text(`Costo total de materiales: $${Number(book.total_material_cost).toFixed(2)}`, W - 10, H - 8, { align: "right" });
      }
    }

    // ── INDEX PAGE ───────────────────────────────────────────────────────────
    pdf.addPage();
    pdf.setFillColor(245, 240, 232);
    pdf.rect(0, 0, W, H, "F");

    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(...green);
    pdf.setFontSize(16);
    pdf.text("Índice de proyectos", 10, 20);
    pdf.setDrawColor(...green);
    pdf.setLineWidth(0.5);
    pdf.line(10, 23, W - 10, 23);

    let iy = 34;
    books.forEach((book, i) => {
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(10);
      pdf.setTextColor(30, 30, 30);
      pdf.text(`${i + 1}. ${book.title}`, 10, iy);
      if (book.binding_type) {
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(...gray);
        pdf.setFontSize(8.5);
        pdf.text(book.binding_type, 14, iy + 4.5);
      }
      const totalCost = book.total_material_cost > 0 ? `$${Number(book.total_material_cost).toFixed(2)}` : "";
      if (totalCost) {
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(...green);
        pdf.setFontSize(9);
        pdf.text(totalCost, W - 10, iy, { align: "right" });
      }
      iy += 12;
      if (iy > H - 20) iy = H - 20;
    });

    pdf.save("portafolio_encuadernacion.pdf");
    setGenerating(false);
  };

  return (
    <Button onClick={handleGenerate} disabled={generating || books.length === 0} variant="outline" size="sm" className="gap-1.5">
      {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileDown className="h-4 w-4" />}
      {generating ? "Generando..." : "Exportar portafolio PDF"}
    </Button>
  );
}