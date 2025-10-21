// src/components/ExportButtons.jsx
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import ResumePreview from "./Preview/ResumePreview";

export default function ExportButtons() {
  const previewRef = useRef();

  const handlePrint = useReactToPrint({
    contentRef: previewRef, // ✅ Use `contentRef` (React 18+)
    documentTitle: "My_Resume",
    onAfterPrint: () => alert("✅ Resume exported successfully!"),
  });

  return (
    <div className="flex gap-2 mt-4">
      <button
        onClick={handlePrint}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
      >
        Print / Save as PDF
      </button>

      {/* Hidden resume preview for printing */}
      <div className="hidden">
        <ResumePreview ref={previewRef} />
      </div>
    </div>
  );
}
