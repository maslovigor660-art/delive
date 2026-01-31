import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '@/contexts/AppContext';
import { SupportMessage } from '@/types';

const translations = {
  ru: {
    title: 'Поддержка',
    placeholder: 'Введите сообщение...',
    send: 'Отправить',
    support: 'Поддержка',
    supportDesc: 'Мы ответим в течение 5 минут',
    typing: 'Печатает...',
  },
  en: {
    title: 'Support',
    placeholder: 'Type your message...',
    send: 'Send',
    support: 'Support Team',
    supportDesc: 'We\'ll respond within 5 minutes',
    typing: 'Typing...',
  },
};

export const SupportPage: React.FC = () => {
  const { language } = useApp();
  const [messages, setMessages] = useState<SupportMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const t = translations[language];

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessage: SupportMessage = {
      id: Date.now(),
      text: input,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate typing for 5 seconds
    setTimeout(() => {
      setIsTyping(false);
      
      // Add support response
      const responses = language === 'ru'
        ? [
            'Спасибо за ваше сообщение! Как я могу помочь?',
            'Мы получили ваш запрос. Обрабатываем...',
            'Хорошо, я понял. Что ещё вас интересует?',
            'Спасибо за обратную связь! Мы учтём ваши пожелания.',
          ]
        : [
            'Thank you for your message! How can I help you?',
            'We received your request. Processing...',
            'Got it! What else would you like to know?',
            'Thanks for your feedback! We\'ll consider your suggestions.',
          ];

      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      const supportMessage: SupportMessage = {
        id: Date.now(),
        text: randomResponse,
        isUser: false,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, supportMessage]);
    }, 5000);
  };

  if (!showChat) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[60vh]">
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 text-center shadow-2xl max-w-md">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">💬</span>
          </div>
          <h2 className="text-2xl font-bold mb-2 dark:text-white">{t.title}</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">{t.supportDesc}</p>
          <button
            onClick={() => setShowChat(true)}
            className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            {t.title}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] p-6">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg flex flex-col flex-1 overflow-hidden">
        <div className="p-4 border-b dark:border-gray-700 bg-gradient-to-r from-orange-500 to-red-500 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              👤
            </div>
            <div>
              <p className="font-bold">{t.support}</p>
              <p className="text-sm opacity-90">{t.supportDesc}</p>
            </div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                  msg.isUser
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-br-none'
                    : 'bg-gray-100 dark:bg-gray-700 dark:text-white rounded-bl-none'
                }`}
              >
                <p>{msg.text}</p>
                <p className={`text-xs mt-1 ${msg.isUser ? 'text-white/70' : 'text-gray-500 dark:text-gray-400'}`}>
                  {msg.timestamp.toLocaleTimeString(language, { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 dark:bg-gray-700 rounded-2xl px-4 py-3 rounded-bl-none">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '200ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '400ms' }}></div>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{t.typing}</p>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t dark:border-gray-700">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={t.placeholder}
              disabled={isTyping}
              className="flex-1 px-4 py-3 rounded-xl border dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50"
            />
            <button
              onClick={handleSend}
              disabled={isTyping || !input.trim()}
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t.send}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
