import express from "express";
import multer from "multer";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

const router = express.Router();
const upload = multer();

router.post("/upload", upload.single("resume"), async (req, res) => {
  try {
    const data = await pdfParse(req.file.buffer);
    res.json({ text: data.text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "PDF parsing failed" });
  }
});

router.post("/match", (req, res) => {
  const { resume, jd } = req.body;

  const words = jd.split(" ");
  let match = 0;

  words.forEach((w) => {
    if (resume.toLowerCase().includes(w.toLowerCase())) match++;
  });

  const score = Math.min(100, match);

  res.json({ score });
});

export default router;