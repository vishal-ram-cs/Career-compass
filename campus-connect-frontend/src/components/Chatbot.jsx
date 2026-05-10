import { useState } from 'react';
import { MessageSquare, X, Send, Cpu, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [messages, setMessages] = useState([
        { text: "Career AI initialized. How can I accelerate your development today?", isBot: true }
    ]);

    const handleSendMessage = (text = inputValue) => {
        if (!text.trim()) return;

        const newMessages = [...messages, { text, isBot: false }];
        setMessages(newMessages);
        setInputValue('');

        // Simulate bot response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                text: "Processing your request through the Mentorship Nexus... One of our career algorithms will analyze this shortly.",
                isBot: true
            }]);
        }, 1000);
    };

    return (
        <>
            {/* Bot Toggle Button */}
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-8 right-8 z-[60] w-16 h-16 bg-accent text-[#09090B] flex items-center justify-center rounded-2xl shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-110 transition-transform ${isOpen ? 'hidden' : 'flex'}`}
            >
                <MessageSquare />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 50 }}
                        className="fixed bottom-8 right-8 z-[60] w-[400px] h-[600px] glass-morphism flex flex-col border-b-4 border-accent shadow-2xl rounded-3xl overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-accent/20 border border-accent/40 flex items-center justify-center rounded-xl">
                                    <Cpu size={20} className="text-accent" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black font-heading tracking-widest leading-none">CAREER AI</h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                        <span className="text-[10px] font-bold text-white/30 tracking-widest uppercase">System Online</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
                            {messages.map((msg, i) => (
                                <div key={i} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                                    <div className={`max-w-[80%] p-4 ${msg.isBot ? 'bg-white/5 border border-white/10 text-[#F5F1E8]' : 'bg-accent text-[#09090B] border border-accent'} relative`}>
                                        <p className="text-sm font-medium leading-relaxed">{msg.text}</p>
                                        <div className={`absolute bottom-0 w-2 h-2 bg-inherit ${msg.isBot ? 'left-[-4px] rotate-45 border-l border-b border-white/10' : 'right-[-4px] rotate-45'}`} />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Quick Actions */}
                        <div className="p-4 flex gap-2 overflow-x-auto pb-0">
                            {["Resume Review", "Mock Interview", "Salary Analytics"].map(action => (
                                <button
                                    key={action}
                                    onClick={() => handleSendMessage(action)}
                                    className="whitespace-nowrap px-4 py-2 bg-white/5 border border-white/10 text-[10px] font-black tracking-widest hover:border-accent transition-colors flex items-center gap-2 rounded-lg uppercase"
                                >
                                    {action} <ChevronRight size={12} className="text-accent" />
                                </button>
                            ))}
                        </div>

                        {/* Input */}
                        <div className="p-6 bg-white/[0.01]">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                    placeholder="Ask about your career machine..."
                                    className="w-full h-14 bg-white/5 border border-white/10 outline-none px-6 pr-16 focus:border-accent transition-all text-sm font-medium italic"
                                />
                                <button
                                    onClick={() => handleSendMessage()}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-accent p-2 hover:bg-accent/10 transition-colors"
                                >
                                    <Send size={18} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Chatbot;
