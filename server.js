import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// SMTP Transporter Configuration
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Verify SMTP connection on startup
transporter.verify((error, success) => {
  if (error) {
    console.error('❌ SMTP connection failed:', error.message);
  } else {
    console.log('✅ SMTP server is ready to send emails');
  }
});

// Quote submission endpoint
app.post('/api/quote', async (req, res) => {
  try {
    const { name, phone, email, businessType, goal, currentLink, features, deadline, budget, details } = req.body;

    // Validate required fields
    if (!name || !phone) {
      return res.status(400).json({ error: 'Name and phone are required' });
    }

    // Format features list
    const featuresList = features && features.length > 0 
      ? features.join(', ') 
      : 'None specified';

    // Create email content
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #D4AF37; border-bottom: 2px solid #D4AF37; padding-bottom: 10px;">
          🎯 New Quote Request
        </h1>
        
        <h2 style="color: #333; margin-top: 20px;">Contact Information</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold; width: 140px;">Name:</td>
            <td style="padding: 8px; border-bottom: 1px solid #eee;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Phone:</td>
            <td style="padding: 8px; border-bottom: 1px solid #eee;"><a href="tel:${phone}">${phone}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Email:</td>
            <td style="padding: 8px; border-bottom: 1px solid #eee;">${email || 'Not provided'}</td>
          </tr>
        </table>

        <h2 style="color: #333; margin-top: 20px;">Business Details</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold; width: 140px;">Business Type:</td>
            <td style="padding: 8px; border-bottom: 1px solid #eee;">${businessType || 'Not specified'}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Primary Goal:</td>
            <td style="padding: 8px; border-bottom: 1px solid #eee;">${goal || 'Not specified'}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Current Link:</td>
            <td style="padding: 8px; border-bottom: 1px solid #eee;">${currentLink || 'None yet'}</td>
          </tr>
        </table>

        <h2 style="color: #333; margin-top: 20px;">Project Requirements</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold; width: 140px;">Features:</td>
            <td style="padding: 8px; border-bottom: 1px solid #eee;">${featuresList}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Deadline:</td>
            <td style="padding: 8px; border-bottom: 1px solid #eee;">${deadline || 'Flexible'}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Budget:</td>
            <td style="padding: 8px; border-bottom: 1px solid #eee;">${budget || 'Not specified'}</td>
          </tr>
        </table>

        ${details ? `
        <h2 style="color: #333; margin-top: 20px;">Additional Details</h2>
        <p style="background: #f5f5f5; padding: 15px; border-radius: 8px; white-space: pre-wrap;">${details}</p>
        ` : ''}

        <hr style="margin-top: 30px; border: none; border-top: 1px solid #eee;">
        <p style="color: #888; font-size: 12px;">
          Submitted on ${new Date().toLocaleString()}
        </p>
      </div>
    `;

    const emailText = `
New Quote Request
=================

Contact Information:
- Name: ${name}
- Phone: ${phone}
- Email: ${email || 'Not provided'}

Business Details:
- Business Type: ${businessType || 'Not specified'}
- Primary Goal: ${goal || 'Not specified'}
- Current Link: ${currentLink || 'None yet'}

Project Requirements:
- Features: ${featuresList}
- Deadline: ${deadline || 'Flexible'}
- Budget: ${budget || 'Not specified'}

Additional Details:
${details || 'None'}

Submitted on ${new Date().toLocaleString()}
    `;

    // Send email
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.QUOTE_EMAIL_TO,
      replyTo: email || undefined,
      subject: `🎯 New Quote Request from ${name} - ${businessType || 'Website Project'}`,
      text: emailText,
      html: emailHtml,
    });

    console.log(`✅ Quote email sent for ${name} (${phone})`);
    res.json({ success: true, message: 'Quote request submitted successfully' });

  } catch (error) {
    console.error('❌ Error sending quote email:', error);
    res.status(500).json({ error: 'Failed to send quote request. Please try again.' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Root route - helpful info
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>Service Hub API</title></head>
      <body style="font-family: sans-serif; max-width: 600px; margin: 50px auto; padding: 20px;">
        <h1>🚀 Service Hub API Server</h1>
        <p>This is the backend API server. The frontend is at:</p>
        <p><a href="http://localhost:3000" style="color: #D4AF37; font-size: 24px;">http://localhost:3000</a></p>
        <hr>
        <h3>Available Endpoints:</h3>
        <ul>
          <li><code>POST /api/quote</code> - Submit quote request</li>
          <li><code>GET /api/health</code> - Health check</li>
        </ul>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
