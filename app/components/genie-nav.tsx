"use client";

import { Github, Mail } from "lucide-react";
import Link from "next/link";

const navItems = [
	{ label: "Photography", href: "#photography" },
	{ label: "Contact", href: "#contact" },
];

export default function GenieNav() {
	return (
		<header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-black/95 via-black/60 to-transparent">
			<div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8">
				<a
					href="#top"
					className="inline-flex min-h-[44px] items-center rounded-sm text-sm font-medium tracking-[-0.01em] text-[#e6e6e3] transition-colors duration-150 hover:text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8a23a] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
				>
					thamarai.dev
				</a>

				<nav aria-label="Primary" className="hidden items-center gap-8 sm:flex">
					{navItems.map((item) => (
						<a
							key={item.href}
							href={item.href}
							className="inline-flex min-h-[44px] items-center rounded-sm text-sm text-[#9b9b96] transition-colors duration-150 hover:text-[#f4f4f2] [text-shadow:0_1px_12px_rgba(0,0,0,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8a23a] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
						>
							{item.label}
						</a>
					))}
				</nav>

				<div className="flex items-center gap-1">
					<Link
						href="https://github.com/mtm-x"
						target="_blank"
						rel="noreferrer"
						aria-label="GitHub"
						className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#9b9b96] transition-colors duration-150 hover:text-[#f4f4f2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8a23a] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
					>
						<Github className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
					</Link>
					<Link
						href="mailto:devthamaraimanalan.m@gmail.com"
						aria-label="Email"
						className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#9b9b96] transition-colors duration-150 hover:text-[#f4f4f2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8a23a] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
					>
						<Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
					</Link>
				</div>
			</div>
		</header>
	);
}
