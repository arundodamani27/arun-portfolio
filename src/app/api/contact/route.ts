import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    console.log("EMAIL:", process.env.EMAIL);
    console.log("PASSWORD EXISTS:", !!process.env.EMAIL_PASSWORD);

    const data = await req.json();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    const info = await transporter.sendMail({
      from: process.env.EMAIL,
        to: "arundodamani27@gmail.com",
      replyTo: data.email,
      subject: data.subject || "Portfolio Contact",
      text: `
Name: ${data.name}
Email: ${data.email}

${data.message}
`,
    });

    console.log("Mail sent:", info.messageId);

    return Response.json({ success: true });
  } catch (error) {
    console.error(error);
    return Response.json({ success: false }, { status: 500 });
  }
}