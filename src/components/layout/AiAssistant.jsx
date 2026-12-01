import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { useUi } from '../../app/UiContext';

const QUICK_PROMPTS = ['Track my order', 'Delivery slots', 'Coupon offers', 'Fish pre-booking'];

const RULES = [
  {
    keywords: ['track', 'order', 'status'],
    answer: 'You can track any order from the Orders page. Live steps are: confirmed → packing → out for delivery → delivered.',
  },
  {
    keywords: ['delivery', 'slot', 'pincode', 'same day'],
    answer: 'Same-day slots are 07:00–11:00, 12:00–15:00 and 17:00–20:30 for serviceable pincodes. Check your pincode at checkout.',
  },
  {
    keywords: ['coupon', 'offer', 'discount', 'promo'],
    answer: 'Try FIRST50 for ₹50 off above ₹299 or FRESH10 for 10% off above ₹599. Coupons are applied in the cart and checkout.',
  },
  {
    keywords: ['fish', 'pre-book', 'seafood', 'vanjaram'],
    answer: 'Fish and seafood are pre-booked before 6 PM for next-morning delivery. Cutting styles such as steaks and fillets are available on the product page.',
  },
  {
    keywords: ['fresh', 'hygiene', 'quality', 'fssai'],
    answer: 'Every order is cut on order in a clean processing area, packed in food-grade material and transported in insulated cold-chain boxes.',
  },
  {
    keywords: ['rider', 'delivery partner', 'join'],
    answer: 'Delivery partners can apply from the Rider Join Us page with city, pincode, bike details and KYC documents.',
  },
];

function answerFor(message) {
  const text = message.toLowerCase();
  const match = RULES.find((rule) => rule.keywords.some((keyword) => text.includes(keyword)));
  return match?.answer || 'I can help with orders, delivery slots, coupons, fish pre-booking and our freshness standards. Try one of the suggestions below.';
}

export default function AiAssistant() {
  const { assistantOpen, setAssistantOpen } = useUi();
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! I am the Elite Nonveg assistant. Ask me about orders, freshness, delivery or offers.' },
  ]);
  const [draft, setDraft] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, assistantOpen]);

  const send = (text) => {
    const message = text.trim();
    if (!message) return;
    setMessages((current) => [...current, { role: 'user', text: message }, { role: 'bot', text: answerFor(message) }]);
    setDraft('');
  };

  return (
    <>
      <button className="sf-ai-fab" onClick={() => setAssistantOpen(!assistantOpen)} aria-label="Open AI assistant">
        {assistantOpen ? <X size={21} /> : <Sparkles size={21} />}
        {!assistantOpen && <span className="sf-ai-pulse" />}
      </button>

      {assistantOpen && (
        <div className="sf-ai-panel">
          <div className="sf-ai-head">
            <span className="sf-ai-avatar"><Bot size={19} /></span>
            <div>
              <b>Elite Assistant</b>
              <small><span className="dot" /> Demo · answers are local</small>
            </div>
            <button className="icon-btn" onClick={() => setAssistantOpen(false)} aria-label="Close assistant"><X size={16} /></button>
          </div>
          <div className="sf-ai-messages">
            {messages.map((message, index) => (
              <div key={index} className={`sf-ai-message ${message.role}`}>{message.text}</div>
            ))}
            <div ref={endRef} />
          </div>
          <div className="sf-ai-quick">
            {QUICK_PROMPTS.map((prompt) => (
              <button key={prompt} onClick={() => send(prompt)}>{prompt}</button>
            ))}
          </div>
          <form
            className="sf-ai-input"
            onSubmit={(event) => {
              event.preventDefault();
              send(draft);
            }}
          >
            <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Type your question…" />
            <button type="submit" aria-label="Send"><Send size={16} /></button>
          </form>
        </div>
      )}
    </>
  );
}
