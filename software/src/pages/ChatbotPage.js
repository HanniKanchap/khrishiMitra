export default function ChatbotPage() {
  document.body.innerHTML = `
    <main style="padding:2rem; font-family:sans-serif;">
      <h2>Groq Chatbot</h2>
      <div id="chat" style="margin-bottom:1rem;"></div>
      <input id="input" type="text" placeholder="Ask something..." style="width:70%;" />
      <button id="send">Send</button>
    </main>
  `;

  const chatDiv = document.getElementById('chat');
  const input = document.getElementById('input');
  const sendBtn = document.getElementById('send');

  let messages = [{ role: 'system', content: 'You are a helpful assistant.' }];

  sendBtn.onclick = async () => {
    const userText = input.value.trim();
    if (!userText) return;

    messages.push({ role: 'user', content: userText });
    appendMessage('user', userText);
    input.value = '';

    try {
      const res = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages })
      });

      const data = await res.json();
      console.log('Groq response:', data); 

      if (data.error) {
        appendMessage('bot', `[Error: ${data.error}]`);
        return;
      }

      const botReply = typeof data.reply === 'string' && data.reply.trim()
        ? data.reply
        : '[No response received]';

      messages.push({ role: 'assistant', content: botReply });
      appendMessage('bot', botReply);
    } catch (err) {
      appendMessage('bot', '[Error contacting Groq backend]');
      console.error('Chat error:', err);
    }
  };

  function appendMessage(role, text) {
    const div = document.createElement('div');
    div.className = `message ${role}`;
    div.style.marginBottom = '0.5rem';
    div.textContent = `${role === 'user' ? 'You' : 'Bot'}: ${text}`;
    chatDiv.appendChild(div);
  }
}