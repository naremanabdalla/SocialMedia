import { createTransport, type Mail } from "nodemailer";
import { BadRequsetException } from "../response/error.response.js";
import { env } from "../../config/config.service.js";

export const sendEmail = async (data: Mail.Options): Promise<void> => {
  if (!data.html && !data.attachments?.length && data.text)
    throw new BadRequsetException("Missing email content");

  const transporter = createTransport({
    service: "gmail",
    auth: {
      user: env.EMAIL_USERNAME,
      pass: env.EMAIL_PASSWORD,
    },
  });

  await transporter.sendMail({
    ...data,
    from: `Social Media <${env.EMAIL_USERNAME}>`,
  });
};
