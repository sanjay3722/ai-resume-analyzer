import { useState } from "react";

export default function UploadZone({ onFile }) {
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleFile = (file) => {
    if (!file || file.type !== "application/pdf") return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => onFile(reader.result.split(",")[1], file.name);
    reader.readAsDataURL(file);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handleFile(e.dataTransfer.files[0]);
      }}
      onClick={() => document.getElementById("pdf-input").click()}
      className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors
        ${dragging ? "border-blue-400 bg-blue-50" : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"}`}>
      <input
        id="pdf-input"
        type="file"
        accept=".pdf"
        className="hidden"
        onChange={(e) => handleFile(e.target.files[0])}
      />
      <p className="text-4xl mb-3">📄</p>
      {fileName ? (
        <p className="text-green-600 font-medium">✓ {fileName}</p>
      ) : (
        <>
          <p className="text-gray-600 font-medium">Drop your resume PDF here</p>
          <p className="text-gray-400 text-sm mt-1">or click to browse</p>
        </>
      )}
    </div>
  );
}
