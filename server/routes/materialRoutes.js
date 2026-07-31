import express from "express";

import {
  getMaterials,
  getProjectMaterials,
  createMaterial,
  updateMaterial,
  deleteMaterial,
} from "../controllers/materialController.js";

const router = express.Router();

// All materials
router.get("/", getMaterials);

// Materials for one project
router.get("/project/:projectId", getProjectMaterials);

// Create
router.post("/", createMaterial);

// Update
router.put("/:id", updateMaterial);

// Delete
router.delete("/:id", deleteMaterial);

export default router;