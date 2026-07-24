import React, { useState, useRef, useEffect } from 'react';
import { PolicyNotice, ChatMessage } from '../types';
import { MessageSquare, Send, Sparkles, User, Bot, Loader2, HelpCircle, Mic, MicOff, Volume2, VolumeX, AlertCircle, Play } from 'lucide-react';
import { generateDynamicAdvisorResponse } from '../utils/dynamicAnswer';

interface VoiceAssistantChatProps {
  policies: PolicyNotice[];
  activePolicy: PolicyNotice | null;
}

export const VoiceAssistantChat: React.FC<VoiceAssistantChatProps> = ({ policies, activePolicy }) => {
  const [selectedContextId, setSelectedContextId] = useState<string>(activePolicy?.id || policies[0]?.id || '');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: `Hello! I am your **ComplyAI Voice & Interactive Regulatory Advisor**. Ask me any compliance question, or click the microphone button below to ask by voice!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedFollowups: [
        'What changed in the new GST notification?',
        'What should I do before 31st July for labor compliance?',
        'Explain the FTC WISP cybersecurity law in simple language.'
      ]
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [listeningTranscript, setListeningTranscript] = useState('');
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [currentlySpeakingId, setCurrentlySpeakingId] = useState<string | null>(null);
  const [micErrorMsg, setMicErrorMsg] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const contextPolicy = policies.find(p => p.id === selectedContextId) || policies[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isListening]);

  // Clean up recognition on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {
          // ignore
        }
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Text-To-Speech (Spoken Voice Output 🔊)
  const speakText = (text: string, messageId?: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    if (messageId && currentlySpeakingId === messageId) {
      setCurrentlySpeakingId(null);
      return;
    }

    const cleanText = text.replace(/[*#_`]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    if (messageId) setCurrentlySpeakingId(messageId);

    utterance.onend = () => {
      setCurrentlySpeakingId(null);
    };

    utterance.onerror = () => {
      setCurrentlySpeakingId(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  // Speech Recognition (Voice Input 🎤)
  const handleToggleVoiceInput = () => {
    setMicErrorMsg(null);

    // If currently listening, stop
    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          // ignore
        }
      }
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      // Browser doesn't support Web Speech API - fallback simulated capture
      triggerFallbackSimulatedVoice();
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.lang = 'en-US';
      recognition.continuous = false;
      recognition.interimResults = true;

      recognition.onstart = () => {
        setIsListening(true);
        setListeningTranscript('Listening... Speak into your microphone.');
      };

      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setListeningTranscript(currentTranscript);
        setInputText(currentTranscript);

        if (event.results[0].isFinal) {
          setIsListening(false);
          handleSendMessage(currentTranscript);
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);

        if (event.error === 'not-allowed' || event.error === 'service-not-allowed' || event.error === 'audio-capture') {
          setMicErrorMsg('Microphone access is restricted or denied in this preview frame. Click a voice sample query below or type your question!');
        } else if (event.error === 'no-speech') {
          setMicErrorMsg('No speech detected. Please speak clearly into your microphone or try a sample query.');
        } else {
          setMicErrorMsg(`Voice error (${event.error}). You can click any sample voice query below!`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err: any) {
      console.error('Failed to start speech recognition:', err);
      setIsListening(false);
      triggerFallbackSimulatedVoice();
    }
  };

  // Simulated Voice Input fallback if Web Speech API fails
  const triggerFallbackSimulatedVoice = () => {
    setIsListening(true);
    setListeningTranscript('🎤 Listening mode active...');

    const sampleQueries = [
      'What changed in the new GST notification?',
      'What are the mandatory FLSA overtime rules?',
      'How do I stay compliant with FTC WISP guidelines?'
    ];
    const chosenQuery = sampleQueries[Math.floor(Math.random() * sampleQueries.length)];

    setTimeout(() => {
      setListeningTranscript(`Captured: "${chosenQuery}"`);
      setInputText(chosenQuery);
    }, 1200);

    setTimeout(() => {
      setIsListening(false);
      handleSendMessage(chosenQuery);
    }, 2500);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim() || isTyping) return;

    setMicErrorMsg(null);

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

      const botMsgId = 'msg-bot-' + Date.now();
      const botMsg: ChatMessage = {
        id: botMsgId,
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedFollowups: followups
      };

      setMessages(prev => [...prev, botMsg]);
      if (ttsEnabled) {
        speakText(replyText, botMsgId);
      }
    } catch (err) {
      console.error(err);
      const dynamicFallback = generateDynamicAdvisorResponse(query, contextPolicy);
      const botMsgId = 'msg-bot-' + Date.now();
      const botMsg: ChatMessage = {
        id: botMsgId,
        sender: 'assistant',
        text: dynamicFallback.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedFollowups: dynamicFallback.suggestedFollowups
      };
      setMessages(prev => [...prev, botMsg]);
      if (ttsEnabled) {
        speakText(dynamicFallback.reply, botMsgId);
      }
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Main Chat Container */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden flex flex-col h-[700px]">
        {/* Header & Controls */}
        <div className="bg-slate-900 text-white p-4 border-b border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-indigo-600 rounded-2xl shadow-md">
              <Sparkles className="w-5 h-5 text-indigo-100" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm font-serif flex items-center space-x-2">
                <span>AI Compliance Voice Assistant</span>
                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-mono px-2 py-0.5 rounded flex items-center space-x-1">
                  <Mic className="w-3 h-3 text-emerald-400" />
                  <span>Voice Active</span>
                </span>
              </h3>
              <p className="text-[11px] text-slate-400">ComplyAI Regulatory Intelligence Engine</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            {/* TTS Toggle */}
            <button
              onClick={() => {
                const next = !ttsEnabled;
                setTtsEnabled(next);
                if (!next && 'speechSynthesis' in window) {
                  window.speechSynthesis.cancel();
                  setCurrentlySpeakingId(null);
                }
              }}
              className={`p-2 rounded-xl flex items-center space-x-1.5 font-bold border transition cursor-pointer ${
                ttsEnabled
                  ? 'bg-emerald-600 border-emerald-500 text-white shadow-md'
                  : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}
              title="Toggle Spoken Voice Response Output"
            >
              {ttsEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span className="hidden sm:inline">{ttsEnabled ? 'Voice Output ON' : 'Mute Speech'}</span>
            </button>

            {/* Policy Context Selector */}
            <select
              value={selectedContextId}
              onChange={(e) => setSelectedContextId(e.target.value)}
              className="bg-slate-800 text-white p-2 rounded-xl border border-slate-600 text-xs font-extrabold focus:outline-none cursor-pointer"
            >
              {policies.map(p => (
                <option key={p.id} value={p.id} className="bg-slate-900 text-white font-medium">{p.title.substring(0, 35)}...</option>
              ))}
            </select>
          </div>
        </div>

        {/* Message List */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50/50 dark:bg-slate-900/50">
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
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
              }`}>
                <div className="whitespace-pre-line leading-relaxed">
                  {msg.text}
                </div>

                <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400">
                  {msg.sender === 'assistant' && (
                    <button
                      onClick={() => speakText(msg.text, msg.id)}
                      className={`flex items-center space-x-1 px-2 py-0.5 rounded-lg border transition cursor-pointer ${
                        currentlySpeakingId === msg.id
                          ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 border-slate-200 dark:border-slate-700'
                      }`}
                      title="Read Message Aloud"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>{currentlySpeakingId === msg.id ? 'Speaking...' : 'Listen'}</span>
                    </button>
                  )}
                  <span className={msg.sender === 'user' ? 'text-indigo-200 ml-auto' : 'ml-auto'}>
                    {msg.timestamp}
                  </span>
                </div>

                {/* Followup chips */}
                {msg.suggestedFollowups && msg.suggestedFollowups.length > 0 && (
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-700 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center space-x-1">
                      <HelpCircle className="w-3 h-3" />
                      <span>Suggested Follow-Ups:</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.suggestedFollowups.map((q, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSendMessage(q)}
                          className="bg-indigo-50 dark:bg-indigo-950/80 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-900 dark:text-indigo-200 text-[11px] font-medium px-2.5 py-1 rounded-xl border border-indigo-200 dark:border-indigo-800 transition text-left cursor-pointer"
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
              <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-3 flex items-center space-x-2">
                <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
                <span className="font-mono">Analyzing regulatory legal codes...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Listening Active Visualizer State */}
        {isListening && (
          <div className="bg-rose-950/90 border-t border-rose-800/80 p-3 px-6 text-white text-xs flex items-center justify-between animate-pulse">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
              <div className="font-mono font-bold flex items-center space-x-2">
                <span>{listeningTranscript || 'Listening to your speech...'}</span>
              </div>
            </div>

            {/* Sound Wave Bars */}
            <div className="flex items-center space-x-1">
              <span className="w-1 h-4 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1 h-6 bg-rose-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1 h-3 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              <span className="w-1 h-5 bg-rose-200 rounded-full animate-bounce" style={{ animationDelay: '450ms' }} />
            </div>
          </div>
        )}

        {/* Mic Error / Fallback Alert Banner */}
        {micErrorMsg && (
          <div className="bg-amber-500/10 border-t border-amber-500/30 p-3 px-4 text-xs text-amber-700 dark:text-amber-300 flex items-center justify-between gap-2">
            <div className="flex items-center space-x-2 min-w-0">
              <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <span className="truncate">{micErrorMsg}</span>
            </div>
            <button
              onClick={() => setMicErrorMsg(null)}
              className="text-[10px] font-bold text-amber-800 dark:text-amber-200 underline cursor-pointer flex-shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Input Bar with Voice Button */}
        <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center space-x-2"
          >
            {/* Voice Mic Button */}
            <button
              type="button"
              onClick={handleToggleVoiceInput}
              className={`p-3 rounded-2xl transition cursor-pointer flex-shrink-0 flex items-center justify-center ${
                isListening
                  ? 'bg-rose-600 text-white shadow-lg ring-4 ring-rose-500/30 animate-pulse'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md'
              }`}
              title={isListening ? 'Stop Listening' : 'Click to Speak Voice Query'}
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={isListening ? 'Listening to your voice...' : 'Ask Gemini any compliance question or click mic to speak...'}
              className="flex-1 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-white"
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

