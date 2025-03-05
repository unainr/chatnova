"use client";
import React, { useState } from "react";
import { Button } from "../button";
import { Bot, ClipboardCopy, Loader2, Send, User } from "lucide-react";
import { TextShimmer } from "../text-shimmer";
import { CopyButton } from "../buttons/copybutton";

interface ChatMessage {
    id: number;
    type: 'user' | 'ai';
    content: string;
    timestamp: string;
}

const GeminiForm = () => {
    const [prompt, setPrompt] = useState("");
    const [loading, setLoading] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);

    const fetchData = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim()) return;

        const userMessage: ChatMessage = {
            id: Date.now(),
            type: "user",
            content: prompt,
            timestamp: new Date().toLocaleString(),
        };
        setMessages(prev => [...prev, userMessage]);
        setLoading(true);

        try {
            const res = await fetch("/api/gemini", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt }),
            });

            const data = await res.json();
            const aiMessage: ChatMessage = {
                id: Date.now(),
                type: "ai",
                content: data.error ? `Error: ${data.error}` : data.response.replace(/\*\*|\*/g, ""),
                timestamp: new Date().toLocaleString(),
            };
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            const errorMessage: ChatMessage = {
                id: Date.now(),
                type: 'ai',
                content: "Failed to fetch response.",
                timestamp: new Date().toLocaleString()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setPrompt("");
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-slate-900 to-black text-white">
            <div className="container mx-auto px-4 py-8">
            <div className="flex min-h-[200px] w-full items-center justify-center px-4 sm:px-6 lg:px-8">
            <TextShimmer
        duration={1.2}
        className="text-2xl sm:text-3xl md:text-4xl font-medium text-center 
        [--base-color:theme(colors.blue.600)] 
        [--base-gradient-color:theme(colors.blue.200)] 
        dark:[--base-color:theme(colors.blue.700)] 
        dark:[--base-gradient-color:theme(colors.blue.400)]"
    >
        Hi, how are you?
    </TextShimmer>
                </div>

                <div className="max-w-3xl mx-auto my-20 space-y-6">
                    {messages.map((message) => (
                        <div key={message.id} 
                            className={`transform transition-all duration-300 hover:scale-[1.02] ${
                                message.type === 'user' ? 'flex justify-end' : 'flex justify-start'
                            }`}>
                            <div className={`backdrop-blur-lg rounded-2xl p-6 shadow-xl border
                                ${message.type === 'user' 
                                    ? 'bg-gradient-to-r from-purple-600/20 to-indigo-600/20 border-purple-700/30' 
                                    : 'bg-gradient-to-r from-gray-800/50 to-gray-700/50 border-gray-700/30'
                                } max-w-[85%]`}>
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`rounded-full p-2 ring-2 ${
                                            message.type === 'user'
                                                ? 'bg-purple-700 ring-purple-500/50'
                                                : 'bg-indigo-600 ring-indigo-500/50'
                                        }`}>
                                            {message.type === 'user' 
                                                ? <User className="w-5 h-5 text-purple-100" />
                                                : <Bot className="w-5 h-5 text-indigo-100" />
                                            }
                                        </div>
                                        <span className={message.type === 'user' ? 'text-purple-200' : 'text-indigo-200'}>
                                            {message.type === 'user' ? 'Your Message' : 'AI Response'}
                                        </span>
                                    </div>
                                    <span className="text-xs text-gray-400">{message.timestamp}</span>
                                </div>
                                <p className={`leading-relaxed whitespace-pre-wrap ${
                                    message.type === 'user' ? 'text-purple-100' : 'text-gray-200'
                                }`}>
                                    {message.content}
                                </p>
                                {message.type === 'ai' && (
                                    <div className="flex justify-end mt-4">
                                        <button 
                                            onClick={() => navigator.clipboard.writeText(message.content)}
                                            className="text-xs text-gray-400 hover:text-indigo-400 transition-colors flex items-center gap-1"
                                        >
                                           <CopyButton/>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {loading && (
    <div className="max-w-md mx-auto text-center mb-8 animate-fade-in scroll-smooth">
        <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-indigo-500/20 blur-sm"></div>
            <div className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>
            <div className="absolute inset-2 rounded-full border-4 border-purple-500/30 blur-sm"></div>
            <div className="absolute inset-2 rounded-full border-4 border-purple-500 border-b-transparent animate-spin [animation-duration:1.5s]"></div>
        </div>
        
        <TextShimmer
            duration={1.2}
            className="text-2xl font-semibold bg-gradient-to-r from-indigo-400 via-purple-500 to-indigo-400 bg-clip-text text-transparent"
        >
            Crafting Response
        </TextShimmer>
        
        <div className="flex justify-center gap-1 mt-4">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:-0.3s]"></span>
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-bounce [animation-delay:-0.15s]"></span>
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce"></span>
        </div>
    </div>
)}


                <div className="fixed bottom-8 left-0 right-0 px-4">
                    <form onSubmit={fetchData} className="max-w-2xl mx-auto">
                        <div className="relative flex items-center group">
                            <input
                                className="w-full bg-gray-800/50 backdrop-blur-xl text-white rounded-full py-4 px-6 pr-16
                                         focus:outline-none focus:ring-2 focus:ring-indigo-500 border border-gray-700/50
                                         placeholder-gray-400 shadow-lg group-hover:bg-gray-800/70 transition-all duration-200"
                                type="text"
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="Ask anything..."
                                disabled={loading}
                            />
                            <Button
                                type="submit"
                                disabled={loading || !prompt.trim()}
                                className="absolute right-2 rounded-full p-2 bg-gradient-to-r from-purple-600 text-white to-indigo-600
                                         hover:from-purple-700 hover:to-indigo-700 transition-all duration-200"
                            >
                                {loading ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <Send className="w-5 h-5" />
                                )}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default GeminiForm;
