import { useState } from "react";

export default function DocumentViewer({ doc, onReset }) {
  const [view, setView] = useState("pages");

  return (
    <div className="doc-viewer">
      <div className="doc-header">
        <div>
          <h2 className="doc-title">{doc.filename}</h2>
          <span className="doc-meta">{doc.page_count} pages · {doc.char_count.toLocaleString()} caractères</span>
        </div>
        <button className="btn-secondary" onClick={onReset}>↩ Nouveau PDF</button>
      </div>

      <div className="tab-bar">
        <button className={view === "pages" ? "tab active" : "tab"} onClick={() => setView("pages")}>
          Par page
        </button>
        <button className={view === "full" ? "tab active" : "tab"} onClick={() => setView("full")}>
          Texte complet
        </button>
      </div>

      {view === "pages" ? (
        <div className="pages-list">
          {doc.pages.map((p) => (
            <div key={p.page} className="page-card">
              <div className="page-number">Page {p.page}</div>
              <pre className="page-text">{p.text || <em>— page vide —</em>}</pre>
            </div>
          ))}
        </div>
      ) : (
        <div className="page-card">
          <pre className="page-text">{doc.full_text}</pre>
        </div>
      )}
    </div>
  );
}
