import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, 
  BarChart3, 
  Bot, 
  Menu, 
  X, 
  User, 
  LogOut, 
  Settings,
  ChevronDown,
  MessageCircle,
  Mic,
  Send,
  FileText,
  HelpCircle,
  Lightbulb
} from 'lucide-react';

const Layout = ({ user, onLogout, children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(true);
  const [assistantMessage, setAssistantMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    {
      id: 1,
      type: 'assistant',
      message: 'Hello! I\'m your GenAI assistant. I can help you with data upload, column mapping, and revenue leakage analysis. How can I assist you today?',
      timestamp: new Date()
    }
  ]);
  const location = useLocation();

  const navigation = [
    { name: 'Data Upload', href: '/upload', icon: Upload },
    { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
  ];

  const quickPrompts = [
    'What kind of data should I upload?',
    'Explain column mapping',
    'How does anomaly detection work?',
    'What are the common revenue leakage patterns?',
    'How to interpret the dashboard metrics?'
  ];

  const handleAssistantSubmit = (e) => {
    e.preventDefault();
    if (!assistantMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      message: assistantMessage,
      timestamp: new Date()
    };

    setChatHistory(prev => [...prev, userMessage]);
    setAssistantMessage('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        type: 'assistant',
        message: generateAIResponse(assistantMessage),
        timestamp: new Date()
      };
      setChatHistory(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const generateAIResponse = (message) => {
    const responses = {
      'What kind of data should I upload?': 'You can upload CSV or Excel files containing billing data, usage records, or transaction logs. The system works best with structured data that includes columns for customer ID, service type, amount, date, and any relevant identifiers.',
      'Explain column mapping': 'Column mapping helps the AI understand your data structure. You\'ll need to identify which columns represent key fields like customer information, amounts, dates, and service types. This ensures accurate anomaly detection.',
      'How does anomaly detection work?': 'Our GenAI system analyzes patterns in your data to identify unusual transactions, missing charges, incorrect rates, and usage mismatches. It learns from your data and continuously improves detection accuracy.',
      'What are the common revenue leakage patterns?': 'Common patterns include duplicate charges, missing fees, incorrect pricing tiers, unused service charges, and billing cycle mismatches. The AI flags these for your review.',
      'How to interpret the dashboard metrics?': 'The dashboard shows severity-coded issues, revenue impact estimates, and trend analysis. Critical issues require immediate attention, while others can be reviewed systematically.'
    };

    return responses[message] || 'I understand your question. Let me analyze your data and provide specific insights. Could you provide more context about what you\'re looking for?';
  };

  const handleQuickPrompt = (prompt) => {
    setAssistantMessage(prompt);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Top Navigation */}
      <nav className="bg-white shadow-sm border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Navigation */}
            <div className="flex items-center">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="lg:hidden p-2 rounded-md text-neutral-400 hover:text-neutral-500 hover:bg-neutral-100"
              >
                <Menu className="h-6 w-6" />
              </button>
              
              <div className="flex items-center ml-4 lg:ml-0">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <span className="ml-2 text-xl font-bold text-gradient">Revenue Leakage Detector</span>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden lg:ml-8 lg:flex lg:space-x-4">
                {navigation.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-primary-100 text-primary-700'
                          : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
                      }`}
                    >
                      <item.icon className="w-4 h-4 mr-2" />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              {/* AI Assistant Toggle */}
              <motion.button
                onClick={() => setIsAssistantOpen(!isAssistantOpen)}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  isAssistantOpen 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Bot className="h-5 w-5" />
              </motion.button>

              {/* User Dropdown */}
              <div className="relative">
                <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-neutral-100 transition-colors">
                  <img
                    className="h-8 w-8 rounded-full"
                    src={user.avatar}
                    alt={user.name}
                  />
                  <span className="hidden md:block text-sm font-medium text-neutral-700">
                    {user.name}
                  </span>
                  <ChevronDown className="h-4 w-4 text-neutral-400" />
                </button>
                
                {/* Dropdown Menu */}
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                  <button className="flex items-center w-full px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100">
                    <User className="h-4 w-4 mr-2" />
                    Profile
                  </button>
                  <button className="flex items-center w-full px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100">
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </button>
                  <hr className="my-1" />
                  <button
                    onClick={onLogout}
                    className="flex items-center w-full px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Mobile Sidebar */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg lg:hidden"
            >
              <div className="flex items-center justify-between h-16 px-4 border-b border-neutral-200">
                <span className="text-lg font-semibold text-neutral-900">Menu</span>
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="p-2 rounded-md text-neutral-400 hover:text-neutral-500 hover:bg-neutral-100"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <nav className="px-4 py-6 space-y-2">
                {navigation.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsSidebarOpen(false)}
                      className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-primary-100 text-primary-700'
                          : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
                      }`}
                    >
                      <item.icon className="w-4 h-4 mr-2" />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <div className="flex-1 flex">
          <main className="flex-1 p-6">
            {children}
          </main>

          {/* GenAI Assistant Sidebar */}
          <AnimatePresence>
            {isAssistantOpen && (
              <motion.div
                initial={{ x: 400 }}
                animate={{ x: 0 }}
                exit={{ x: 400 }}
                transition={{ duration: 0.3 }}
                className="w-80 bg-white border-l border-neutral-200 shadow-lg"
              >
                <div className="h-full flex flex-col">
                  {/* Header */}
                  <div className="p-4 border-b border-neutral-200 bg-gradient-to-r from-primary-50 to-blue-50">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                        <Bot className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-neutral-900">GenAI Assistant</h3>
                        <p className="text-sm text-neutral-600">Your intelligent guide</p>
                      </div>
                    </div>
                  </div>

                  {/* Quick Prompts */}
                  <div className="p-4 border-b border-neutral-200">
                    <h4 className="text-sm font-medium text-neutral-700 mb-3">Quick Questions</h4>
                    <div className="space-y-2">
                      {quickPrompts.map((prompt, index) => (
                        <button
                          key={index}
                          onClick={() => handleQuickPrompt(prompt)}
                          className="w-full text-left p-2 text-xs text-neutral-600 hover:bg-neutral-50 rounded-md transition-colors"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Chat History */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {chatHistory.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                            message.type === 'user'
                              ? 'bg-primary-600 text-white'
                              : 'bg-neutral-100 text-neutral-800'
                          }`}
                        >
                          {message.message}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Input Area */}
                  <div className="p-4 border-t border-neutral-200">
                    <form onSubmit={handleAssistantSubmit} className="flex space-x-2">
                      <div className="flex-1 relative">
                        <input
                          type="text"
                          value={assistantMessage}
                          onChange={(e) => setAssistantMessage(e.target.value)}
                          placeholder="Ask me anything..."
                          className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
                        />
                        <button
                          type="button"
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 text-neutral-400 hover:text-neutral-600"
                        >
                          <Mic className="w-4 h-4" />
                        </button>
                      </div>
                      <button
                        type="submit"
                        disabled={!assistantMessage.trim()}
                        className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Layout;
