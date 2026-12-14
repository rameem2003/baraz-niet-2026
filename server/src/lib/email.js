const nodemailer = require("nodemailer");

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.NODE_MAILER_EMAIL,
    pass: process.env.NODE_MAILER_PASS,
  },
});

const sendVerificationEmail = async (to, subject, url) => {
  try {
    const info = await transporter.sendMail({
      from: '"Example Team" <team@example.com>', // sender address
      to, // list of recipients
      subject, // subject line

      html: `
      
      
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verify Your Email</title>
</head>
<body style="margin:0; padding:0; background:#f4f6f8;
             font-family:Arial,sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0"
         style="padding:40px 15px;">
    <tr>
      <td align="center">

        <table width="100%" cellpadding="0" cellspacing="0"
               style="max-width:560px; background:#ffffff;
                      border-radius:12px;">

          <tr>
            <td align="center" style="padding:35px 25px 15px;">
              <h2 style="margin:0; color:#2563eb;">
              BARAZ
              </h2>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:20px 30px;">
              <h1 style="font-size:26px; color:#1f2937;">
                Verify Your Email Address
              </h1>

              <p style="font-size:15px; line-height:1.7;
                        color:#6b7280;">
                Hi ${to}, thanks for creating an account!
                Please verify your email address to activate
                your account.
              </p>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:20px 30px 30px;">
              <a href="{{verification_link}}"
                 style="display:inline-block;
                        background:#2563eb;
                        color:#ffffff;
                        text-decoration:none;
                        padding:15px 30px;
                        border-radius:8px;
                        font-size:15px;
                        font-weight:bold;">
                Verify Email Address
              </a>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:0 30px 25px;">
              <p style="font-size:13px; color:#9ca3af;">
                This link expires in 24 hours.
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:20px 30px;
                       border-top:1px solid #eeeeee;">
              <p style="font-size:13px; color:#6b7280;">
                If the button doesn't work, copy this link:
              </p>

              <a href="{{verification_link}}"
                 style="font-size:12px; color:#2563eb;
                        word-break:break-all;">
               ${url}
              </a>

              <p style="font-size:13px; color:#6b7280;
                        margin-top:20px;">
                If you didn't create an account, simply
                ignore this email.
              </p>
            </td>
          </tr>

          <tr>
            <td align="center"
                style="background:#f9fafb; padding:20px;
                       border-radius:0 0 12px 12px;">
              <p style="font-size:12px; color:#9ca3af;">
                © 2026 YOUR BRAND. All rights reserved.
              </p>
              <p style="font-size:12px; color:#9ca3af;">
                Contact: support@yourdomain.com
              </p>
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>

      `, // HTML body
    });

    console.log("Message sent: %s", info.messageId);
    // Preview URL is only available when using an Ethereal test account
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch (err) {
    console.error("Error while sending mail:", err);
  }
};

module.exports = { sendVerificationEmail };
