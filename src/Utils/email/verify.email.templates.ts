export const template = (
  code: string,
  firstName: string,
  subject: string,
): string => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${subject}</title>
  <style>
    body {
      font-family: Arial, Helvetica, sans-serif;
      margin: 0;
      padding: 0;
      background-color: #f4f4f4;
    }
    .email-container {
      max-width: 600px;
      margin: 20px auto;
      background-color: #ffffff;
      border: 1px solid #dddddd;
      border-radius: 8px;
      overflow: hidden;
    }
    .email-header {
      background-color: #007bff;
      color: #ffffff;
      padding: 24px;
      text-align: center;
      font-size: 24px;
      font-weight: bold;
    }
    .email-body {
      padding: 32px 24px;
      color: #333333;
      font-size: 16px;
      line-height: 1.6;
    }
    .code-box {
      margin: 24px 0;
      padding: 16px;
      background-color: #eaf3ff;
      border-radius: 8px;
      text-align: center;
      font-family: 'Courier New', Courier, monospace;
      font-size: 32px;
      font-weight: bold;
      letter-spacing: 8px;
      color: #0056b3;
    }
    .note {
      font-size: 13px;
      color: #777777;
    }
    .email-footer {
      padding: 16px 24px;
      background-color: #fafafa;
      border-top: 1px solid #eeeeee;
      text-align: center;
      font-size: 12px;
      color: #999999;
    }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="email-header">${subject}</div>

    <div class="email-body">
      <p>Hi ${firstName},</p>
      <p>Use the code below to confirm your email address.</p>

      <div class="code-box">${code}</div>

      <p class="note">
        This code expires soon. If you did not create an account,
        you can ignore this email.
      </p>
    </div>

    <div class="email-footer">
      &copy; ${new Date().getFullYear()} Social Media App. All rights reserved.
    </div>
  </div>
</body>
</html>`;