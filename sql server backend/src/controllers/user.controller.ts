import { Request, Response } from "express";
import { poolPromise, sql } from "../config/db";
import { generateToken, hashPassword } from "../services/services";



export const getAllUsers = async (req: Request, res: Response) => {
   try {
      const pool  = await poolPromise;
     const data =  await pool.request()
     .query(`
         Select * from users
         `);
      return res.status(200).json({
         success: true,
         users: data.recordset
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

export const getUserById = async (req: Request, res: Response) => {
   try {
      const { id } = req.params;
      if(!id) return res.status(400).json({
         success: false,
         message: "Id is missing"
      })
      const pool  = await poolPromise;
     const data =  await pool.request()
     .input("id", sql.Int, id)
     .query(`
         Select * from users where id = @id
         `);
      return res.status(200).json({
         success: true,
         users: data.recordset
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

export const updateUser = async (req: Request, res: Response) => {
   try {
      const { id } = req.params;
      const { name, email } = req.body;
      if(!id) return res.status(400).json({
         success: false,
         message: "Id is missing"
      });
      if(!name || !email) return res.status(400).json({
         success: false,
         message: "Fields are required"
      })
      const userId = Number(id);
      if (isNaN(userId)) {
         return res.status(400).json({
         success: false,
         message: "Invalid user id",
         });
      }
      const pool = await poolPromise;
      const user = await pool.request()
      .input("id", sql.Int, userId)
      .query(`Select * from users where id = @id`);
      if(user.recordset.length === 0) return res.status(400).json({
         success: false,
         message: "User not found"
      });
      const result = await pool.request()
      .input("id", sql.Int, userId)
      .input("name", sql.NVarChar, name)
      .input("email", sql.NVarChar, email)
      .query(`
         Update users 
         Set name = @name, 
         email = @email
         OUTPUT INSERTED.* 
         where id = @id`);
      return res.status(200).json({
         success: true,
         message: "User updated successfully",
         data: result.recordset[0]
      })
   } catch (error: unknown) {
      if(error instanceof Error){
         return res.status(500).json({
            success: false,
            message: `Internal Server Error ${error.message}`
         });
      }
   }
}

export const deleteUser = async (req: Request, res: Response) => {
   try {
      const { id } = req.params;
      if(!id) return res.status(400).json({
         success: false,
         message: "Id is missing"
      });
      const userId = Number(id);
      if(isNaN(userId)) return res.status(400).json({
         success: false,
         message: "Invalid user id"
      });
      const pool = await poolPromise;
      await pool.request()
      .input("id", sql.Int, userId)
      .query(`Delete from users where id = @id`);
      return res.status(200).json({
         success: true,
         message: "User deleted Successfully"
      })
   } catch (error: unknown) {
      if(error instanceof Error){
         return res.status(500).json({
            success: false,
            message: `Internal Server Error ${error.message}`
         });
      }
   }
}







