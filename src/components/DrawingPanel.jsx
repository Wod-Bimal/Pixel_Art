import React, { useState, useEffect, useRef } from "react";
import "../styles/drawingPanel.scss";
import Row from "./Row";
import { exportComponentAsPNG } from "react-component-export-image";
import { auth } from "../firebase"; // Import Firebase auth

export default function DrawingPanel(props) {
  const { width, height, selectedColor } = props;
  const [user, setUser] = useState(null); // State to track the authenticated user
  const panelRef = useRef();
  let rows = [];

  // Listen for user authentication status
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(setUser); // Update the user state on auth state change
    return () => unsubscribe(); // Cleanup on unmount
  }, []);

  for (let i = 0; i < height; i++) {
    rows.push(<Row key={i} width={width} selectedColor={selectedColor} />);
  }

  const handleExport = () => {
    if (user) {
      exportComponentAsPNG(panelRef);
    } else {
      alert("You must be logged in to export the drawing!");
    }
  };

  if (!user) {
    return (
      <div className="login-prompt">
        <h2>You must be logged in to draw!</h2>
        {/* Provide a login option */}
        <button onClick={() => auth.signInAnonymously()} className="auth-button">
          Login Anonymously
        </button>
      </div>
    );
  }

  return (
    <div id="drawingPanel">
      <div id="pixels" ref={panelRef}>
        {rows}
      </div>
      <button onClick={handleExport} className="button">
        Export as PNG
      </button>
    </div>
  );
}
