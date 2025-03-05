'use client'
import React from 'react'
import Image from 'next/image'
import { CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
const About = () => {
  return (
    <div className="bg-slate-950 py-20">
  <div className="max-w-6xl mx-auto px-4">
    <div className="rounded-2xl overflow-hidden border border-slate-800/50">
      <div className="grid lg:grid-cols-2 gap-8 p-8 bg-slate-900/30 backdrop-blur-sm">
        <div className="space-y-6">
          <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#18CCFC] via-[#6344F5] to-[#AE48FF]">
            Experience AI Intelligence
          </h3>
          <div className="space-y-4">
            <p className="text-neutral-300">
              Discover the next generation of AI conversation powered by Google's Gemini 1.5. Get instant, accurate responses for any query.
            </p>
            <ul className="space-y-3">
              {[
                "Advanced natural language understanding",
                "Real-time response generation",
                "Context-aware conversations",
                "Secure data handling",
                "24/7 AI availability"
              ].map((feature, index) => (
                <li key={index} className="flex items-center gap-2 text-neutral-300">
                  <CheckCircle className="w-5 h-5 text-[#18CCFC]" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <Link href='/chat'>
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="w-full py-3 mt-6 bg-gradient-to-r from-[#18CCFC] via-[#6344F5] to-[#AE48FF] text-white rounded-lg font-medium hover:shadow-lg hover:shadow-[#18CCFC]/25 transition-all duration-300"
            >
              Try AI Chat Now
            </motion.button>
          </Link>
        </div>
        <div className="relative h-[400px] rounded-xl overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1689443111070-2c1a1110fe82?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="AI Chat Interface"
            fill
            className="object-cover hover:scale-105 transition-transform duration-300"
            priority
          />
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default About