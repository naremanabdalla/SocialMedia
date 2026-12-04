import { EventEmitter } from "node:events";
import { template } from "../email/verify.email.templates.js";
import { sendEmail } from "../email/send.email.js";
import Mail from "nodemailer/lib/mailer";

export const emailEvents = new EventEmitter();

interface IEmail extends Mail.Options {
  otpCode: string ;
  userName: string;
}

emailEvents.on("confirmEmail", async (data: IEmail) => {
  try {
    data.subject = "Confirm Your Email";
    data.html = template(data.otpCode, data.userName, data.subject);
    await sendEmail(data);
  } catch (error) {
    console.log("fail to send email", error);
  }
});
