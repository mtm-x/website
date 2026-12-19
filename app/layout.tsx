import "../global.css";
import type { Metadata } from "next";
import { Google_Sans, Instrument_Serif } from "next/font/google";
import { Analytics } from "./components/analytics";

export const metadata: Metadata = {
	title: {
		default: "Thamaraimanalan M",
		template: "%s | Thamaraimanalan M",
	},
	description:
		"Interested in embedded systems, the Linux kernel, and photography.",
	openGraph: {
		title: "Thamaraimanalan M",
		description:
			"Interested in embedded systems, the Linux kernel, and photography.",
		url: "https://thamarai.dev",
		siteName: "Thamaraimanalan M",
		locale: "en-US",
		type: "website",
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	icons: {
		shortcut: "/favicon.ico",
		icon: "/favicon.ico",
	},
};

const googleSans = Google_Sans({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-google-sans",
});

const instrumentSerif = Instrument_Serif({
	subsets: ["latin"],
	weight: "400",
	style: "italic",
	variable: "--font-serif",
});

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html
			lang="en"
			className={[googleSans.variable, instrumentSerif.variable].join(" ")}
		>
			<head>
				<Analytics />
				<script
					// Pre-hydration scroll progress fallback for browsers without CSS animation-timeline: scroll()
					// biome-ignore lint/security/noDangerouslySetInnerHtml: static inline scroll progress polyfill
					dangerouslySetInnerHTML={{
						__html:
							"(()=>{try{if(window.CSS&&CSS.supports&&CSS.supports('animation-timeline','scroll()'))return;const r=document.documentElement;let f=0;const u=()=>{f=0;const m=Math.max(r.scrollHeight-window.innerHeight,1);const y=window.scrollY||r.scrollTop||0;const p=Math.min(Math.max(y/m,0),1);r.style.setProperty('--sp',p.toFixed(4));};const s=()=>{if(!f)f=requestAnimationFrame(u);};u();document.addEventListener('DOMContentLoaded',u,{once:true});addEventListener('scroll',s,{passive:true});addEventListener('touchmove',s,{passive:true});addEventListener('resize',u,{passive:true});addEventListener('load',u,{passive:true});addEventListener('pageshow',u,{passive:true});}catch(e){}})();",
					}}
				/>
			</head>
			<body className="bg-black font-sans text-[#e6e6e3] antialiased selection:bg-white/20 selection:text-white">
				{children}
			</body>
		</html>
	);
}
