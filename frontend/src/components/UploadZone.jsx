import { useRef, useState } from "react";

export default function UploadZone({ onUpload, loading }) {
  const inputRef = useRef(null);
  const [drag, setDrag] = useState(false);

  function handleFiles(files) {
    const pdf = [...files].find((f) => f.type === "application/pdf");
    if (pdf) onUpload(pdf);
  }

  return (
    <div
      className={`upload-zone ${drag ? "drag-over" : ""}`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); handleFiles(e.dataTransfer.files); }}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf"
        style={{ display: "none" }}
        onChange={(e) => handleFiles(e.target.files)}
      />
      {loading ? (
        <p className="upload-hint">Extraction en cours…</p>
      ) : (
        <>
          <div className="upload-icon">📄</div>
          <p className="upload-title">Déposer un PDF de cours</p>
          <p className="upload-hint">ou cliquer pour sélectionner</p>
        </>
      )}
    </div>
  );
}
