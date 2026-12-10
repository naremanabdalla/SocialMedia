import type { Request, Response } from "express";
import type { IConfirmEmailDTO, ILoginDTO, ISignUpDTO } from "./auth.dto.js";
import { UserModel } from "../../DB/Models/user.model.js";
import {
  BadRequsetException,
  ConfilctException,
  NotFoundException,
} from "../../Utils/response/error.response.js";
import { generateOTP } from "../../Utils/generateOTP.js";
import { compareHash, generateHash } from "../../Utils/secuirty/hash.js";
import { emailEvents } from "../../Utils/events/email.events.js";
import { createLoginCredentials } from "../../Utils/secuirty/tokens.js";

class AuthService {
  constructor() {}
  signup = async (req: Request, res: Response): Promise<Response> => {
    const { username, email, password }: ISignUpDTO = req.body;
    const checkUserExist = await UserModel.findOne({ email }).select(email);
    if (checkUserExist) throw new ConfilctException("User Already Exist");

    const otp = generateOTP();
    const [user] = await UserModel.create(
      [
        {
          username,
          email,
          password: await generateHash(password),
          confirmEmailOTP: await generateHash(otp),
        },
      ],
      { validateBeforeSave: true },
    );
    emailEvents.emit("confirmEmail", {
      to: email,
      username,
      otpCode: otp,
    });
    return res.status(201).json({ message: "done", user });
  };
    confirmEmail = async (req: Request, res: Response): Promise<Response> => {
    const { email, otp }: IConfirmEmailDTO = req.body;
    const user = await UserModel.findOne({
      email,
      confirmEmailOTP: { $exists: true },
      confirmedAt: { $exists: false },
    });
    if (!user || !user.confirmEmailOTP)
      throw new NotFoundException("Invalid Account");

    if (!(await compareHash( otp,user.confirmEmailOTP)))
      throw new BadRequsetException("Invalid OTP");

    await UserModel.updateOne(
      { email },
      { confirmedAt: new Date(), $unset: { confirmEmailOTP: true } ,$inc:{__v:1}},
    );
    return res.status(200).json({ message: "User Confirmed successfully" });
  };
  login = async (req: Request, res: Response): Promise<Response> => {
    const { email, password }: ILoginDTO = req.body;
    const user = await UserModel.findOne({
      email,
    });
    if (!user)
      throw new NotFoundException("User doesn't exist");
    if(!user.confirmedAt)
        throw new NotFoundException("Email doesn't confirmed");

    if (!(await compareHash( password,user.password)))
      throw new BadRequsetException("Invalid password");

    const credentials=createLoginCredentials(user)
   
    return res.status(200).json({ message: "User Login successfully" ,credentials});
  };

}

export default new AuthService();
