import type { Request, Response } from "express";
import type { ISignUpDTO } from "./auth.dto.js";
import { UserModel } from "../../DB/Models/user.model.js";
import { ConfilctException } from "../../Utils/response/error.response.js";
import { generateOTP } from "../../Utils/generateOTP.js";
import { generateHash } from "../../Utils/secuirty/hash.js";
import { emailEvents } from "../../Utils/events/email.events.js";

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
      otpCode:otp,
    });
    return res.status(200).json({ message: "done", user });
  };
}

export default new AuthService();
