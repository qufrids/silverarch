import { Resend } from "resend";

// Lazily instantiated so the missing key doesn't crash the module at build time
function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

const SUPPORT_EMAIL = "support@silverarch.llc";
const FROM_EMAIL = "SilverArch <noreply@silverarch.llc>";

export interface LeadEmailData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service_interest?: string;
  budget_range?: string;
  message: string;
  source: string;
}

/** Notify the team whenever a new lead submits the contact form */
export async function sendLeadNotification(lead: LeadEmailData) {
  const rows = [
    ["Name", lead.name],
    ["Email", lead.email],
    lead.phone ? ["Phone", lead.phone] : null,
    lead.company ? ["Company", lead.company] : null,
    lead.service_interest ? ["Service Interest", lead.service_interest] : null,
    lead.budget_range ? ["Budget Range", lead.budget_range] : null,
    ["Source", lead.source],
  ].filter(Boolean) as [string, string][];

  const tableRows = rows
    .map(
      ([label, value]) => `
      <tr>
        <td style="padding:10px 16px;background:#1a1a2e;color:#9ca3af;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;white-space:nowrap;width:160px;">${label}</td>
        <td style="padding:10px 16px;background:#111116;color:#e5e7eb;font-size:14px;">${value}</td>
      </tr>`
    )
    .join("");

  const resend = getResend();
  if (!resend) return;

  await resend.emails.send({
    from: FROM_EMAIL,
    to: [SUPPORT_EMAIL],
    subject: `New enquiry from ${lead.name}${lead.company ? ` — ${lead.company}` : ""}`,
    html: `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#0b0b0f;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0b0b0f;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#7c3aed,#2563eb);padding:32px 40px;border-radius:12px 12px 0 0;">
            <p style="margin:0;font-size:12px;color:#c4b5fd;text-transform:uppercase;letter-spacing:0.1em;">SilverArch</p>
            <h1 style="margin:8px 0 0;font-size:22px;font-weight:700;color:#ffffff;">New Project Enquiry</h1>
          </td>
        </tr>

        <!-- Contact details -->
        <tr>
          <td style="background:#111116;padding:32px 40px;">
            <p style="margin:0 0 20px;font-size:14px;color:#9ca3af;">
              A new message was submitted via the website contact form.
            </p>
            <table width="100%" cellpadding="0" cellspacing="0" style="border-radius:8px;overflow:hidden;border:1px solid #1f1f25;">
              ${tableRows}
            </table>
          </td>
        </tr>

        <!-- Message -->
        <tr>
          <td style="background:#111116;padding:0 40px 32px;">
            <p style="margin:0 0 10px;font-size:12px;color:#9ca3af;text-transform:uppercase;letter-spacing:0.05em;font-weight:600;">Message</p>
            <div style="background:#1a1a2e;border:1px solid #1f1f25;border-radius:8px;padding:16px 20px;font-size:14px;color:#e5e7eb;line-height:1.7;white-space:pre-wrap;">${lead.message}</div>
          </td>
        </tr>

        <!-- CTA -->
        <tr>
          <td style="background:#111116;padding:0 40px 32px;">
            <a href="mailto:${lead.email}"
               style="display:inline-block;background:linear-gradient(135deg,#7c3aed,#2563eb);color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;padding:12px 28px;border-radius:8px;">
              Reply to ${lead.name}
            </a>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#0d0d14;padding:20px 40px;border-radius:0 0 12px 12px;border-top:1px solid #1f1f25;">
            <p style="margin:0;font-size:12px;color:#4b5563;">
              This notification was sent by SilverArch · <a href="https://silverarch.vercel.app/admin/leads" style="color:#7c3aed;text-decoration:none;">View in Admin</a>
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`,
  });
}

/** Send an auto-confirmation to the customer so they know their message arrived */
export async function sendLeadConfirmation(lead: LeadEmailData) {
  const resend = getResend();
  if (!resend) return;

  await resend.emails.send({
    from: FROM_EMAIL,
    to: [lead.email],
    replyTo: SUPPORT_EMAIL,
    subject: `We received your message — SilverArch`,
    html: `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#0b0b0f;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0b0b0f;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#7c3aed,#2563eb);padding:32px 40px;border-radius:12px 12px 0 0;">
            <p style="margin:0;font-size:12px;color:#c4b5fd;text-transform:uppercase;letter-spacing:0.1em;">SilverArch</p>
            <h1 style="margin:8px 0 0;font-size:22px;font-weight:700;color:#ffffff;">We got your message</h1>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="background:#111116;padding:32px 40px;">
            <p style="margin:0 0 16px;font-size:15px;color:#e5e7eb;line-height:1.7;">
              Hi ${lead.name},
            </p>
            <p style="margin:0 0 16px;font-size:15px;color:#9ca3af;line-height:1.7;">
              Thank you for reaching out to SilverArch. We&apos;ve received your enquiry and a member of our team will be in touch within <strong style="color:#e5e7eb;">24 hours</strong>.
            </p>
            <p style="margin:0 0 32px;font-size:15px;color:#9ca3af;line-height:1.7;">
              In the meantime, feel free to reply to this email if you have any further details to add.
            </p>

            <div style="background:#1a1a2e;border:1px solid #1f1f25;border-radius:8px;padding:20px;margin-bottom:32px;">
              <p style="margin:0 0 8px;font-size:12px;color:#9ca3af;text-transform:uppercase;letter-spacing:0.05em;font-weight:600;">Your message</p>
              <p style="margin:0;font-size:14px;color:#e5e7eb;line-height:1.7;white-space:pre-wrap;">${lead.message}</p>
            </div>

            <a href="https://silverarch.vercel.app/services"
               style="display:inline-block;background:linear-gradient(135deg,#7c3aed,#2563eb);color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;padding:12px 28px;border-radius:8px;">
              Explore Our Services
            </a>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#0d0d14;padding:20px 40px;border-radius:0 0 12px 12px;border-top:1px solid #1f1f25;">
            <p style="margin:0;font-size:12px;color:#4b5563;">
              SilverArch · <a href="mailto:support@silverarch.llc" style="color:#7c3aed;text-decoration:none;">support@silverarch.llc</a>
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`,
  });
}
