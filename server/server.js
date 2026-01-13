const express = require("express");
const path = require("path");
const fs = require("fs");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use("/photos", express.static(path.join(__dirname, "photos")));

app.get("/image/:name", (req, res) => {
  const filename = req.params.name;

  const possibleFiles = [
    path.join(__dirname, "photos", `${filename}.jpg`),
    path.join(__dirname, "photos", `${filename}.png`),
    path.join(__dirname, "photos", `${filename}.jpeg`)
  ];

  const file = possibleFiles.find(f => fs.existsSync(f));

  if (!file) return res.status(404).json({ message: "Image not found" });

  res.sendFile(file);
});

app.listen(PORT, () =>
  console.log(`✔ Server running on http://localhost:${PORT}`)
);
