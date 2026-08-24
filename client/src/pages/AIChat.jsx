import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Send, Loader2, Bot, User } from 'lucide-react';

export default function AIChat() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [business, setBusiness] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState(user?.preferredLanguage || 'english');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchBusiness();
  }, [id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchBusiness = async () => {
    try {
      const res = await api.get(`/business/${id}`);
      setBusiness(res.data);
      // Add welcome message
      setMessages([{
        role: 'assistant',
        content: getWelcomeMessage(res.data, language)
      }]);
    } catch (error) {
      navigate('/dashboard');
    }
  };

  const getWelcomeMessage = (biz, lang) => {
    const messages = {
      english: `Hello! I'm your LocalLens AI assistant for "${biz.name}". I can help you with:\n\n• Marketing strategies\n• Competitor insights\n• Pricing suggestions\n• Customer engagement ideas\n• Growth opportunities\n\nAsk me anything about your business!`,
      hindi: `नमस्ते! मैं "${biz.name}" के लिए आपका LocalLens AI सहायक हूँ। मैं इनमें आपकी मदद कर सकता हूँ:\n\n• मार्केटिंग रणनीतियाँ\n• प्रतिस्पर्धी अंतर्दृष्टि\n• मूल्य निर्धारण सुझाव\n• ग्राहक जुड़ाव विचार\n• विकास के अवसर\n\nअपने व्यवसाय के बारे में कुछ भी पूछें!`,
      marathi: `नमस्कार! मी "${biz.name}" साठी तुमचा LocalLens AI सहाय्यक आहे. मी तुम्हाला यामध्ये मदत करू शकतो:\n\n• मार्केटिंग धोरणे\n• स्पर्धक माहिती\n• किंमत सूचना\n• ग्राहक सहभाग कल्पना\n• वाढीच्या संधी\n\nतुमच्या व्यवसायाबद्दल काहीही विचारा!`
    };
    return messages[lang] || messages.english;
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const res = await api.post(`/ai/chat/${id}`, { message: userMessage, language });
      setMessages(prev => [...prev, { role: 'assistant', content: res.data.reply }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  const suggestedQuestions = {
    english: [
      'How can I attract more customers?',
      'What marketing strategies should I use?',
      'How to improve my online presence?',
      'What pricing strategy do you suggest?',
    ],
    hindi: [
      'मैं अधिक ग्राहकों को कैसे आकर्षित करूँ?',
      'मुझे कौन सी मार्केटिंग रणनीतियाँ अपनानी चाहिए?',
      'अपनी ऑनलाइन उपस्थिति कैसे सुधारूँ?',
      'आप कौन सी मूल्य निर्धारण रणनीति सुझाते हैं?',
    ],
    marathi: [
      'मी अधिक ग्राहकांना कसे आकर्षित करू?',
      'मी कोणत्या मार्केटिंग धोरणे वापरावी?',
      'माझी ऑनलाइन उपस्थिती कशी सुधारायची?',
      'तुम्ही कोणती किंमत धोरण सुचवता?',
    ],
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-4 pb-4 border-b">
        <button onClick={() => navigate(`/business/${id}`)} className="text-gray-600 hover:text-gray-800">
          <ArrowLeft size={24} />
        </button>
        <div className="flex-1">
          <h1 className="text-lg font-bold text-gray-800">AI Assistant</h1>
          <p className="text-sm text-gray-500">{business?.name}</p>
        </div>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="px-3 py-1 border rounded-lg text-sm"
          aria-label="Select chat language"
        >
          <option value="english">English</option>
          <option value="hindi">हिंदी</option>
          <option value="marathi">मराठी</option>
        </select>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Bot size={18} className="text-primary-600" />
              </div>
            )}
            <div className={`max-w-[75%] rounded-2xl px-4 py-3 ${
              msg.role === 'user'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-800'
            }`}>
              <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
            </div>
            {msg.role === 'user' && (
              <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                <User size={18} className="text-white" />
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Bot size={18} className="text-primary-600" />
            </div>
            <div className="bg-gray-100 rounded-2xl px-4 py-3">
              <Loader2 className="animate-spin text-primary-600" size={20} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested questions */}
      {messages.length <= 1 && (
        <div className="flex flex-wrap gap-2 pb-3">
          {(suggestedQuestions[language] || suggestedQuestions.english).map((q, i) => (
            <button
              key={i}
              onClick={() => setInput(q)}
              className="text-xs bg-primary-50 text-primary-700 px-3 py-1.5 rounded-full hover:bg-primary-100 transition"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <form onSubmit={sendMessage} className="flex gap-2 pt-3 border-t">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={language === 'hindi' ? 'अपना प्रश्न यहाँ लिखें...' : language === 'marathi' ? 'तुमचा प्रश्न येथे लिहा...' : 'Ask anything about your business...'}
          className="flex-1 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
          disabled={loading}
          aria-label="Chat message input"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-primary-600 text-white p-3 rounded-xl hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          aria-label="Send message"
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
}
