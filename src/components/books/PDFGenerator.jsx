import { useState } from "react";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";

const typeIcons = {
  papel: "📄",
  hilo: "🧵",
  adhesivo: "💧",
  cuero: "🎒",
  tela: "🧵",
  decorativo: "✨",
  otro: "📦",
};

function PDFContent({ book }) {
  return (
    <div
      id="pdf-content"
      className="w-full max-w-4xl mx-auto p-12 bg-white"
      style={{
        fontFamily: "'Inter', sans-serif",
        color: "#1a1a1a",
        lineHeight: "1.6",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "2rem", borderBottom: "2px solid #2a7f5e", paddingBottom: "1rem" }}>
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "bold",
            fontFamily: "'Lora', serif",
            color: "#2a7f5e",
            margin: "0 0 0.5rem 0",
          }}
        >
          {book.title}
        </h1>
        {book.author && (
          <p style={{ fontSize: "1.1rem", color: "#666", margin: "0 0 0.25rem 0" }}>
            {book.author}
          </p>
        )}
        {book.date_completed && (
          <p style={{ fontSize: "0.9rem", color: "#999", margin: "0" }}>
            Finalizado: {new Date(book.date_completed).toLocaleDateString("es-ES", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        )}
      </div>

      {/* Cover Image */}
      {book.cover_image && (
        <div style={{ marginBottom: "2rem", textAlign: "center" }}>
          <img
            src={book.cover_image}
            alt={`Portada de ${book.title}`}
            style={{
              maxWidth: "300px",
              maxHeight: "300px",
              border: "1px solid #ddd",
              borderRadius: "8px",
            }}
          />
        </div>
      )}

      {/* Quick Info */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1rem",
          marginBottom: "2rem",
          padding: "1rem",
          backgroundColor: "#f5f5f5",
          borderRadius: "8px",
        }}
      >
        {book.binding_type && (
          <div>
            <p style={{ fontSize: "0.85rem", color: "#666", margin: "0 0 0.25rem 0" }}>
              ENCUADERNACIÓN
            </p>
            <p style={{ fontWeight: "600", margin: "0" }}>{book.binding_type}</p>
          </div>
        )}
        {book.status && (
          <div>
            <p style={{ fontSize: "0.85rem", color: "#666", margin: "0 0 0.25rem 0" }}>
              ESTADO
            </p>
            <p style={{ fontWeight: "600", margin: "0" }}>{book.status}</p>
          </div>
        )}
        {book.page_count && (
          <div>
            <p style={{ fontSize: "0.85rem", color: "#666", margin: "0 0 0.25rem 0" }}>
              PÁGINAS
            </p>
            <p style={{ fontWeight: "600", margin: "0" }}>{book.page_count}</p>
          </div>
        )}
        {book.book_width_cm && book.book_height_cm && (
          <div>
            <p style={{ fontSize: "0.85rem", color: "#666", margin: "0 0 0.25rem 0" }}>
              TAMAÑO
            </p>
            <p style={{ fontWeight: "600", margin: "0" }}>
              {book.book_width_cm} × {book.book_height_cm} cm
            </p>
          </div>
        )}
      </div>

      {/* Book Specs */}
      <div style={{ marginBottom: "2rem" }}>
        <h2
          style={{
            fontSize: "1.5rem",
            fontWeight: "bold",
            fontFamily: "'Lora', serif",
            color: "#2a7f5e",
            marginBottom: "1rem",
            borderBottom: "2px solid #e0e0e0",
            paddingBottom: "0.5rem",
          }}
        >
          Especificaciones del libro
        </h2>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "0.95rem",
          }}
        >
          <tbody>
            {book.paper_type && (
              <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                <td style={{ padding: "0.75rem 0", fontWeight: "600", width: "30%", color: "#666" }}>
                  Tipo de papel
                </td>
                <td style={{ padding: "0.75rem 0" }}>{book.paper_type}</td>
              </tr>
            )}
            {book.paper_grain && (
              <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                <td style={{ padding: "0.75rem 0", fontWeight: "600", color: "#666" }}>
                  Dirección de fibra
                </td>
                <td style={{ padding: "0.75rem 0" }}>{book.paper_grain}</td>
              </tr>
            )}
            {book.cover_material && (
              <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                <td style={{ padding: "0.75rem 0", fontWeight: "600", color: "#666" }}>
                  Cubierta
                </td>
                <td style={{ padding: "0.75rem 0" }}>{book.cover_material}</td>
              </tr>
            )}
            {book.thread_type && (
              <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                <td style={{ padding: "0.75rem 0", fontWeight: "600", color: "#666" }}>
                  Hilo
                </td>
                <td style={{ padding: "0.75rem 0" }}>
                  {book.thread_type}
                  {book.thread_color && ` — ${book.thread_color}`}
                </td>
              </tr>
            )}
            {book.adhesive_type && (
              <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                <td style={{ padding: "0.75rem 0", fontWeight: "600", color: "#666" }}>
                  Adhesivo
                </td>
                <td style={{ padding: "0.75rem 0" }}>{book.adhesive_type}</td>
              </tr>
            )}
            {book.spine_width_cm && (
              <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                <td style={{ padding: "0.75rem 0", fontWeight: "600", color: "#666" }}>
                  Ancho del lomo
                </td>
                <td style={{ padding: "0.75rem 0" }}>{book.spine_width_cm} cm</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Design Specs */}
      <div style={{ marginBottom: "2rem" }}>
        <h2
          style={{
            fontSize: "1.5rem",
            fontWeight: "bold",
            fontFamily: "'Lora', serif",
            color: "#2a7f5e",
            marginBottom: "1rem",
            borderBottom: "2px solid #e0e0e0",
            paddingBottom: "0.5rem",
          }}
        >
          Diseño y maquetación
        </h2>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "0.95rem",
          }}
        >
          <tbody>
            {book.heading_font && (
              <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                <td style={{ padding: "0.75rem 0", fontWeight: "600", width: "30%", color: "#666" }}>
                  Fuente de títulos
                </td>
                <td style={{ padding: "0.75rem 0" }}>{book.heading_font}</td>
              </tr>
            )}
            {book.body_font && (
              <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                <td style={{ padding: "0.75rem 0", fontWeight: "600", color: "#666" }}>
                  Fuente del cuerpo
                </td>
                <td style={{ padding: "0.75rem 0" }}>{book.body_font}</td>
              </tr>
            )}
            {book.font_size_body && (
              <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                <td style={{ padding: "0.75rem 0", fontWeight: "600", color: "#666" }}>
                  Tamaño de fuente
                </td>
                <td style={{ padding: "0.75rem 0" }}>{book.font_size_body}</td>
              </tr>
            )}
            {book.line_spacing && (
              <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                <td style={{ padding: "0.75rem 0", fontWeight: "600", color: "#666" }}>
                  Interlineado
                </td>
                <td style={{ padding: "0.75rem 0" }}>{book.line_spacing}</td>
              </tr>
            )}
            {book.margins && (
              <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                <td style={{ padding: "0.75rem 0", fontWeight: "600", color: "#666" }}>
                  Márgenes
                </td>
                <td style={{ padding: "0.75rem 0" }}>{book.margins}</td>
              </tr>
            )}
            {book.color_palette && (
              <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                <td style={{ padding: "0.75rem 0", fontWeight: "600", color: "#666" }}>
                  Paleta de colores
                </td>
                <td style={{ padding: "0.75rem 0" }}>{book.color_palette}</td>
              </tr>
            )}
            {book.printing_method && (
              <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                <td style={{ padding: "0.75rem 0", fontWeight: "600", color: "#666" }}>
                  Método de impresión
                </td>
                <td style={{ padding: "0.75rem 0" }}>{book.printing_method}</td>
              </tr>
            )}
            {book.decorative_elements && (
              <tr style={{ borderBottom: "1px solid #e0e0e0" }}>
                <td style={{ padding: "0.75rem 0", fontWeight: "600", color: "#666" }}>
                  Elementos decorativos
                </td>
                <td style={{ padding: "0.75rem 0" }}>{book.decorative_elements}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Materials */}
      {book.materials_used && book.materials_used.length > 0 && (
        <div style={{ marginBottom: "2rem" }}>
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: "bold",
              fontFamily: "'Lora', serif",
              color: "#2a7f5e",
              marginBottom: "1rem",
              borderBottom: "2px solid #e0e0e0",
              paddingBottom: "0.5rem",
            }}
          >
            Materiales utilizados
          </h2>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "0.9rem",
              marginBottom: "1rem",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#f5f5f5", borderBottom: "2px solid #ddd" }}>
                <th style={{ padding: "0.75rem", textAlign: "left", fontWeight: "600" }}>
                  Material
                </th>
                <th style={{ padding: "0.75rem", textAlign: "center", fontWeight: "600" }}>
                  Cantidad
                </th>
                <th style={{ padding: "0.75rem", textAlign: "right", fontWeight: "600" }}>
                  Costo unitario
                </th>
                <th style={{ padding: "0.75rem", textAlign: "right", fontWeight: "600" }}>
                  Total
                </th>
              </tr>
            </thead>
            <tbody>
              {book.materials_used.map((item, idx) => (
                <tr key={idx} style={{ borderBottom: "1px solid #e0e0e0" }}>
                  <td style={{ padding: "0.75rem" }}>
                    {typeIcons[item.material_type] || "📦"} {item.material_name}
                  </td>
                  <td style={{ padding: "0.75rem", textAlign: "center" }}>
                    {item.quantity_used} {item.unit}
                  </td>
                  <td style={{ padding: "0.75rem", textAlign: "right" }}>
                    ${item.unit_cost.toFixed(2)}
                  </td>
                  <td style={{ padding: "0.75rem", textAlign: "right", fontWeight: "600" }}>
                    ${item.total_cost.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              paddingTop: "0.75rem",
              borderTop: "2px solid #2a7f5e",
            }}
          >
            <div
              style={{
                fontSize: "1.1rem",
                fontWeight: "bold",
                color: "#2a7f5e",
              }}
            >
              Costo total: ${book.total_material_cost?.toFixed(2) || "0.00"}
            </div>
          </div>
        </div>
      )}

      {/* Reflections */}
      {(book.reflection_learned ||
        book.reflection_well_done ||
        book.reflection_improve ||
        book.reflection_next_time) && (
        <div style={{ marginBottom: "2rem" }}>
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: "bold",
              fontFamily: "'Lora', serif",
              color: "#2a7f5e",
              marginBottom: "1rem",
              borderBottom: "2px solid #e0e0e0",
              paddingBottom: "0.5rem",
            }}
          >
            Reflexión y metacognición
          </h2>
          <div style={{ space: "1rem" }}>
            {book.reflection_learned && (
              <div style={{ marginBottom: "1rem" }}>
                <h3
                  style={{
                    fontWeight: "600",
                    color: "#2a7f5e",
                    marginBottom: "0.5rem",
                  }}
                >
                  💡 ¿Qué aprendí?
                </h3>
                <p style={{ margin: "0", whiteSpace: "pre-wrap", color: "#333" }}>
                  {book.reflection_learned}
                </p>
              </div>
            )}
            {book.reflection_well_done && (
              <div style={{ marginBottom: "1rem" }}>
                <h3
                  style={{
                    fontWeight: "600",
                    color: "#2a7f5e",
                    marginBottom: "0.5rem",
                  }}
                >
                  ✨ ¿Qué me quedó bien?
                </h3>
                <p style={{ margin: "0", whiteSpace: "pre-wrap", color: "#333" }}>
                  {book.reflection_well_done}
                </p>
              </div>
            )}
            {book.reflection_improve && (
              <div style={{ marginBottom: "1rem" }}>
                <h3
                  style={{
                    fontWeight: "600",
                    color: "#2a7f5e",
                    marginBottom: "0.5rem",
                  }}
                >
                  🔧 ¿Qué podría mejorar?
                </h3>
                <p style={{ margin: "0", whiteSpace: "pre-wrap", color: "#333" }}>
                  {book.reflection_improve}
                </p>
              </div>
            )}
            {book.reflection_next_time && (
              <div style={{ marginBottom: "1rem" }}>
                <h3
                  style={{
                    fontWeight: "600",
                    color: "#2a7f5e",
                    marginBottom: "0.5rem",
                  }}
                >
                  🔄 ¿Qué haría diferente la próxima vez?
                </h3>
                <p style={{ margin: "0", whiteSpace: "pre-wrap", color: "#333" }}>
                  {book.reflection_next_time}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Notes */}
      {book.notes && (
        <div>
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: "bold",
              fontFamily: "'Lora', serif",
              color: "#2a7f5e",
              marginBottom: "1rem",
              borderBottom: "2px solid #e0e0e0",
              paddingBottom: "0.5rem",
            }}
          >
            Notas
          </h2>
          <p style={{ margin: "0", whiteSpace: "pre-wrap", color: "#333", lineHeight: "1.8" }}>
            {book.notes}
          </p>
        </div>
      )}

      {/* Footer */}
      <div
        style={{
          marginTop: "3rem",
          paddingTop: "2rem",
          borderTop: "1px solid #e0e0e0",
          textAlign: "center",
          fontSize: "0.85rem",
          color: "#999",
        }}
      >
        <p style={{ margin: "0" }}>
          Generado desde Cuaderno del Encuadernador
        </p>
        <p style={{ margin: "0.5rem 0 0 0" }}>
          {new Date().toLocaleDateString("es-ES", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>
    </div>
  );
}

export default function PDFGenerator({ book }) {
  const [generating, setGenerating] = useState(false);

  const handleGeneratePDF = async () => {
    setGenerating(true);
    try {
      const element = document.getElementById("pdf-content-temp");
      if (!element) {
        const tempDiv = document.createElement("div");
        tempDiv.id = "pdf-content-temp";
        tempDiv.style.position = "fixed";
        tempDiv.style.left = "-9999px";
        tempDiv.style.top = "-9999px";
        tempDiv.innerHTML = document.getElementById("pdf-render").innerHTML;
        document.body.appendChild(tempDiv);

        const canvas = await html2canvas(tempDiv, {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
        });

        document.body.removeChild(tempDiv);

        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "mm",
          format: "a4",
        });

        const imgWidth = 210;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        let position = 0;

        const imgData = canvas.toDataURL("image/png");

        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= 297;

        while (heightLeft > 0) {
          position = heightLeft - imgHeight;
          pdf.addPage();
          pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
          heightLeft -= 297;
        }

        const filename = `${book.title.replace(/[^a-z0-9]/gi, "_").toLowerCase()}_ficha_tecnica.pdf`;
        pdf.save(filename);
      }
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <>
      <Button
        onClick={handleGeneratePDF}
        disabled={generating}
        className="gap-2"
        variant="outline"
      >
        {generating ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Download className="h-4 w-4" />
        )}
        {generating ? "Generando..." : "Descargar PDF"}
      </Button>

      {/* Hidden render container */}
      <div id="pdf-render" style={{ display: "none" }}>
        <PDFContent book={book} />
      </div>
    </>
  );
}