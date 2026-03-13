export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { command } = req.body;
  
  // Your bot credentials from the environment
  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '8602193426:AAE0FfKnseCw7PVw_n8nZwhYfNITH-y2fHc';
  const CHAT_ID = process.env.TELEGRAM_CHAT_ID || '6674899846';
  
  try {
    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: command,
        parse_mode: 'HTML'
      })
    });
    
    const data = await response.json();
    
    if (data.ok) {
      res.status(200).json({ success: true, message: 'Command sent to bot' });
    } else {
      res.status(500).json({ success: false, error: data.description });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}
