import { useState } from "react";
import TextWorkflow from "./components/TextWorkflow";
import ImageWorkflow from "./components/ImageWorkflow";
import './App.css'

export default function App() {
  const [tab, setTab] = useState("text");

  return (
    <div style={{ padding: 20 }}>
      <h1>Pear Media AI Prototype</h1>

      <button onClick={() => setTab("text")}>Text Workflow</button>
      <button onClick={() => setTab("image")}>Image Workflow</button>

      {tab === "text" ? <TextWorkflow /> : <ImageWorkflow />}
    </div>
  );
}