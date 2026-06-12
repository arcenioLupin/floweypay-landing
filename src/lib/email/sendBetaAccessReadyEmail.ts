import nodemailer from "nodemailer";
import { betaAccessReadyTemplate } from "./templates/betaAccessReady";

type SendBetaAccessReadyEmailParams = {
  to: string;
  name: string;
};

export async function sendBetaAccessReadyEmail({
  to,
  name,
}: SendBetaAccessReadyEmailParams) {
  const appUrl = process.env.FLOWEYPAY_APP_URL;

  if (!appUrl) {
    throw new Error("FLOWEYPAY_APP_URL is not configured");
  }

  const html = betaAccessReadyTemplate({
    name,
    appUrl,
  });

  if (process.env.EMAIL_MODE === "console") {
    console.log("[Beta Access Ready Email]", {
      to,
      subject: "Tu acceso a FloweyPay está listo",
      appUrl,
    });

    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.ZOHO_SMTP_HOST,
    port: Number(process.env.ZOHO_SMTP_PORT),
    secure: process.env.ZOHO_SMTP_SECURE === "true",
    auth: {
      user: process.env.ZOHO_SMTP_USER,
      pass: process.env.ZOHO_SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"${process.env.ZOHO_FROM_NAME}" <${process.env.ZOHO_FROM_EMAIL}>`,
    to,
    subject: "Tu acceso a FloweyPay está listo",
    html,
  });
}