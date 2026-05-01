import nodemailer from "nodemailer";

export async function sendMail(input: {
  to: string;
  subject: string;
  html: string;
  text?: string;
}) {
  const config = useRuntimeConfig();

  const host = config.SMTP_HOST;
  const port = Number(config.SMTP_PORT ?? 0);
  const secure =
    config.SMTP_SECURE === true ||
    config.SMTP_SECURE === "true" ||
    config.SMTP_SECURE === "1";
  const user = config.SMTP_USER;
  const pass = config.SMTP_PASS;
  const from = config.EMAIL_FROM || config.ADMIN_EMAIL || "no-reply@localhost";

  if (!host || !port || !user || !pass) {
    throw createError({
      statusCode: 500,
      statusMessage: "SMTP is not configured",
    });
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from,
    to: input.to,
    subject: input.subject,
    html: input.html,
    text: input.text,
  });
}

