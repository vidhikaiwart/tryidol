import React from "react";

const FileUploader = ({ onFileSelect }) => {
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Pass file object to parent (Viewer)
    onFileSelect(file);

    // Reset input to allow re-upload of same file
    event.target.value = "";
  };

  return (
    <div style={{ padding: "16px" }}>
      <input
        type="file"
        accept=".pdf,.docx,.xlsx,.xls,.md,.rtf,image/*"
        onChange={handleFileChange}
      />
    </div>
  );
};

export default FileUploader;
