import { v2 as cloudinary } from "cloudinary";
import { ArrowUpRight, Github, Mail, MessageSquare } from "lucide-react";
import Link from "next/link";
import GenieNav from "./components/genie-nav";
import HeroTextZoom from "./components/hero-text-zoom";
import SpacePlanets from "./components/space-planets";

export const revalidate = 3600;

const HERO_NAME = "Thamaraimanalan M";
const HERO_NAME_CHARS = Array.from(HERO_NAME).map((char, index, arr) => ({
	char,
	delay: `${(Math.abs(index - (arr.length - 1) / 2) * 0.048).toFixed(3)}s`,
	key: `${char}-${index}`,
}));

const contactLinks = [
	{
		label: "GitHub",
		handle: "mtm-x",
		href: "https://github.com/mtm-x",
		icon: Github,
		external: true,
	},
	{
		label: "Email",
		handle: "devthamaraimanalan.m@gmail.com",
		href: "mailto:devthamaraimanalan.m@gmail.com",
		icon: Mail,
		external: false,
	},
	{
		label: "Discord",
		handle: "mtm_xx",
		href: "https://discordapp.com/users/mtm-xx",
		icon: MessageSquare,
		external: true,
	},
];

interface PreviewPhoto {
	id: string;
	src: string;
}

function toThumbUrl(secureUrl: string): string {
	return secureUrl.replace(
		"/image/upload/",
		"/image/upload/f_auto,q_auto:good,c_fill,g_auto,w_520,h_650/",
	);
}

async function getPreviewPhotos(): Promise<PreviewPhoto[]> {
	const cloudName =
		process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ||
		process.env.CLOUDINARY_CLOUD_NAME;
	const apiKey = process.env.CLOUDINARY_API_KEY;
	const apiSecret = process.env.CLOUDINARY_API_SECRET;

	if (!cloudName || !apiKey || !apiSecret) {
		return [];
	}

	cloudinary.config({
		cloud_name: cloudName,
		api_key: apiKey,
		api_secret: apiSecret,
		secure: true,
	});

	try {
		const results = (await cloudinary.search
			.expression("folder:portfolio")
			.sort_by("created_at", "desc")
			.max_results(5)
			.execute()) as {
			resources?: Array<{ public_id: string; secure_url: string }>;
		};

		return (results.resources ?? []).map((item) => ({
			id: item.public_id,
			src: toThumbUrl(item.secure_url),
		}));
	} catch {
		return [];
	}
}

// 5-card symmetric fanned deck order: outer-left, inner-left, center, inner-right, outer-right
const FAN_SLOTS = [
	"z-10 -translate-x-[96px] translate-y-4 -rotate-[15deg] scale-[0.86] brightness-[0.72] sm:-translate-x-[176px] sm:translate-y-6 group-hover:-translate-x-[112px] sm:group-hover:-translate-x-[212px] group-hover:-rotate-[19deg] group-hover:brightness-95",
	"z-20 -translate-x-[50px] translate-y-1.5 -rotate-[7deg] scale-[0.93] brightness-[0.86] sm:-translate-x-[92px] sm:translate-y-2 group-hover:-translate-x-[60px] sm:group-hover:-translate-x-[112px] group-hover:-rotate-[10deg] group-hover:brightness-100",
	"z-30 translate-x-0 translate-y-0 rotate-0 scale-100 brightness-100 group-hover:-translate-y-2.5 group-hover:scale-[1.03]",
	"z-20 translate-x-[50px] translate-y-1.5 rotate-[7deg] scale-[0.93] brightness-[0.86] sm:translate-x-[92px] sm:translate-y-2 group-hover:translate-x-[60px] sm:group-hover:translate-x-[112px] group-hover:rotate-[10deg] group-hover:brightness-100",
	"z-10 translate-x-[96px] translate-y-4 rotate-[15deg] scale-[0.86] brightness-[0.72] sm:translate-x-[176px] sm:translate-y-6 group-hover:translate-x-[112px] sm:group-hover:translate-x-[212px] group-hover:rotate-[19deg] group-hover:brightness-95",
];

export default async function Home() {
	const photos = await getPreviewPhotos();

	return (
		<div id="top" className="relative min-h-[100svh] bg-black text-[#e6e6e3]">
			<SpacePlanets />
			<GenieNav />

			<main className="relative z-10 overflow-x-clip">
				{/* ─── Hero (Project Genie framing + slow-motion zoom-out entrance + scroll zoom) ─── */}
				<section className="relative flex min-h-[85svh] sm:min-h-[82svh] flex-col items-center justify-start px-5 pt-[36svh] sm:pt-[31svh] text-center">
					<HeroTextZoom>
						<h1
							aria-label={HERO_NAME}
							className="scifi-title-zoom whitespace-nowrap text-[clamp(1.9rem,7.4vw,6rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#f6f6f4] [text-shadow:0_4px_44px_rgba(0,0,0,0.92)]"
						>
							{HERO_NAME_CHARS.map((item) => (
								<span
									key={item.key}
									aria-hidden="true"
									style={{ animationDelay: item.delay }}
									className="scifi-char"
								>
									{item.char === " " ? "\u00A0" : item.char}
								</span>
							))}
						</h1>

						<p className="scifi-subtitle-rise mt-5 max-w-[300px] sm:max-w-2xl text-balance text-base leading-relaxed text-[#c6c6c2] sm:text-2xl [text-shadow:0_2px_28px_rgba(0,0,0,0.95)]">
							Just open source :) Embedded Software @ Linumiz
						</p>
					</HeroTextZoom>
				</section>

				{/* ─── Centered Photography & Contact (Strict Genie vertical axis, clean transparent) ─── */}
				<section id="photography" className="relative bg-transparent">
					<div className="mx-auto flex max-w-3xl flex-col items-center px-6 pb-28 pt-6 text-center sm:px-8 sm:pb-44 sm:pt-8">
						<h2 className="font-serif italic text-[clamp(2.5rem,5.4vw,4.25rem)] font-normal leading-[1.05] tracking-[-0.01em] text-[#f4f4f2] [text-shadow:0_4px_32px_rgba(0,0,0,0.95)]">
							Photography
						</h2>

						{/* Fanned photo deck + clean borderless thamarai.me link */}
						<a
							href="https://thamarai.me"
							target="_blank"
							rel="noreferrer"
							aria-label="Open photography archive at thamarai.me"
							className="group mt-10 flex w-full max-w-[340px] flex-col items-center rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8a23a] focus-visible:ring-offset-4 focus-visible:ring-offset-black sm:mt-12 sm:max-w-[560px]"
						>
							<div className="relative flex h-[220px] w-full items-center justify-center sm:h-[290px]">
								{photos.length > 0 ? (
									photos.map((photo, index) => (
										<div
											key={photo.id}
											className={`absolute h-[175px] w-[140px] overflow-hidden rounded-xl bg-zinc-950 shadow-[0_20px_50px_rgba(0,0,0,0.85)] ring-1 ring-white/15 transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[245px] sm:w-[196px] sm:rounded-2xl ${FAN_SLOTS[index] ?? FAN_SLOTS[2]}`}
										>
											<img
												src={photo.src}
												alt=""
												width={520}
												height={650}
												loading="lazy"
												decoding="async"
												className="h-full w-full object-cover"
											/>
										</div>
									))
								) : (
									<span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-[#f4f4f2] transition-transform duration-300 group-hover:scale-105">
										<ArrowUpRight className="h-5 w-5" strokeWidth={1.5} />
									</span>
								)}
							</div>

							<span className="mt-5 inline-flex items-center gap-1.5 text-sm tracking-[0.01em] text-[#a6a6b0] transition-colors duration-200 group-hover:text-[#f4f4f2]">
								<span>thamarai.me</span>
								<ArrowUpRight
									className="h-3.5 w-3.5 text-[#8a8a95] transition-[transform,color] duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e8a23a]"
									strokeWidth={1.5}
									aria-hidden="true"
								/>
							</span>
						</a>

						{/* Contact Directory (centered same axis below Photography) */}
						<div
							id="contact"
							className="mt-24 w-full max-w-xl scroll-mt-24 sm:mt-32"
						>
							<h2 className="text-2xl font-medium tracking-[-0.025em] text-[#f4f4f2] sm:text-3xl [text-shadow:0_2px_20px_rgba(0,0,0,0.9)]">
								Contact
							</h2>

							<ul className="mt-8 divide-y divide-white/10 border-y border-white/10 text-left">
								{contactLinks.map((item) => {
									const Icon = item.icon;
									return (
										<li key={item.label}>
											<Link
												href={item.href}
												target={item.external ? "_blank" : undefined}
												rel={item.external ? "noreferrer" : undefined}
												className="group flex min-h-[64px] items-center justify-between gap-4 py-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8a23a] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
											>
												<div className="flex min-w-0 items-center gap-4">
													<Icon
														className="h-4 w-4 shrink-0 text-[#a1a1aa] transition-colors duration-150 group-hover:text-[#e8a23a]"
														strokeWidth={1.5}
														aria-hidden="true"
													/>
													<div className="min-w-0">
														<p className="text-sm font-medium text-[#e8e8e5] transition-colors duration-150 group-hover:text-white">
															{item.label}
														</p>
														<p className="truncate text-sm text-[#92929c] transition-colors duration-150 group-hover:text-[#c2c2ca]">
															{item.handle}
														</p>
													</div>
												</div>
												<ArrowUpRight
													className="h-4 w-4 shrink-0 text-[#7d7d88] transition-[transform,color] duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e8a23a]"
													strokeWidth={1.5}
													aria-hidden="true"
												/>
											</Link>
										</li>
									);
								})}
							</ul>
						</div>
					</div>
				</section>
			</main>

			<footer className="site-footer relative z-10 overflow-hidden bg-transparent">
				<div className="mx-auto max-w-6xl px-6 sm:px-8">
					<div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 sm:flex-row">
						<p className="text-xs text-[#8a8a95]">
							© {new Date().getFullYear()} Thamaraimanalan M
						</p>
						<div className="flex items-center gap-6">
							<a
								href="https://thamarai.me"
								target="_blank"
								rel="noreferrer"
								className="group inline-flex min-h-[44px] items-center gap-1 rounded-sm text-xs text-[#9c9ca6] transition-colors duration-150 hover:text-[#f4f4f2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8a23a] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
							>
								<span>thamarai.me</span>
								<ArrowUpRight
									className="h-3 w-3 text-[#7d7d88] transition-[transform,color] duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e8a23a]"
									strokeWidth={1.5}
									aria-hidden="true"
								/>
							</a>
							<a
								href="#top"
								className="inline-flex min-h-[44px] items-center rounded-sm text-xs text-[#9c9ca6] transition-colors duration-150 hover:text-[#f4f4f2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8a23a] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
							>
								Back to top ↑
							</a>
						</div>
					</div>
				</div>

				{/* Oversized editorial wordmark anchored across the bottom horizon */}
				<div
					aria-hidden="true"
					className="footer-wordmark-wrap pointer-events-none select-none overflow-hidden px-2 pt-8 text-center sm:pt-12"
				>
					<p className="footer-wordmark bg-gradient-to-b from-[#f4f4f2]/35 via-[#c4d2ff]/18 to-[#1c286c]/5 bg-clip-text font-serif italic font-normal leading-[0.88] tracking-[-0.04em] text-transparent text-[clamp(4.6rem,23.5vw,21rem)] -mb-[0.12em]">
						thamarai
					</p>
				</div>
			</footer>
		</div>
	);
}
