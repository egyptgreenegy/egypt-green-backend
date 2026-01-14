import { Router } from "express";
import { createCategory,  deleteCategory,  getAllCategories, getCategory, updateCategory } from "../controllers/category.controller.js";
const router = Router();
router.post("/", createCategory);
router.get("/", getAllCategories);
router.get("/:id", getCategory);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);
export default router;