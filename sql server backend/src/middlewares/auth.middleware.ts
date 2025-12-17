import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from 'jsonwebtoken';
import { ENV } from "../config/env";
import { poolPromise, sql } from "../config/db";

interface AuthPayload extends JwtPayload {
  email: string;
}


export const authCheck = async (req: Request, res: Response, next: NextFunction) => {
   try {
      const { token } = req.cookies;
      if(!token) return res.status(401).json({
         success: false,
         message: "Unauthorized"
      })
      const decoded = jwt.verify(token, ENV.JWTSECRET) as AuthPayload;
      const pool = await poolPromise;
      const result = await pool.request()
      .input("email", sql.NVarChar, decoded.email)
      .query(`
         Select * from users where email = @email`);
      if(result.recordset.length === 0) return res.status(401).json({
         success: false,
         message: "User not found"
      })
      req.user = result.recordset[0];
      next();
   } catch (error: unknown) {
      if(error instanceof Error){
         return res.status(500).json({
            success: false,
            message: `Invalid Token ${error.message}`
         })
      }
   }
}