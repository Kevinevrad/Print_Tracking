import express from "express";
import Plan from "../controllers/plans.js";

const router = express.Router();

// *POST CREATING A PLAN DOC
router.post("/:idProject/plans/", Plan.addPlan);
// *GET
// router.get("/plans/:id", getPlan);
// // *PATCH
// router.patch("/plans/:id", updatingPlan);
// // *DELETE
// router.delete("/plans/:id", deletingPlan);

export default router;
