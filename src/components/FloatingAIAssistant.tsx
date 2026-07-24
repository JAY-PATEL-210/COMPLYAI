import React, { useState } from 'react';
import { Sparkles, MessageSquare, X, Send, Bot, User, CornerDownLeft, ShieldCheck } from 'lucide-react';
import { PolicyNotice } from '../types';
import { generateDynamicAdvisorResponse } from '../utils/dynamicAnswer';

interface FloatingAIAssistantProps {
  policies: PolicyNotice[];
}

export const FloatingAIAssistant: React.FC<FloatingAIAssistantProps> = ({ policies }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; time: string }>>([
    { sender: 'ai', text: 'Hello! I am your AI Compliance Officer. Ask me any question about GST, Labour laws, Data Privacy, or your internal policies.', time: 'Just now' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { sender: 'user', text: userMsg, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setIsTyping(true);

    setTimeout(() => {
      const dynamic = generateDynamicAdvisorResponse(userMsg, policies[0]);
      setMessages(prev => [...prev, { sender: 'ai', text: dynamic.reply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans print:hidden">
      {/* Expanded Chat Box */}
      {isOpen ? (
        <div className="w-80 sm:w-96 h-[480px] rounded-3xl bg-[#041B13] border border-emerald-800 shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-bottom-5 duration-200 text-white">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-white/20 backdrop-blur-md">
                <ShieldCheck className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-tight text-white">ComplyAI Floating Copilot</h4>
                <div className="flex items-center space-x-1.5 text-[10px] text-emerald-100 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>ONLINE & MONITORED</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-xl hover:bg-white/20 transition cursor-pointer text-white"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#031710]/90 text-xs">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex items-start space-x-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {m.sender === 'ai' && (
                  <div className="w-7 h-7 rounded-xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                )}
                <div className={`p-3 rounded-2xl max-w-[80%] leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-emerald-600 text-white rounded-br-none shadow-md shadow-emerald-600/30'
                    : 'bg-[#06241A] border border-emerald-800 text-white rounded-bl-none shadow-sm'
                }`}>
                  <p className="text-white">{m.text}</p>
                  <span className="block text-[9px] mt-1 opacity-75 text-right text-emerald-200">{m.time}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center space-x-2 text-emerald-400 font-mono text-[11px]">
                <Bot className="w-4 h-4 animate-bounce text-emerald-400" />
                <span>AI compliance engine is thinking...</span>
              </div>
            )}
          </div>

          {/* Quick suggestions */}
          <div className="p-2 bg-[#020F0A] border-t border-emerald-900 flex gap-1.5 overflow-x-auto no-scrollbar">
            {['CBIC E-Invoicing', 'GDPR Penalties', 'Check Status'].map(q => (
              <button
                key={q}
                onClick={() => { setInput(q); }}
                className="px-2.5 py-1 rounded-full bg-[#06241A] border border-emerald-800 text-[10px] font-medium text-white hover:border-emerald-500 transition flex-shrink-0 cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-3 bg-[#041B13] border-t border-emerald-800 flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask AI Compliance Officer..."
              className="flex-1 bg-[#031710] border border-emerald-800 outline-none rounded-xl px-3 py-2 text-xs text-white placeholder-emerald-300/60"
            />
            <button
              onClick={handleSend}
              className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition shadow-md shadow-emerald-600/30 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
        </div>
      ) : (
        /* Floating Button */
        <button
          onClick={() => setIsOpen(true)}
          className="relative group p-4 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white shadow-2xl shadow-emerald-600/50 hover:scale-105 transition-all duration-300 cursor-pointer flex items-center justify-center"
        >
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 opacity-70 blur-md group-hover:opacity-100 transition"></div>
          <div className="relative flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-amber-300 animate-spin-slow" />
            <span className="hidden group-hover:inline text-xs font-bold font-sans pr-1 text-white">AI Copilot</span>
          </div>
        </button>
      )}
    </div>
  );
};
