import nodemailer from 'nodemailer';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    const { name, email, projectType, budget, description } = req.body || {};
    const trimmedName = String(name || '').trim();
    const trimmedEmail = String(email || '').trim();
    const trimmedDesc = String(description || '').trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !emailOk || !trimmedDesc) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid name, email address, and project description.',
      });
    }

    const host = process.env.SMTP_HOST || 'smtp.gmail.com';
    const port = Number(process.env.SMTP_PORT || 465);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (!user || !pass) {
      return res.status(500).json({ success: false, error: 'Server mail configuration missing.' });
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"Portfolio Inquiry" <${user}>`,
      to: user,
      replyTo: trimmedEmail,
      subject: `Portfolio Inquiry: ${projectType || 'Project'} (${budget || 'Not specified'}) — ${trimmedName}`,
      text: [
        `New Project Inquiry from ${trimmedName}`,
        `Email: ${trimmedEmail}`,
        `Project Type: ${projectType || 'Not specified'}`,
        `Budget Range: ${budget || 'Not specified'}`,
        '',
        'Project Description:',
        trimmedDesc,
      ].join('\n'),
      html: `
        <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 2px solid #111111; border-radius: 12px; overflow: hidden; background: #FFFDF7;">
          <div style="background: #FFD400; padding: 18px 24px; border-bottom: 2px solid #111111;">
            <h2 style="margin: 0; color: #111111; font-size: 20px;">New Portfolio Project Inquiry</h2>
          </div>
          <div style="padding: 24px; color: #111111;">
            <p style="margin: 0 0 12px;"><strong>Name:</strong> ${escapeHtml(trimmedName)}</p>
            <p style="margin: 0 0 12px;"><strong>Email:</strong> ${escapeHtml(trimmedEmail)}</p>
            <p style="margin: 0 0 12px;"><strong>Project Type:</strong> ${escapeHtml(projectType || 'Not specified')}</p>
            <p style="margin: 0 0 16px;"><strong>Budget Range:</strong> ${escapeHtml(budget || 'Not specified')}</p>
            <div style="background: #FAF5E4; border: 2px solid #111111; border-radius: 8px; padding: 16px;">
              <p style="margin: 0 0 6px; font-weight: 700;">Project Description</p>
              <p style="margin: 0; white-space: pre-wrap; line-height: 1.5;">${escapeHtml(trimmedDesc)}</p>
            </div>
          </div>
        </div>
      `,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Mail send error:', err?.message || err);
    return res.status(500).json({
      success: false,
      error: 'Unable to send email at the moment. Please try again or email directly.',
    });
  }
}
