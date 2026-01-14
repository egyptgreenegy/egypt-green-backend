import {Router} from 'express';
const productRouter = Router();
import multer from 'multer';
const storage = multer.memoryStorage(); // Use memory storage to get the file buffer
const upload = multer({ storage: storage });
import { createProduct, deleteProduct, getAllProducts, getProduct, updateProduct  } from '../controllers/product.controller.js';
productRouter.post('/product',upload.single('image'), createProduct);
productRouter.get('/product', getAllProducts);
productRouter.get('/product/:id', getProduct);
productRouter.put('/product/:id',upload.single('image'), updateProduct);
productRouter.delete('/product/:id', deleteProduct);
export default productRouter;