"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ModeToggle } from "../modetoggle";

export default function MainHeader() {
	const [isScrolled, setIsScrolled] = React.useState(false);

	React.useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 0);
		};
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<header
			className={`fixed top-0 z-50 w-full transition-all duration-200 ${
				isScrolled ? "bg-background/60 backdrop-blur-md" : ""
			}`}>
			<div className="container flex h-16 items-center justify-between px-4 md:px-6">
				<Link href="/" className="flex items-center gap-2 group">
					<div className="relative">
						<div className="absolute -inset-0.5 bg-gradient-to-r from-[#18CCFC] via-[#6344F5] to-[#AE48FF] rounded-md blur-sm opacity-25 group-hover:opacity-50 transition-all duration-500"></div>

						<div className="relative w-8 h-8 rounded-md bg-slate-950 flex items-center justify-center border border-slate-800/50 group-hover:border-[#18CCFC]/50 transition-colors duration-300">
							<div className="absolute inset-0 rounded-md bg-gradient-to-r from-[#18CCFC]/10 via-[#6344F5]/10 to-[#AE48FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

							<svg
								className="w-5 h-5 text-[#18CCFC] transform group-hover:scale-105 group-hover:rotate-3 transition-all duration-300"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor">
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={1.5}
									d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
								/>
							</svg>
						</div>
					</div>

					<div className="flex flex-col">
						<h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#18CCFC] via-[#6344F5] to-[#AE48FF]">
							ChatNova
						</h1>
						<span className="text-[9px] text-neutral-400 tracking-wider uppercase">
							AI Assistant
						</span>
					</div>
				</Link>

				<nav className="hidden gap-6 md:flex justify-center  items-center">
					<Link
						href="/"
						className="text-sm text-gray-500 dark:text-white font-medium hover:text-primary">
						Home{" "}
					</Link>
					<Link
						href="/chat"
						className="text-sm text-gray-500 dark:text-white font-medium hover:text-primary">
						Chat
					</Link>
					<Link
						href="/pricing"
						className="text-sm text-gray-500 dark:text-white font-medium hover:text-primary">
						Pricing
					</Link>
					<Link
						href="/"
						className="text-sm text-gray-500 dark:text-white font-medium hover:text-primary">
						FAQ
					</Link>
				</nav>
				<div className="hidden gap-4 md:flex">
					<ModeToggle />
				</div>
				<Sheet>
					<SheetTrigger asChild>
						<Button variant="ghost" size="icon" className="md:hidden">
							<Menu className="h-6 w-6" />
						</Button>
					</SheetTrigger>
					<SheetContent>
						<nav className="flex flex-col gap-4  items-center justify-center">
							<Link href="/" className="text-sm font-medium">
								Home
							</Link>
							<Link href="/chat" className="text-sm font-medium">
								Chat
							</Link>
							<Link href="/pricing" className="text-sm font-medium">
								pricing
							</Link>
							<Link href="/" className="text-sm font-medium">
								FAQ
							</Link>
						</nav>
							<ModeToggle />
					</SheetContent>
				</Sheet>
			</div>
		</header>
	);
}
