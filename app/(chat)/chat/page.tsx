import GeminiForm from '@/components/ui/forms/GeminiForm'
import { Metadata } from 'next'
import React from 'react'

const page = () => {
  return (
    <>
    <GeminiForm/>
    </>
  )
}

export default page

export const metadata: Metadata = {
  title: "Chat with ChatNova AI - Smart Conversations",
  description: "Experience seamless AI-powered conversations with ChatNova. Our chatbot understands, responds, and adapts to your needs instantly.",
};
