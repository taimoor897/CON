import express from "express";

import {
  getWorkers,
  createWorker,
  deleteWorker,
} from "../controllers/workerController.js";

const router = express.Router();

router.get("/", getWorkers);
router.post("/", createWorker);
router.delete("/:id", deleteWorker);

export default router;