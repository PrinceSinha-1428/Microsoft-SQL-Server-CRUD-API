import express from 'express';
import { ENV } from './config/env';
import userRouter from './routes/user.routes';
import cors from 'cors';
import authRouter from './routes/auth.routes';


const app = express();
const port = ENV.port || 4000;

app.use(cors({
   origin: "*",
   credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req,res) => {
   res.status(200).json({
      message: "Hello World"
   })
})

app.use("/api/users",userRouter);
app.use("/api/auth", authRouter)

app.listen(port, () => {
   console.log(`Server is running at http://localhost:${port}`);
})