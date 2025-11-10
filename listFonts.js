// listFonts.js
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// __dirname replacement in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to your fonts folder
const fontsDir = path.join(__dirname, "src/assets/fonts");

// Read folder
fs.readdir(fontsDir, (err, files) => {
  if (err) {
    console.error("Error reading fonts folder:", err);
    return;
  }
  console.log("Font files:");
  files.forEach((file) => console.log(file));
});
