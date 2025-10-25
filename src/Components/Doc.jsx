import React, { useState } from "react";
import axios from "axios";

export default function DocumentUploadForm({ personalInfoId }) {
  const [file, setFile] = useState(null);
  const [docType, setDocType] = useState("Aadhaar");

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("documentType", docType);
    formData.append("personalInfoId", personalInfoId);

    await axios.post("/api/document", formData);
    alert("Upload successful!");
  };

  return (
    <div className="p-4">
      <h2 className="text-xl">Stage 2: Document Upload</h2>
      <select value={docType} onChange={(e) => setDocType(e.target.value)} className="border p-2 m-1">
        <option>Aadhaar</option>
        <option>PAN</option>
        <option>Passport</option>
      </select>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} className="m-2"/>
      <button onClick={handleSubmit} className="bg-green-500 text-white px-4 py-2 mt-2">Submit</button>
    </div>
  );
}
