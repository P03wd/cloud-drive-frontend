// frontend/src/components/FileManager.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

const FileManager = () => {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch uploaded files from backend (optional)
  const fetchFiles = async () => {
    try {
      setError("");
      const res = await axios.get("/api/files/list"); // you can create a list route in backend
      setFiles(res.data.files || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load files.");
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  // Upload file
  const handleUpload = async () => {
    if (!selectedFile) return;
    setLoading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      const res = await axios.post("/api/files/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // Add the new file to the list
      setFiles((prev) => [...prev, { url: res.data.url, name: selectedFile.name }]);
      setSelectedFile(null);
    } catch (err) {
      console.error(err);
      setError("Failed to upload file.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Cloud File Manager</h2>

      <input
        type="file"
        onChange={(e) => setSelectedFile(e.target.files[0])}
        className="mb-2"
      />
      <button
        onClick={handleUpload}
        disabled={loading}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        {loading ? "Uploading..." : "Upload"}
      </button>

      {error && <p className="text-red-500 mt-2">{error}</p>}

      <h3 className="mt-4 font-semibold">Uploaded Files:</h3>
      <ul className="mt-2">
        {files.length === 0 && <li>No files uploaded yet.</li>}
        {files.map((file, idx) => (
          <li key={idx} className="my-1">
            <a
              href={file.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              {file.name || "File"}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FileManager;
