# Telegram Bot Setup Guide for Lead Notifications

This guide walks you through setting up Telegram bot integration for receiving lead notifications from your Visible landing page.

## Step 1: Create a Telegram Bot via BotFather

1. Open Telegram and search for **@BotFather** (official Telegram bot creator)
2. Start a conversation with BotFather by clicking `/start`
3. Send the command `/newbot`
4. Follow the prompts:
   - Choose a name for your bot (e.g., "Visible Leads Bot")
   - Choose a username for your bot (must be unique and end with "bot", e.g., "visible_leads_bot")
5. **BotFather will respond with your bot token** - it looks like: `123456789:ABCdefGHIjklmnoPQRstuvWXYZ1234567890`
6. Copy and save this token securely

## Step 2: Get Your Telegram Chat ID

You have two options:

### Option A: Using @userinfobot (Easiest)
1. Search for **@userinfobot** in Telegram
2. Start a conversation with it
3. It will display your user ID (Chat ID)
4. Copy this ID (it's a number, e.g., `123456789`)

### Option B: Using Your Bot
1. Start a conversation with your newly created bot (search for its username)
2. Send any message to the bot
3. Visit this URL in your browser (replace `TOKEN` with your bot token):
   ```
   https://api.telegram.org/botTOKEN/getUpdates
   ```
4. Look for the `"id"` field under `"chat"` in the JSON response
5. Copy this ID

## Step 3: Add Environment Variables

1. Open `.env.local` in your project root (create it if it doesn't exist)
2. Add these two lines:
   ```
   TELEGRAM_BOT_TOKEN=your_bot_token_here
   TELEGRAM_CHAT_ID=your_chat_id_here
   ```
3. Replace `your_bot_token_here` with the token from Step 1
4. Replace `your_chat_id_here` with the Chat ID from Step 2
5. Save the file

**Example:**
```
TELEGRAM_BOT_TOKEN=123456789:ABCdefGHIjklmnoPQRstuvWXYZ1234567890
TELEGRAM_CHAT_ID=987654321
```

## Step 4: Restart Your Development Server

1. Stop your Next.js dev server (Ctrl+C)
2. Run `npm run dev` again
3. The environment variables will now be loaded

## Step 5: Test the Integration

1. Visit your landing page at `http://localhost:3000`
2. Scroll to the audit form and submit a lead
3. Check your Telegram chat - you should receive a message with the lead details

## Troubleshooting

- **No message received?** Check that your bot token and chat ID are correct in `.env.local`
- **"Invalid bot token" error?** Verify the token from BotFather is copied exactly
- **Still not working?** Check your browser console and server logs for error messages
- **Bot not responding?** Make sure you've started a conversation with your bot first

## Security Notes

- **Never commit `.env.local` to version control** - it contains sensitive credentials
- Keep your bot token and chat ID private
- The bot can only send messages to chats that have initiated contact with it
- If your token is compromised, create a new bot via BotFather

## How It Works

When a user submits a lead on your landing page:
1. The form sends their name, email, and message to `/api/lead`
2. The API route formats the data and sends it to Telegram's API
3. You receive a notification in your Telegram chat with all lead details
4. The user sees a success message and the form resets

No data is stored locally - everything goes directly to Telegram.
