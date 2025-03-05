import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
  
  export function AccordionDemo() {
    return (
      <div className="w-full max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-center mb-6">Frequently Asked Questions</h2>
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>What can your AI assistant help me with?</AccordionTrigger>
          <AccordionContent>
            Our AI assistant can help with creative writing, coding problems, data analysis, general knowledge queries, and much more. It's designed to provide accurate, helpful responses across a wide range of topics.
          </AccordionContent>
        </AccordionItem>
    
        <AccordionItem value="item-2">
          <AccordionTrigger>How accurate are the AI responses?</AccordionTrigger>
          <AccordionContent>
            Our AI is powered by Google's advanced Gemini model, providing highly accurate and contextually relevant responses. The system is continuously learning and improving to deliver the most up-to-date information.
          </AccordionContent>
        </AccordionItem>
    
        <AccordionItem value="item-3">
          <AccordionTrigger>Is my conversation data secure?</AccordionTrigger>
          <AccordionContent>
            Yes! We prioritize your privacy and security. All conversations are encrypted, and we never store personal information without your consent. Our system adheres to strict data protection guidelines.
          </AccordionContent>
        </AccordionItem>
    
        <AccordionItem value="item-4">
          <AccordionTrigger>What makes your AI chat different?</AccordionTrigger>
          <AccordionContent>
            Our AI combines advanced language processing with real-time learning capabilities. It provides nuanced, context-aware responses and can handle complex queries while maintaining natural conversation flow.
          </AccordionContent>
        </AccordionItem>
    
        <AccordionItem value="item-5">
          <AccordionTrigger>Can I integrate this AI chat into my project?</AccordionTrigger>
          <AccordionContent>
            Yes! We offer API access and integration options for developers. Our flexible implementation allows seamless integration with various platforms and customization options to match your needs.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
    
    
    )
  }
  