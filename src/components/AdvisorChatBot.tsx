import React, { useState, useRef, useEffect } from 'react';
import { PolicyNotice, ChatMessage } from '../types';
import { MessageSquare, Send, Sparkles, User, Bot, Loader2, HelpCircle, FileText } from 'lucide-react';
import { generateDynamicAdvisorResponse } from '../utils/dynamicAnswer';

interface AdvisorChatBotProps {
  policies: PolicyNotice[];
  activePolicy: PolicyNotice | null;
  demoMode: boolean;
}

export const AdvisorChatBot: React.FC<AdvisorChatBotProps> = ({
  policies,
  activePolicy,
  demoMode
}) => {
  const [selectedContextPolicyId, setSelectedContextPolicyId] = useState<string>(
    activePolicy?.id || policies[0]?.id || ''
  );
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: `Hello! I am your **ComplyPulse AI Regulatory Advisor**. Ask me any question about government regulations, policy changes, thresholds, or required compliance actions for your business.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedFollowups: [
        'Does the FLSA $58,656 overtime rule apply to part-time salaried staff?',
        'What are the non-compliance fines for the IRS e-file mandate?',
        'How do I create a Written Information Security Program (WISP) for FTC compliance?'
      ]
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const contextPolicy = policies.find(p => p.id === selectedContextPolicyId) || activePolicy || policies[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim() || isTyping) return;

    const userMsg: ChatMessage = {
      id: 'msg-user-' + Date.now(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: query,
          policyContext: contextPolicy,
        }),
      });

      const data = await res.json();
      let replyText = data.reply;
      let followups = data.suggestedFollowups || [];

      if (!replyText) {
        const dynamicFallback = generateDynamicAdvisorResponse(query, contextPolicy);
        replyText = dynamicFallback.reply;
        followups = dynamicFallback.suggestedFollowups;
      }

      const botMsg: ChatMessage = {
        id: 'msg-bot-' + Date.now(),
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedFollowups: followups
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      const dynamicFallback = generateDynamicAdvisorResponse(query, contextPolicy);
      const botMsg: ChatMessage = {
        id: 'msg-bot-' + Date.now(),
        sender: 'assistant',
        text: dynamicFallback.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedFollowups: dynamicFallback.suggestedFollowups
      };
      setMessages(prev => [...prev, botMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Demo Walkthrough Banner */}
      {demoMode && (
        <div className="bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-purple-500/10 border border-blue-200 rounded-2xl p-4 flex items-start space-x-3 text-slate-800">
          <div className="p-2 bg-indigo-600 text-white rounded-xl shadow">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div className="flex-1 text-xs sm:text-sm">
            <p className="font-bold text-indigo-900">
              Interactive AI Regulatory Q&A Assistant
            </p>
            <p className="text-slate-600 mt-0.5">
              Ask any specific question about legal applicability, thresholds, penalty risks, or employee handbook updates. ComplyAI Assistant provides instant plain-English counsel.
            </p>
          </div>
        </div>
      )}

      {/* Main Chat Container */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col h-[700px]">
        {/* Chat Header & Policy Context Selector */}
        <div className="bg-slate-900 text-white p-4 border-b border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-indigo-600 rounded-2xl shadow-md">
              <Sparkles className="w-5 h-5 text-indigo-100" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm font-serif">AI Regulatory Counsel Assistant</h3>
              <p className="text-[11px] text-slate-400">Powered by Policy & Regulatory Intelligence</p>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs w-full sm:w-auto">
            <span className="text-slate-200 font-extrabold whitespace-nowrap">Context:</span>
            <select
              value={selectedContextPolicyId}
              onChange={(e) => setSelectedContextPolicyId(e.target.value)}
              className="bg-slate-800 text-white font-semibold p-2 rounded-xl border border-slate-600 text-xs w-full sm:w-auto focus:outline-none cursor-pointer"
            >
              {policies.map(p => (
                <option key={p.id} value={p.id} className="bg-slate-900 text-white font-medium">{p.title} ({p.agency})</option>
              ))}
            </select>
          </div>
        </div>

        {/* Message Thread */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-2xl flex items-center justify-center flex-shrink-0 font-bold text-xs ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'bg-slate-900 text-emerald-400 shadow'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm space-y-2 shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white font-medium'
                  : 'bg-white border border-slate-200 text-slate-800'
              }`}>
                <div className="whitespace-pre-line leading-relaxed">
                  {msg.text}
                </div>

                <div className={`text-[10px] ${msg.sender === 'user' ? 'text-indigo-200' : 'text-slate-400'} text-right`}>
                  {msg.timestamp}
                </div>

                {/* Suggested Followups */}
                {msg.suggestedFollowups && msg.suggestedFollowups.length > 0 && (
                  <div className="pt-2 border-t border-slate-100 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 flex items-center space-x-1">
                      <HelpCircle className="w-3 h-3" />
                      <span>Suggested Follow-Up Questions:</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.suggestedFollowups.map((q, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSendMessage(q)}
                          className="bg-indigo-50 hover:bg-indigo-100 text-indigo-900 text-[11px] font-medium px-2.5 py-1 rounded-xl border border-indigo-200 transition text-left cursor-pointer"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center space-x-3 text-slate-500 text-xs">
              <div className="w-8 h-8 rounded-2xl bg-slate-900 text-emerald-400 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl p-3 flex items-center space-x-2">
                <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
                <span className="font-mono">Analyzing policy rules and legal codes...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-white border-t border-slate-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center space-x-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={`Ask Gemini about ${contextPolicy ? contextPolicy.title : 'small business regulations'}...`}
              className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={isTyping || !inputText.trim()}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold p-3 rounded-2xl shadow transition cursor-pointer"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
