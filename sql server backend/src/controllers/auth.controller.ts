import { Request, Response } from "express";
import { poolPromise, sql } from "../config/db";
import bcrypt from 'bcrypt';
import { generateToken, hashPassword } from "../services/services";
import { ENV } from "../config/env";


export const createUser = async (req: Request, res: Response) => {
   const { name, email, password } = req.body;
   if(!name || !email || !password) return res.status(400).json({
      success: false,
      message: "Fields are required"
   })
   try {
      const pool = await poolPromise;
      // checking for existing user
      const existingUser = await pool.request()
      .input("email", sql.NVarChar, email)
      .query(`Select id from users Where email = @email`);
      if(existingUser.recordset.length > 0){
         return res.status(409).json({
            success: false,
            message: "User already exists"
         })
      };
      // inserting data into table
      const hashedPassword = await hashPassword(password);
      await pool.request()
      .input("name", sql.NVarChar, name)
      .input("email", sql.NVarChar, email)
      .input("password", sql.NVarChar, hashedPassword)
      .query(`
         Insert into users (name, email, password)
         Values (@name, @email, @password)
          `);
      // returning response
      const token = generateToken(email)
      res.cookie("token",token, {
          httpOnly: true,
            secure: ENV.NODE_ENV === "production",
            sameSite: 'strict'
      });
      return res.status(201).json({
         success: true,
         message: "User created successfully",
      })
   } catch (error: unknown) {
      if(error instanceof Error){
         return res.status(500).json({
            success: false,
            message: `Something went wrong, ${error.message}`
         })
      }
   }
};

export const login = async (req: Request, res: Response) => {
   try {
      const { email, password } = req.body;
      if(!email || !password){
         return res.status(400).json({
            success: false,
            message: "Missing Credentails"
         });
      }
      const pool = await poolPromise;
      const user = await pool.request()
      .input("email", sql.NVarChar, email)
      .query(`
         Select * from users where email = @email
      `);
      if(user.recordset.length === 0) return res.status(400).json({
         succes: false,
         message: "Something went wrong"
      });
      const isMatch = await bcrypt.compare(password, user.recordset[0].password);
      if(!isMatch) return res.status(400).json({
         success: false,
         message: "Something went wrong"
      });
      if(isMatch){
         const token = generateToken(email);
         res.cookie("token", token, {
            httpOnly: true,
            secure: ENV.NODE_ENV === "production",
            sameSite: 'strict'
         });
         return res.status(200).json({
            success: true,
            message: "Successfully logged in" 
         })
      }
   } catch (error: unknown) {
      if(error instanceof Error){
         return res.status(500).json({
            success: false,
            message: `Internal Server Error ${error.message}`
         })
      }   
   }
};

export const logout = async (req: Request, res: Response) => {
   try {
      res.clearCookie("token", {
            httpOnly: true,
            secure: ENV.NODE_ENV === "production",
            sameSite: 'strict'
         });
      return res.status(200).json({
         success: true,
         message: "Logged Out Successfully"
      })
   } catch (error: unknown) {
      if(error instanceof Error){
         return res.status(500).json({
            success: false,
            message: `Internal Server Error ${error.message}`
         })
      }   
   }
}