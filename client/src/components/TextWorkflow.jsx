import { useState } from "react";
import { enhanceText, generateImage } from "../api";
import "./Workflow.css";

export default function TextWorkflow() {
  const [input, setInput] = useState("");
  const [enhanced, setEnhanced] = useState("");
  const [image, setImage] = useState("");

  // ✅ Paste your enhanced handleEnhance function here
  const handleEnhance = async () => {
    try {
      const res = await enhanceText(input);
      setEnhanced(res.data.result);
    } catch (err) {
      console.error("API call failed:", err);
      alert("Network error. Check backend server or API key.");
    }
  };

  const handleGenerate = async () => {
    const res = await generateImage(enhanced);
    setImage(res.data.image);
  };

  return (
    <div>
      <h2>Text to Image</h2>

      <textarea
        placeholder="Enter prompt..."
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleEnhance}>Enhance</button>

      {enhanced && (
        <>
          <textarea
            value={enhanced}
            onChange={(e) => setEnhanced(e.target.value)}
          />
          <button onClick={handleGenerate}>Generate Image</button>
        </>
      )}

      {image && (
  <img
    src={image}
    width="300"
    alt={enhanced ? `Generated image based on: ${enhanced}` : "Generated image"}
  />
)}
    </div>
  );
}