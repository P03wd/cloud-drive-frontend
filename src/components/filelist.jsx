import React from "react";
import axios from "axios";

export default function FileList({ token, files, refreshFiles }) {
  const handleDownload = (url) => window.open(url, "_blank");

  const handleDelete = async (fileName) => {
    try {
      await axios.delete(
        `http://localhost:8080/api/files/delete/${fileName}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      refreshFiles();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div>
      {files.map((file) => (
        <div key={file.name} style={{ marginBottom: "10px" }}>
          <span>{file.name}</span>
          <button onClick={() => handleDownload(file.url)}>Download</button>
          <button onClick={() => handleDelete(file.name)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
