import { Router } from "express";
import { deleteUser, getAllUsers, getUserById, updateUser } from "../controllers/user.controller";
import { createUser } from "../controllers/auth.controller";

const userRouter = Router();

userRouter.post("/add", createUser);
userRouter.get("/get", getAllUsers);
userRouter.get("/get/:id", getUserById);
userRouter.patch("/update/:id", updateUser);
userRouter.delete("/delete/:id", deleteUser);

export default userRouter;