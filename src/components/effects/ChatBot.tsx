import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'bot' | 'user';
}

const quickReplies = [
  'What skills do you have?',
  'Tell me about your projects',
  'How can I contact you?',
  'What services do you offer?',
];

const botResponses: Record<string, string> = {
  'what skills do you have?': 'I specialize in Full Stack Development (React, Node.js, Python), AI/ML (TensorFlow, OpenCV), and databases (MongoDB, PostgreSQL). Check out the Skills section for details!',
  'tell me about your projects': 'I\'ve built 7+ featured projects including an AI Butterfly Classification system, EduSmart College Portal, Paper Nest question generator, and more. Scroll to the Projects section for live demos!',
  'how can i contact you?': 'You can reach me through the Contact form below, email me at hello@example.com, or connect on LinkedIn and GitHub. I\'d love to hear from you!',
  'what services do you offer?': 'I offer Web Development, Full Stack Development, AI Application Development, UI/UX Design, and Automation Solutions. Visit the Services section for details!',
};

function getBotResponse(input: string): string {
  const lower = input.toLowerCase().trim();
  for (const [key, value] of Object.entries(botResponses)) {
    if (lower.includes(key) || key.includes(lower)) return value;
  }
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
    return 'Hey there! I\'m Alex\'s portfolio assistant. Ask me about skills, projects, services, or how to get in touch!';
  }
  if (lower.includes('hire') || lower.includes('job') || lower.includes('work')) {
    return 'I\'m currently open to full-time opportunities in Full Stack and AI engineering. Check the About section or contact me directly!';
  }
  return 'Thanks for your message! For specific inquiries about skills, projects, services, or contact info, I can help. Or scroll through the portfolio for the full experience!';
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: 'Hi! I\'m Alex\'s portfolio assistant. Ask me anything about skills, projects, or how to get in touch!', sender: 'bot' },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now(), text: text.trim(), sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      const botMsg: Message = { id: Date.now() + 1, text: getBotResponse(text), sender: 'bot' };
      setMessages(prev => [...prev, botMsg]);
    }, 800);
  };

  return (
    <>
      {/* Toggle button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-[90] p-4 rounded-full bg-gradient-to-r from-primary-500 to-cyan-500 text-white shadow-lg shadow-primary-500/30 hoverable"
        aria-label="Toggle chat"
      >
        {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-[90] w-80 sm:w-96 max-h-[70vh] flex flex-col rounded-2xl bg-dark-900 border border-white/10 shadow-2xl shadow-primary-500/10 overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-gradient-to-r from-primary-500/10 to-cyan-500/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-cyan-500 flex items-center justify-center">
                  <Bot size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">Portfolio Assistant</p>
                  <p className="text-dark-400 text-xs">Ask me anything</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                    msg.sender === 'bot' ? 'bg-primary-500/20' : 'bg-cyan-500/20'
                  }`}>
                    {msg.sender === 'bot' ? <Bot size={14} className="text-primary-400" /> : <User size={14} className="text-cyan-400" />}
                  </div>
                  <div className={`px-3.5 py-2 rounded-xl text-sm max-w-[75%] ${
                    msg.sender === 'bot'
                      ? 'bg-white/5 text-dark-200'
                      : 'bg-primary-500/20 text-white'
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick replies */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2 flex flex-wrap gap-2">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => sendMessage(reply)}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-dark-300 text-xs hover:text-primary-400 hover:border-primary-500/30 transition-all"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
              className="p-3 border-t border-white/10 flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-dark-500 outline-none focus:border-primary-500/30 transition-all"
              />
              <button
                type="submit"
                className="p-2 rounded-lg bg-primary-500 text-white hover:bg-primary-400 transition-colors"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
