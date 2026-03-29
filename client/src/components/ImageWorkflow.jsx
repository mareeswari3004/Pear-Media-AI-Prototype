import { useState } from "react";
import { analyzeImage, generateVariation } from "../api";

import "./Workflow.css";

export default function ImageWorkflow() {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState("");
  const [image, setImage] = useState("");

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });

  const handleUpload = async () => {
    const base64 = await toBase64(file);
    const res = await analyzeImage(base64);
    setAnalysis(res.data.analysis);
  };

  const handleGenerate = async () => {
    const res = await generateVariation(analysis);
    setImage(res.data.image);
  };

  return (
    <div>
      <h2>Image Workflow</h2>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Analyze</button>

      {analysis && (
        <>
          <p>{analysis}</p>
          <button onClick={handleGenerate}>Generate Variation</button>
        </>
      )}

      {image && (
        <img
          src={image}
          width="300"
          alt={analysis ? `Generated artwork based on: ${analysis}` : "Generated artwork"}
        />
      )}
    </div>
  );
}