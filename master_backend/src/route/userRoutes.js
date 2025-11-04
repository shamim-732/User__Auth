import express from 'express';
import userController from '../controller/userController.js';
import verifyMiddleware from '../middleware/verify.js';


const router = express.Router();


router.get('/getall', verifyMiddleware, userController.getUser);
router.post('/create', userController.createUser);
router.put("/update/:id", userController.updateUser);
router.delete('/delete/:id', userController.deleteUser);

router.post("/register", userController.register);
router.post("/login", userController.login);
router.get("/profile", verifyMiddleware, userController.profile);
export default router;