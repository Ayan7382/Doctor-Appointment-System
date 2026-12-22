// Sends an email via nodemailer when SMTP_* env vars are configured.
// Falls back to logging the message to the console, so the password-reset
// flow is fully testable locally without setting up a real mail server.
const nodemailer = require("nodemailer");

const isSmtpConfigured = () =>
  Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

let transporter = null;
const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  return transporter;
};

const sendEmail = async ({ to, subject, text, html }) => {
  if (!isSmtpConfigured()) {
    // Dev fallback: no SMTP configured, so just print it to the server console.
    console.log("\n===== EMAIL (SMTP not configured, printed instead) =====");
    console.log(`To: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log(text);
    console.log("==========================================================\n");
    return { delivered: false, mode: "console" };
  }

  await getTransporter().sendMail({
    from: process.env.SMTP_FROM || `"Nuvica" <no-reply@nuvica.med>`,
    to,
    subject,
    text,
    html,
  });

  return { delivered: true, mode: "smtp" };
};

module.exports = sendEmail;
