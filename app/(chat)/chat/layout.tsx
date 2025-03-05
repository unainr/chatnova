import React from 'react'
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import { ArrowBigLeft } from 'lucide-react'

const layout = ({children}:{children:React.ReactNode}) => {
  return (
    <>
      <nav className="fixed top-6 left-6 z-50">
        <Link href="/">
          <Button
            variant="ghost"
            className="flex items-center gap-2 backdrop-blur-lg rounded-xl px-4 py-2
            bg-gradient-to-r from-purple-600/20 to-indigo-600/20 
            border border-purple-700/30 
            text-white hover:text-purple-200 
            transform transition-all duration-300 hover:scale-105
            shadow-lg hover:shadow-purple-500/20"
          >
            <ArrowBigLeft className="w-5 h-5" />
            Back to Home
          </Button>
        </Link>
      </nav>
      {children}
    </>
  )
}

export default layout
