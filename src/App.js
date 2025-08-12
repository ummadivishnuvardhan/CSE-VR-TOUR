import React, { useState } from "react";
import "./App.css";

function App() {
  const [showVR, setShowVR] = useState(false);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      {!showVR ? (
        // Card preview
        <div
          style={{
            width: "300px",
            border: "1px solid #ccc",
            borderRadius: "10px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            overflow: "hidden",
            cursor: "pointer"
          }}
          onClick={() => setShowVR(true)}
        >
          <img
            src="/terrace.jpeg" // must be in public folder
            alt="Terrace preview"
            style={{ width: "100%", height: "200px", objectFit: "cover" }}
          />
          <div style={{ padding: "10px" }}>
            <h3>View Terrace in 360°</h3>
            <p>Click to explore the VR view of our terrace.</p>
          </div>
        </div>
      ) : (
        // VR Scene
        <a-scene embedded style={{ height: "100vh", width: "100%" }}>
          <a-sky src="/terrace.jpeg"></a-sky>
          <a-entity
            position="2 3 -2"
            geometry="primitive: plane; height: 0.5; width: 1"
            material="color: red"
            text="value: Exit VR; align: center"
            onclick={() => setShowVR(false)}
          ></a-entity>
        </a-scene>
      )}
    </div>
  );
}

export default App;
