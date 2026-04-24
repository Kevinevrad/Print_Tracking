import express from "express";
import Project from "../controllers/projects";

// CREATING THE ROUTER
const router = express.Router();

// TODO:POST (ADD TO BD) A NEW PROJECT
router.post("/", Project.create);

// * GET (TAKE FROM DB) ALL PROJECTS
router.get("/", Project.getAll);

// * GET (TAKE FROM DB)  A SPECIFIC PROJECT
router.get("/:id", Project.getById);

// DELETE PROJECT
router.delete("/:id", Project.delete);

// UPDATE PROJECT
router.patch("/:id", Project.update);

export default router;
