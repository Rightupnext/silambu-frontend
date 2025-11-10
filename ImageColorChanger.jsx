import React, { useRef, useState, useEffect } from 'react';
import { ChromePicker } from 'react-color';
import modelImage from './src/assets/model.png'; // Make sure your model.png file is in the same folder

// Utility function to convert RGB to HSL
const rgbToHsl = (r, g, b) => {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0; // achromatic
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return [h, s, l];
};

// Utility function to convert HSL to RGB
const hslToRgb = (h, s, l) => {
  let r, g, b;

  if (s === 0) {
    r = g = b = l; // achromatic
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
};

const App = () => {
  const canvasRef = useRef(null);
  const originalImageRef = useRef(null);
  const [selectedColor, setSelectedColor] = useState('#2A64D8'); // Initial leggings color
  const imageUrl = modelImage; 

  const redrawImage = () => {
    const canvas = canvasRef.current;
    const img = originalImageRef.current;
    if (!canvas || !img) return;

    const ctx = canvas.getContext('2d');
    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    const [newHue] = rgbToHsl(
      parseInt(selectedColor.slice(1, 3), 16),
      parseInt(selectedColor.slice(3, 5), 16),
      parseInt(selectedColor.slice(5, 7), 16)
    );

    // Define leggings bounding box (adjust coordinates for your image)
    const leggingsBox = {
      xStart: img.width * 0.25,
      xEnd: img.width * 0.75,
      yStart: img.height * 0.55,
      yEnd: img.height * 1.95
    };

    for (let y = 0; y < canvas.height; y++) {
      for (let x = 0; x < canvas.width; x++) {
        const i = (y * canvas.width + x) * 4;
        const [h, s, l] = rgbToHsl(data[i], data[i + 1], data[i + 2]);

        if (
          x >= leggingsBox.xStart &&
          x <= leggingsBox.xEnd &&
          y >= leggingsBox.yStart &&
          y <= leggingsBox.yEnd
        ) {
          const isRedLegging = (h > 0.9 || h < 0.1) && s > 0.4 && l > 0.2 && l < 0.8;
          if (isRedLegging) {
            const [r, g, b] = hslToRgb(newHue, s, l);
            data[i] = r;
            data[i + 1] = g;
            data[i + 2] = b;
          }
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);
  };

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageUrl;
    img.onload = () => {
      originalImageRef.current = img;
      redrawImage();
    };
  }, [imageUrl]);

  useEffect(() => {
    redrawImage();
  }, [selectedColor]);

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-gray-100 min-h-screen font-sans">
      <script src="https://cdn.tailwindcss.com"></script>
      <style>
        {`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap');
        body { font-family: 'Inter', sans-serif; }
        `}
      </style>
      <div className="bg-white p-6 rounded-3xl shadow-lg w-full max-w-2xl text-center">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">Change Leggings Color</h1>
        <p className="text-gray-600 mb-6">
          Select a color below to instantly change the leggings in the image.
        </p>
        <canvas ref={canvasRef} className="w-full h-auto rounded-xl shadow-inner mb-6 border border-gray-200" />
        <div className="flex flex-col items-center">
          <p className="text-gray-700 font-semibold mb-2">Choose a New Color:</p>
          <div className="rounded-lg overflow-hidden shadow-lg border-2 border-gray-200">
            <ChromePicker color={selectedColor} onChange={(color) => setSelectedColor(color.hex)} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
