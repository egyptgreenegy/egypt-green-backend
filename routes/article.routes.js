import { Router } from "express";
import {
  createArticle,
  getAllArticles,
  getArticle,
  updateArticle,
  deleteArticle
} from "../controllers/article.controller.js";
import multer from "multer";
const storage = multer.memoryStorage(); // Use memory storage to get the file buffer
const upload = multer({ storage: storage });
const articleRouter = Router();
articleRouter.post("/", upload.single("image"), createArticle);
articleRouter.get("/", getAllArticles);
articleRouter.get("/:id", getArticle);
articleRouter.patch("/:id", upload.single("image"), updateArticle); 
articleRouter.delete("/:id", deleteArticle);
export default articleRouter;
