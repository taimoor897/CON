import express from "express";
import Project from "../models/Project.js";

import {
  createProject,
  getProjects,
    deleteProject,
    updateProject,
     getProject,
} from "../controllers/projectController.js";

const router = express.Router();

router.post("/:id/photos", async (req, res) => {

  try {

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message:"Project not found"
      });
    }


    project.photos.push(req.body.url);

    await project.save();


    res.json({
      message:"Photo saved",
      photos: project.photos
    });


  } catch(err){

    res.status(500).json({
      message:err.message
    });

  }

});

router.post("/", createProject);
router.get("/", getProjects);
router.delete("/:id", deleteProject);
router.put("/:id", updateProject);
router.get("/:id", getProject);

export default router;