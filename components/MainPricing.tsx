"use client";

import { Pricing } from "./pricing";



const demoPlans = [
    {
        name: "BASIC",
        price: "0",
        yearlyPrice: "0",
        period: "per month",
        features: [
          "1,000 AI chat messages",
          "Basic response generation",
          "Standard response time",
          "Email support",
          "Basic analytics",
        ],
        description: "Perfect for personal use and small projects",
        buttonText: "Start Free Trial",
        href: "/sign-up",
        isPopular: false,
      },
      {
        name: "BUSINESS",
        price: "79",
        yearlyPrice: "69",
        period: "per month",
        features: [
          "10,000 AI chat messages",
          "Advanced AI responses",
          "Faster processing speed",
          "Priority support",
          "Advanced analytics",
          "Custom AI training",
          "API access"
        ],
        description: "Ideal for businesses and growing teams",
        buttonText: "Get Started",
        href: "/sign-up",
        isPopular: true,
      },
      {
        name: "ENTERPRISE",
        price: "199",
        yearlyPrice: "179",
        period: "per month",
        features: [
          "Unlimited AI messages",
          "Custom AI model training",
          "Dedicated support team",
          "Real-time analytics",
          "Custom integrations",
          "SLA guarantee",
          "Advanced security",
          "White-labeling"
        ],
        description: "For organizations needing custom AI solutions",
        buttonText: "Contact Sales",
        href: "/contact",
        isPopular: false,
      },
];

function PricingBasic() {
  return (
<div className="flex justify-center items-center sm:mx-3 md:mx-7 gap-3 h-full rounded-lg">
<Pricing 
        plans={demoPlans}
        title="Simple, Transparent Pricing"
        description="Choose the plan that works for you\nAll plans include access to our platform, lead generation tools, and dedicated support."
      />
    </div>
  );
}

export { PricingBasic };
