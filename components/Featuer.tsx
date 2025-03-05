'use client'
import { motion } from 'framer-motion';
import React from 'react'

const Feature = () => {
    const features = [
        {
            icon: "🎯",
            title: "Smart Responses",
            description:
                "Get intelligent, context-aware answers powered by Google's Gemini AI model for accurate and relevant interactions.",
        },
        {
            icon: "⚡",
            title: "Real-time Processing",
            description:
                "Experience lightning-fast responses with our optimized AI processing pipeline and advanced caching system.",
        },
        {
            icon: "🔐",
            title: "Secure Conversations",
            description:
                "Enterprise-grade encryption and privacy protection for all your AI interactions and sensitive data.",
        },
        {
            icon: "🧪",
            title: "Advanced Analytics",
            description:
                "Gain valuable insights from conversations with detailed analytics and performance metrics.",
        },
        {
            icon: "🔄",
            title: "Continuous Learning",
            description:
                "Our AI model evolves and improves with each interaction, delivering increasingly accurate responses.",
        },
        {
            icon: "🎮",
            title: "Developer Friendly",
            description:
                "Easy integration with RESTful APIs, WebSockets, and comprehensive documentation for seamless implementation.",
        },
    ];

    return (
        <div id="features" className="max-w-7xl mx-auto px-4 py-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <span className="px-4 py-2 rounded-full bg-gradient-to-r from-[#18CCFC]/20 to-[#6344F5]/20 text-[#18CCFC] text-sm font-medium mb-4 inline-block border border-[#6344F5]/30">
                    Advanced Capabilities
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-[#18CCFC] via-[#6344F5] to-[#AE48FF] bg-clip-text text-transparent">
                    Powerful AI Features
                </h2>
                <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                    Unlock the full potential of AI-powered conversations
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group relative"
                    >
                        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#18CCFC] via-[#6344F5] to-[#AE48FF] opacity-0 blur transition duration-500 group-hover:opacity-30" />
                        <div className="relative bg-slate-950 rounded-2xl p-8 ring-1 ring-slate-800/50 hover:ring-slate-700/50">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="text-4xl group-hover:scale-125 transition-transform duration-300">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-semibold bg-gradient-to-r from-[#18CCFC] to-[#6344F5] bg-clip-text text-transparent">
                                    {feature.title}
                                </h3>
                            </div>
                            <p className="text-neutral-300">{feature.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default Feature
