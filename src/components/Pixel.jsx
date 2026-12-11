import React, { useState, useEffect } from "react";
import "../styles/pixel.scss";
import { auth } from "../firebase"; // Import Firebase auth

export default function Pixel(props) {
  const { selectedColor } = props;

  const [pixelColor, setPixelColor] = useState("#fff");
  const [oldColor, setOldColor] = useState(pixelColor);
  const [canChangeColor, setCanChangeColor] = useState(true);
  const [user, setUser] = useState(null); // Track authenticated user

  // Listen for user authentication status
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(setUser); // Set user state on auth state change
    return () => unsubscribe(); // Cleanup on unmount
  }, []);

  function applyColor() {
    if (user) {
      setPixelColor(selectedColor);
      setCanChangeColor(false);
    }
  }

  function changeColorOnHover() {
    if (user) {
      setOldColor(pixelColor);
      setPixelColor(selectedColor);
    }
  }

  function resetColor() {
    if (user && canChangeColor) {
      setPixelColor(oldColor);
    }
    setCanChangeColor(true);
  }

  if (!user) {
    return (
      <div className="pixel locked">
        <p>Please log in to draw!</p>
      </div>
    );
  }

  return (
    <div
      className="pixel"
      onClick={applyColor}
      onMouseEnter={changeColorOnHover}
      onMouseLeave={resetColor}
      style={{ backgroundColor: pixelColor }}
    />
  );
}
