import {
  model,
  Schema,
  type HydratedDocument,
  type Model,
  type ObjectId,
} from "mongoose";
import { RoleEnum, UserGender } from "../../Utils/emuns/user.emun.js";

export interface IUser {
  _id: ObjectId;
  firstName: string;
  lastName: string;
  username?: string;

  email: string;
  confirmEmailOTP?: string;
  confirmedAt: Date;

  password: string;
  resetPasswordOTP: string;

  address: string;
  phone: string;

  gender?: UserGender;
  role?: RoleEnum;

  createdAt: Date;
  UpdatedAt?: Date;
}
export const userSchema = new Schema<IUser>(
  {
    firstName: { type: String, required: true, minLength: 3, maxLength: 15 },
    lastName: { type: String, required: true, minLength: 3, maxLength: 15 },
    email: { type: String, required: true, unique: true },
    confirmEmailOTP: String,
    confirmedAt: Date,
    password: { type: String, required: true },
    resetPasswordOTP: String,
    address: String,
    phone: String,
    gender: {
      type: String,
      enum: Object.values(UserGender),
      default: UserGender.FEMALE,
    },
    role: {
      type: String,
      enum: Object.values(RoleEnum),
      default: RoleEnum.USER,
    },
    createdAt: Date,
    UpdatedAt: Date,
  },
  {
    timestamps: true,
    toObject: { virtuals: true },
    toJSON: {
      virtuals: true,
      transform(doc, ret: Record<string, unknown>) {
        delete ret.password;
        delete ret.confirmEmailOTP;
        delete ret.resetPasswordOTP;

        return ret;
      },
    },
  },
);

userSchema
  .virtual("username")
  .set(function (value: string) {
    const [firstName, ...rest] = value.trim().split(/\s+/);
    this.set({ firstName, lastName: rest.join(" ") });
  })
  .get(function (this: IUser) {
    return `${this.firstName} ${this.lastName}`;
  });

export const UserModel: Model<IUser> = model<IUser>("User", userSchema);

export type HUserDocument = HydratedDocument<IUser>;
