import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { ENV } from '../config/env';

export const generateToken = (email: string) => {
   return jwt.sign(email, ENV.JWTSECRET)
}

export const hashPassword = async (password: string) => {
   return await bcrypt.hash(password,10);
}

