import express from "express";
import userAccountController from "../controllers/userAccount.controller.js";

const router = express.Router();

router.post('/register', userAccountController.register);
router.post('/login', userAccountController.getLogin);
router.delete('/user/:user', userAccountController.removeUser);
router.patch('/user/:user', userAccountController.updateUser);
router.patch('/user/:user/role/:role', userAccountController.changeRoles);
router.delete('/user/:user/role/:role', userAccountController.changeRoles);
router.patch('/password', userAccountController.changePassword);

export default router;