import express from "express";

const router = express.Router();

router.post("/reminder", (req, res) => {
  const { email, message } = req.body;

  console.log("Send email to:", email, message);

  res.json({ msg: "Reminder scheduled" });
});

export default router;