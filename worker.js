function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Endpoint for form submissions
    if (url.pathname === '/api/send' && request.method === 'POST') {
      try {
        const data = await request.json();
        const { name, email, phone, service, message } = data;

        if (!name || !phone) {
          return new Response(
            JSON.stringify({ error: 'Name and phone are required' }),
            { status: 400, headers: { 'Content-Type': 'application/json' } }
          );
        }

        const botToken = env.TELEGRAM_BOT_TOKEN;
        const chatId = env.TELEGRAM_CHAT_ID || '-1003984392849';

        if (!botToken || !chatId) {
          console.error('Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID');
          return new Response(
            JSON.stringify({
              error: 'Server configuration error',
              missingToken: !botToken,
              missingChatId: !chatId,
              availableKeys: Object.keys(env || {})
            }),
            { status: 500, headers: { 'Content-Type': 'application/json' } }
          );
        }

        const safeName = escapeHtml(name);
        const safeEmail = escapeHtml(email || 'Not provided');
        const safePhone = escapeHtml(phone);
        const safeService = escapeHtml(service || 'Not selected');
        const safeMessage = escapeHtml(message || 'No message provided');

        const text = `
🔥 <b>New Lead from SofaGlow!</b>

👤 <b>Name:</b> ${safeName}
📧 <b>Email:</b> ${safeEmail}
📞 <b>Phone:</b> ${safePhone}
🧽 <b>Service:</b> ${safeService}
💬 <b>Message:</b> ${safeMessage}
        `.trim();

        const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
        const tgResponse = await fetch(telegramUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: text,
            parse_mode: 'HTML'
          })
        });

        if (!tgResponse.ok) {
          const errText = await tgResponse.text();
          console.error('Telegram API error:', errText);
          return new Response(
            JSON.stringify({ error: 'Failed to send notification' }),
            { status: 502, headers: { 'Content-Type': 'application/json' } }
          );
        }

        return new Response(
          JSON.stringify({ success: true }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      } catch (err) {
        console.error('Request handling error:', err);
        return new Response(
          JSON.stringify({ error: 'Invalid request' }),
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }
    }

    // Serve static assets for all other routes
    return env.ASSETS.fetch(request);
  }
};
