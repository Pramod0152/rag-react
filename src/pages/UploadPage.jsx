import { useState } from "react";
import { uploadDocument } from "../api/ragApi";
import "./UploadPage.css";

function UploadPage() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (f) {
      setFile(f);
      setStatus(null);
    }
  };

  const clearFile = () => {
    setFile(null);
    setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    setStatus(null);
    try {
      const result = await uploadDocument(file);
      setStatus({
        type: "success",
        message: `Indexed ${result.chunksCreated} chunks — ID: ${result.documentId}`,
      });
      setFile(null);
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-page">
      <div className="page-header">
        <h2>Upload document</h2>
        <p>PDF files only — content will be indexed for querying</p>
      </div>

      <div className="upload-body">
        {!file ? (
          <label className="drop-zone">
            <input type="file" accept=".pdf" onChange={handleFile} />
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            >
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <path d="M14 2v6h6M12 18v-6M9 15l3-3 3 3" />
            </svg>
            <p>
              Drop PDF here or <span>browse</span>
            </p>
            <small>Max 10MB</small>
          </label>
        ) : (
          <div className="file-pill">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
            </svg>
            <span>{file.name}</span>
            <button onClick={clearFile} aria-label="Remove">
              ✕
            </button>
          </div>
        )}

        {status && (
          <p className={`status-msg ${status.type}`}>{status.message}</p>
        )}

        <button
          className="upload-btn"
          onClick={handleSubmit}
          disabled={!file || loading}
        >
          {loading ? "Indexing…" : "Upload & Index"}
        </button>
      </div>
    </div>
  );
}

export default UploadPage;
