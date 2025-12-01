import { useState, useEffect } from "react";
import "./RandomColor.css";

export default function RandomColor() {
  const [colorType, setColorType] = useState("hex");
  const [color, setColor] = useState("#3498db");
  const [colorHistory, setColorHistory] = useState([]);
  const [isCopied, setIsCopied] = useState(false);

  // Initialize with a random color
  useEffect(() => {
    generateRandomColor();
  }, []);

  function getRandomIndex(length) {
    return Math.floor(Math.random() * length);
  }

  const getRandomHexColor = () => {
    const letters = "0123456789ABCDEF";
    let hex = "#";
    for (let i = 0; i < 6; i++) {
      hex += letters[getRandomIndex(16)];
    }
    return hex;
  };

  const getRandomRgbColor = () => {
    const r = getRandomIndex(256);
    const g = getRandomIndex(256);
    const b = getRandomIndex(256);
    const rgb = `rgb(${r}, ${g}, ${b})`;
    return rgb;
  };

  const generateRandomColor = () => {
    const newColor = colorType === "hex" ? getRandomHexColor() : getRandomRgbColor();
    setColor(newColor);
    
    // Add to history (limit to 8 colors)
    setColorHistory(prev => {
      const newHistory = [newColor, ...prev];
      if (newHistory.length > 8) newHistory.pop();
      return newHistory;
    });
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(color);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleColorTypeChange = (type) => {
    setColorType(type);
    // Generate a new color when switching types
    const newColor = type === "hex" ? getRandomHexColor() : getRandomRgbColor();
    setColor(newColor);
    
    setColorHistory(prev => {
      const newHistory = [newColor, ...prev];
      if (newHistory.length > 8) newHistory.pop();
      return newHistory;
    });
  };

  const formatColorForDisplay = (color) => {
    if (colorType === "hex") {
      return color.toUpperCase();
    } else {
      return color;
    }
  };

  // Calculate text color based on background brightness
  const getTextColor = () => {
    if (colorType === "hex") {
      const hex = color.replace("#", "");
      const r = parseInt(hex.substring(0, 2), 16);
      const g = parseInt(hex.substring(2, 4), 16);
      const b = parseInt(hex.substring(4, 6), 16);
      const brightness = (r * 299 + g * 587 + b * 114) / 1000;
      return brightness > 128 ? "#000000" : "#ffffff";
    } else {
      const match = color.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
      if (match) {
        const r = parseInt(match[1]);
        const g = parseInt(match[2]);
        const b = parseInt(match[3]);
        const brightness = (r * 299 + g * 587 + b * 114) / 1000;
        return brightness > 128 ? "#000000" : "#ffffff";
      }
      return "#000000";
    }
  };

  return (
    <div
      className="color-generator-container"
      style={{
        backgroundColor: color,
        color: getTextColor(),
      }}
    >
      <div className="content-wrapper">
        <header className="app-header">
          <h1 className="app-title">Color Generator</h1>
          <p className="app-subtitle">Generate random colors in HEX or RGB format</p>
        </header>

        <main className="main-content">
          <div className="color-display">
            <div 
              className="current-color-preview"
              style={{ backgroundColor: color }}
            />
            
            <div className="color-info">
              <h2 className="current-color-label">Current Color</h2>
              <div className="color-value-container">
                <span className="color-value">{formatColorForDisplay(color)}</span>
                <button 
                  className="copy-button"
                  onClick={copyToClipboard}
                  aria-label="Copy color to clipboard"
                >
                  {isCopied ? "✓ Copied!" : "Copy"}
                </button>
              </div>
              
              <div className="color-type-indicator">
                <span className={`type-badge ${colorType === "hex" ? "active" : ""}`}>
                  {colorType.toUpperCase()}
                </span>
                <span className="type-label">
                  {colorType === "hex" ? "Hexadecimal" : "RGB"} Color
                </span>
              </div>
            </div>
          </div>

          <div className="controls-section">
            <div className="color-type-selector">
              <h3 className="section-title">Color Format</h3>
              <div className="selector-buttons">
                <button
                  className={`type-selector-btn ${colorType === "hex" ? "active" : ""}`}
                  onClick={() => handleColorTypeChange("hex")}
                >
                  HEX
                </button>
                <button
                  className={`type-selector-btn ${colorType === "rgb" ? "active" : ""}`}
                  onClick={() => handleColorTypeChange("rgb")}
                >
                  RGB
                </button>
              </div>
            </div>

            <div className="generator-buttons">
              <h3 className="section-title">Generate Colors</h3>
              <div className="action-buttons">
                <button
                  className="action-btn primary"
                  onClick={generateRandomColor}
                >
                  <span className="btn-icon">🎨</span>
                  Generate Random Color
                </button>
                
                <button
                  className="action-btn"
                  onClick={() => {
                    const newColor = colorType === "hex" ? getRandomHexColor() : getRandomRgbColor();
                    setColor(newColor);
                    
                    setColorHistory(prev => {
                      const newHistory = [newColor, ...prev];
                      if (newHistory.length > 8) newHistory.pop();
                      return newHistory;
                    });
                  }}
                >
                  <span className="btn-icon">✨</span>
                  New {colorType.toUpperCase()} Color
                </button>
              </div>
            </div>
          </div>

          {colorHistory.length > 0 && (
            <div className="color-history">
              <h3 className="section-title">Recent Colors</h3>
              <div className="history-grid">
                {colorHistory.map((historyColor, index) => (
                  <button
                    key={index}
                    className="history-color-item"
                    style={{ backgroundColor: historyColor }}
                    onClick={() => setColor(historyColor)}
                    aria-label={`Select color: ${historyColor}`}
                  >
                    <span className="history-color-label">
                      {colorType === "hex" 
                        ? historyColor.toUpperCase().replace("#", "") 
                        : historyColor.replace("rgb(", "").replace(")", "")}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </main>

        <footer className="app-footer">
          <p>Click on any recent color to apply it. Colors are automatically copied to your clipboard.</p>
        </footer>
      </div>
    </div>
  );
}