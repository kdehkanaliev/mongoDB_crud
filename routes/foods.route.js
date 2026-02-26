import { Router } from "express";
import {
  createFood,
  deleteById,
  findById,
  getAllFoods,
  updateById,
  stats,
  available,
} from "../controllers/food.controller.js";

let router = new Router();

router.get("/", getAllFoods);

router.get("/stats", stats);

router.get("/:id", findById);

router.post("/", createFood);

router.put("/:id", updateById);

router.patch("/:id/available", available);

router.delete("/:id", deleteById);

export default router;
