import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
	try {
		const { prompt } = await req.json();
		if (!prompt) {
			return NextResponse.json("No prompt found", { status: 400 });
		}
		const apiKey = process.env.GEMINI_API_KEY;
		if (!apiKey) {
			return NextResponse.json("API key is missing", { status: 500 });
		}
		const genAI = new GoogleGenerativeAI(apiKey);
		const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
		const result = await model.generateContent(prompt);
		const response = await result.response.text();
		return NextResponse.json({ response }, { status: 200 });
	} catch (error: any) {
		console.error("Error:", error);
		return NextResponse.json(
			{ error: "Something went wrong" },
			{ status: 500 }
		);
	}
}
