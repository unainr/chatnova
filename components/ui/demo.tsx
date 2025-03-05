'use client'

import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"
import Link from "next/link";
import { Button } from "./button";
 
export function SplineSceneBasic() {
  return (
    <Card className="w-full h-[500px] relative overflow-hidden">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20 bg-gradient-to-r from-[#18CCFC] via-[#6344F5] to-[#AE48FF] "
        fill="white"
      />
      
      <div className="flex h-full">
        {/* Left content */}
        <div className="flex-1 p-8 relative z-10 flex flex-col justify-center">
    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
    Intelligent Conversations Powered by AI
    </h1>
    <p className="mt-4 text-neutral-300 max-w-lg">
    Transform your interactions with our state-of-the-art AI assistant. Leverage advanced natural language processing for precise answers, data-driven insights, and seamless problem-solving capabilities.

    </p>
    <Link href="/chat" className="mt-8">
      <Button variant={'ghost'} >
        Start Chatting Now →
      </Button>
    </Link>
  </div>

        {/* Right content */}
        <div className="flex-1 relative">
          <SplineScene 
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>
      </div>
    </Card>
  )
}