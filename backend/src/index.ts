import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory OTP storage for demo/dev
interface OtpRecord {
  code: string;
  phoneOrEmail: string;
  channel: string;
  expiresAt: number;
  attempts: number;
}

const otpStore = new Map<string, OtpRecord>();

// Health Check
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'online',
    platform: 'Otply Mobile Gateway API',
    timestamp: new Date().toISOString(),
    message: 'Backend server is running smoothly! 🚀',
  });
});

// Platform Stats
app.get('/api/stats', (_req: Request, res: Response) => {
  res.json({
    totalSent: '1,428,950',
    deliveryRate: '99.85%',
    avgDeliveryTime: '1.2s',
    activeChannels: ['WhatsApp', 'SMS', 'Email', 'Voice'],
  });
});

// Send OTP Endpoint
app.post('/api/otp/send', (req: Request, res: Response) => {
  const { recipient, channel = 'whatsapp' } = req.body;

  if (!recipient || typeof recipient !== 'string') {
    return res.status(400).json({ success: false, error: 'Recipient phone or email is required' });
  }

  // Generate 6-digit OTP
  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes

  otpStore.set(recipient.trim(), {
    code: otpCode,
    phoneOrEmail: recipient.trim(),
    channel,
    expiresAt,
    attempts: 0,
  });

  console.log(`[OTP Generated] For ${recipient} (${channel}): ${otpCode}`);

  return res.json({
    success: true,
    message: `OTP sent successfully via ${channel.toUpperCase()}`,
    recipient: recipient.trim(),
    channel,
    expiresInSeconds: 300,
    // Included for smooth development/testing in mobile app
    demoCode: otpCode,
  });
});

// Verify OTP Endpoint
app.post('/api/otp/verify', (req: Request, res: Response) => {
  const { recipient, code } = req.body;

  if (!recipient || !code) {
    return res.status(400).json({ success: false, error: 'Recipient and code are required' });
  }

  const record = otpStore.get(recipient.trim());

  if (!record) {
    return res.status(400).json({ success: false, error: 'No OTP requested for this recipient or OTP expired' });
  }

  if (Date.now() > record.expiresAt) {
    otpStore.delete(recipient.trim());
    return res.status(400).json({ success: false, error: 'OTP has expired. Please request a new one.' });
  }

  if (record.code !== code.trim()) {
    record.attempts += 1;
    if (record.attempts >= 5) {
      otpStore.delete(recipient.trim());
      return res.status(400).json({ success: false, error: 'Too many invalid attempts. Please request a new OTP.' });
    }
    return res.status(400).json({ success: false, error: 'Invalid OTP code. Please try again.' });
  }

  // Success!
  otpStore.delete(recipient.trim());
  return res.json({
    success: true,
    message: 'OTP verified successfully! Welcome to Otply 🎉',
    verifiedAt: new Date().toISOString(),
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Otply Backend server is running at: http://localhost:${PORT}`);
});
