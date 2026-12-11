import React, { useState, useEffect } from "react";
import "../styles/editor.scss";
import { CirclePicker } from "react-color";
import DrawingPanel from "./DrawingPanel";
import { auth } from "../firebase"; // Import Firebase auth

export default function Editor() {
  const [panelWidth, setPanelWidth] = useState(16);
  const [panelHeight, setPanelHeight] = useState(16);
  const [hideOption, setHideOption] = useState(false);
  const [hideDrawingPanel, setHideDrawingPanel] = useState(true);
  const [buttonText, setButtonText] = useState("start drawing");
  const [selectedColor, setColor] = useState("#f44336");
  const [user, setUser] = useState(null); // Track authenticated user

  // Listen for user authentication status
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(setUser); // Set user on state change
    return () => unsubscribe(); // Cleanup on unmount
  }, []);

  function initializeDrawingPanel() {
    setHideOption(!hideOption);
    setHideDrawingPanel(!hideDrawingPanel);
    buttonText === "start drawing"
      ? setButtonText("reset")
      : setButtonText("start drawing");
  }

  function changeColor(color) {
    setColor(color.hex);
  }

  const handleLogin = () => {
    auth
      .signInAnonymously() // You can replace this with Firebase email/password auth if needed
      .then((userCredential) => {
        const user = userCredential.user;
        console.log("Signed in as:", user.uid);
      })
      .catch((error) => {
        console.error("Login error:", error.message);
      });
  };

  const handleLogout = () => {
    auth
      .signOut()
      .then(() => {
        console.log("User signed out");
      })
      .catch((error) => {
        console.error("Logout error:", error.message);
      });
  };

  return (
    <div id="editor">
      <h1>Pixels Editor</h1>
      {hideDrawingPanel && <h2>Enter panel Dimensions</h2>}
      {hideDrawingPanel && (
        <div id="options">
          <div className="option">
            <input
              type="number"
              className="panelInput"
              defaultValue={panelWidth}
              onChange={(e) => {
                setPanelWidth(e.target.value);
              }}
            />
            <span>Width</span>
          </div>

          <div className="option">
            <input
              type="number"
              className="panelInput"
              defaultValue={panelHeight}
              onChange={(e) => {
                setPanelHeight(e.target.value);
              }}
            />
            <span>Height</span>
          </div>
        </div>
      )}

      <button onClick={initializeDrawingPanel} className="button">
        {buttonText}
      </button>

      {hideOption && <CirclePicker color={selectedColor} onChangeComplete={changeColor} />}

      {hideOption && (
        <DrawingPanel
          width={panelWidth}
          height={panelHeight}
          selectedColor={selectedColor}
        />
      )}

      {/* Authentication Section */}
      <div className="auth-section">
        {user ? (
          <>
            <h3>Welcome, {user.displayName || "User"}</h3>
            <button onClick={handleLogout} className="auth-button">
              Logout
            </button>
          </>
        ) : (
          <>
            <button onClick={handleLogin} className="auth-button">
              Login (Anonymously)
            </button>
          </>
        )}
      </div>
    </div>
  );
}
