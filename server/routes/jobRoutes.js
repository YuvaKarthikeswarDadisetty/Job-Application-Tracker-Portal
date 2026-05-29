import express from "express";
import { getJobs, addJob, deleteJob, updateJob } from "../controllers/jobController.js";

const router = express.Router();

router.get("/", getJobs);
router.post("/", addJob);
router.delete("/:id", deleteJob);
router.put("/:id", updateJob);

export default router;