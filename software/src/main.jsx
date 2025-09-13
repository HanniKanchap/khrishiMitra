import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ChatbotPage from './pages/ChatbotPage.js';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

const route = window.location.pathname;

if (route === '/chatbot') {
  ChatbotPage();
} else {
  document.body.innerHTML = `
    <main style="padding:2rem; font-family:sans-serif;">
      <h1>Welcome to KhrishiMitra</h1>
      <p>This is your smart dashboard. Navigate to <a href="/chatbot">/chatbot</a> to try the Groq-powered assistant.</p>
    </main>
  `;
}