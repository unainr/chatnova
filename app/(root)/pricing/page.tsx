import { PricingBasic } from "@/components/MainPricing";
import { AccordionDemo } from "@/components/ui/accordion/accordion";
import { Metadata } from "next";
import React from "react";

const Pricing = () => {
	return (
		<>
			<PricingBasic />
			<div className="my-5">
				<AccordionDemo />
			</div>
		</>
	);
};

export default Pricing;

export const metadata: Metadata = {
	title: "ChatNova Pricing - Affordable AI Chatbot Plans",
	description: "Explore ChatNova’s flexible pricing plans for AI chatbots. Get a tailored chatbot solution that fits your budget and business needs.",
  };
  
