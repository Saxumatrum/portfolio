import tls from "node:tls";
import { randomUUID } from "node:crypto";

// Minimal Gmail SMTP sender (implicit TLS, port 465, AUTH PLAIN). Written without a library because npm installs
// fail on this machine. Login: adjetei@adjetei.com with a Google app password in GMAIL_APP_PASSWORD (Vercel, sensitive).
const LOGIN = "adjetei@adjetei.com";

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();
const encodeHeader = (s: string) => `=?UTF-8?B?${Buffer.from(oneLine(s)).toString("base64")}?=`;

export async function sendMail(m: { from: string; fromName: string; to: string; replyTo?: string; subject: string; text: string }) {
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!pass) throw new Error("GMAIL_APP_PASSWORD is not set");

  const body = Buffer.from(m.text.replace(/\r?\n/g, "\r\n")).toString("base64").replace(/.{76}/g, "$&\r\n");
  const message = [
    `From: ${encodeHeader(m.fromName)} <${m.from}>`,
    `To: <${m.to}>`,
    ...(m.replyTo ? [`Reply-To: <${oneLine(m.replyTo)}>`] : []),
    `Subject: ${encodeHeader(m.subject)}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${randomUUID()}@adjetei.com>`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    body,
  ].join("\r\n");

  const socket = tls.connect({ host: "smtp.gmail.com", port: 465, servername: "smtp.gmail.com" });
  socket.setTimeout(20_000, () => socket.destroy(new Error("SMTP timeout")));
  let buf = "";
  const waiters: ((line: string) => void)[] = [];
  const failures: ((e: Error) => void)[] = [];
  socket.on("data", (d) => {
    buf += d.toString("utf8");
    // A reply is complete at a line "NNN text" (a dash after the code means more lines follow).
    let m2: RegExpMatchArray | null;
    while ((m2 = buf.match(/^(?:\d{3}-[^\r\n]*\r\n)*(\d{3}) [^\r\n]*\r\n/))) {
      buf = buf.slice(m2[0].length);
      waiters.shift()?.(m2[0]);
    }
  });
  socket.on("error", (e) => failures.forEach((f) => f(e)));
  const reply = () =>
    new Promise<string>((resolve, reject) => {
      waiters.push(resolve);
      failures.push(reject);
    });
  const step = async (cmd: string | null, ok: number) => {
    if (cmd !== null) socket.write(cmd + "\r\n");
    const r = await reply();
    if (Number(r.slice(0, 3)) !== ok) throw new Error(`SMTP ${cmd?.split(" ")[0] ?? "greeting"}: ${r.trim().slice(0, 200)}`);
  };

  try {
    await step(null, 220);
    await step("EHLO adjetei.com", 250);
    await step("AUTH PLAIN " + Buffer.from(`\0${LOGIN}\0${pass}`).toString("base64"), 235);
    await step(`MAIL FROM:<${m.from}>`, 250);
    await step(`RCPT TO:<${m.to}>`, 250);
    await step("DATA", 354);
    await step(message + "\r\n.", 250); // body is base64, so no line can be a lone "."
    socket.write("QUIT\r\n");
  } finally {
    socket.end();
  }
}
