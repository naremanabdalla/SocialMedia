import { Schema, type ObjectId } from "mongoose";
import type { UserGender, UserRole } from "../../Utils/emuns/user.emun.js";

export interface IUser {
  _id: ObjectId;
  firstName: string;
  lastName: string;
  userName?: string;

  email: string;
  confirmEmailOTP?: string;
  
  password:string;
  confirmPasswordOTP:string;

  gender?:UserGender;
  role?:UserRole;

  createdAt:Date;
  UpdatedAt?:Date;

}
export const userSchema = new Schema(
  {},
  { timestamps: true, toObject: { virtuals: true } },
);
