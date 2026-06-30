import { useState } from "react";
import UploadZone from "./components/UploadZone";
import DocumentViewer from "./components/DocumentViewer";
import { uploadPDF } from "./api/documents";
import "./App.css";

export default function App() {
  const [doc, setDoc] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(0);

  async function handleUpload(file) {
    setLoading(true);
    setError(null);
    setProgress(0);
    try {
      const result = await uploadPDF(file, setProgress);
      setDoc(result);
    } catch (e) {
      setError(e.response?.data?.detail ?? "Erreur lors de l'upload.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>📚 Révision App</h1>
        <p className="app-subtitle">Upload · Extraction · Fiches · Quiz</p>
      </header>

      <main className="app-main">
        {!doc ? (
          <div className="upload-section">
            <UploadZone onUpload={handleUpload} loading={loading} />
            {loading && (
              <div className="progress-bar-wrap">
                <div className="progress-bar" style={{ width: `${progress}%` }} />
              </div>
            )}
            {error && <p className="error-msg">{error}</p>}
          </div>
        ) : (
          <DocumentViewer doc={doc} onReset={() => setDoc(null)} />
        )}
      </main>
    </div>
  );
}
