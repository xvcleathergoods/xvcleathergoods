import nodemailer from "nodemailer";

const DEFAULT_GMAIL = "xvcleathergoods@gmail.com";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const runtime = "nodejs";

function readField(value, maximumLength) {
  return typeof value === "string" ? value.trim().slice(0, maximumLength) : "";
}

export async function POST(request) {
  const origin = request.headers.get("origin");
  const requestOrigin = new URL(request.url).origin;

  if (!origin || origin !== requestOrigin) {
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Quietly ignore automated submissions that fill the visually hidden field.
  if (readField(body.website, 200)) {
    return Response.json({ ok: true });
  }

  const inquiry = {
    name: readField(body.name, 100),
    organization: readField(body.organization, 120),
    email: readField(body.email, 254),
    phone: readField(body.phone, 40),
    project: readField(body.project, 1200),
    quantity: readField(body.quantity, 80),
    details: readField(body.details, 2400),
  };

  if (!inquiry.name || !inquiry.project || !EMAIL_PATTERN.test(inquiry.email)) {
    return Response.json(
      { error: "Please provide your name, a valid email, and project details." },
      { status: 400 }
    );
  }

  const gmailUser = process.env.GMAIL_USER || DEFAULT_GMAIL;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
  const recipient = process.env.XVC_INQUIRY_TO || DEFAULT_GMAIL;

  if (!gmailAppPassword) {
    console.error("Gmail inquiry delivery is not configured.");
    return Response.json({ error: "Email delivery is not configured." }, { status: 503 });
  }

  const text = [
    "New website enquiry for XVC Leather Goods",
    "",
    `Name: ${inquiry.name}`,
    `Organization: ${inquiry.organization || "Not provided"}`,
    `Email: ${inquiry.email}`,
    `Phone: ${inquiry.phone || "Not provided"}`,
    `Product or design: ${inquiry.project}`,
    `Estimated quantity: ${inquiry.quantity || "Not provided"}`,
    `Additional details: ${inquiry.details || "Not provided"}`,
  ].join("\n");

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
      connectionTimeout: 15000,
      greetingTimeout: 15000,
      socketTimeout: 20000,
    });

    await transporter.sendMail({
      from: `XVC Leather Goods <${gmailUser}>`,
      to: recipient,
      replyTo: inquiry.email,
      subject: "New website enquiry for XVC Leather Goods",
      text,
    });

    return Response.json({ ok: true });
  } catch (error) {
    const code = typeof error?.code === "string" ? error.code : "unknown";
    console.error(`Gmail could not send an inquiry email (${code}).`);
    return Response.json({ error: "Email delivery failed." }, { status: 502 });
  }
}
