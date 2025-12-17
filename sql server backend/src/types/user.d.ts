export interface User {
  id?: number;
  name: string;
  email: string;
  age: number;
}
import { IUser } from "../interfaces/user.interface"; // optional if you have one

declare global {
  namespace Express {
    interface Request {
      user?: any; // or IUser if you have a user interface
    }
  }
}

export {};