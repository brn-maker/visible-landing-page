import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const lead = await req.json();
  
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  // Validate environment variables
  if (!botToken || !chatId) {
    console.error('Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID');
    // Still return success to user to avoid blocking the form
    return NextResponse.json({ success: true });
  }

  try {
    const timestamp = new Date().toISOString();
    const message = `New Lead:\nName: ${lead.name}\nEmail: ${lead.email}\nMessage: ${lead.message}\nTimestamp: ${timestamp}`;

    const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
    const response = await fetch(telegramUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
      }),
    });

    if (!response.ok) {
      console.error('Telegram API error:', await response.text());
      // Still return success to user to avoid blocking the form
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Failed to send Telegram message:', err);
    // Still return success to user to avoid blocking the form
    return NextResponse.json({ success: true });
  }
}