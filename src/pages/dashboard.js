import React, { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState("");

  // Fetch files
  const fetchFiles = async () => {
    try {
      const res = await API.get("/files/list");
      setFiles(res.data.files || []);
    } catch (err) {
      console.error(err);
    //   setMessage("Failed to fetch files");
    }
  };

  // 🔹 Upload file
  const uploadFile = async () => {
    if (!selectedFile) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      await API.post("/files/upload", formData);
      setMessage("File uploaded successfully ✅");
      setSelectedFile(null);
      fetchFiles();
    } catch (err) {
      console.error(err);
      setMessage("Upload failed ❌");
    }
  };

  // 🔹 Delete file
  const deleteFile = async (fileName) => {
    try {
      await API.delete(`/files/delete/${fileName}`);
      setMessage("File deleted successfully 🗑️");
      fetchFiles();
    } catch (err) {
      console.error(err);
      setMessage("Delete failed ❌");
    }
  };

  // 🔹 Load files on page load
  useEffect(() => {
    fetchFiles();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>📁 Cloud Drive Dashboard</h2>

      {message && <p>{message}</p>}

      {/* Upload Section */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="file"
          onChange={(e) => setSelectedFile(e.target.files[0])}
        />
        <button onClick={uploadFile} style={{ marginLeft: "10px" }}>
          Upload
        </button>
      </div>

      {/* File List */}
      <h3>Uploaded Files</h3>

      {files.length === 0 ? (
        <p>No files uploaded</p>
      ) : (
        <ul>
          {files.map((file) => (
            <li key={file.name}>
              {file.name}{" "}
              <button onClick={() => deleteFile(file.name)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;
