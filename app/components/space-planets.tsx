"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";

interface PlanetConfig {
	id: string;
	src: string;
	positionClass: string;
	sizeClass: string;
	aspectClass?: string;
	zClass: string;
	visibilityClass?: string;
	opacity: number;
	/** Soft CSS radial ambient spill behind orb (zero live blur filters) */
	glowColor?: string;
	glowSize?: string;
	/** Subtle curved rim sheen overlay for sharp sphere orbs */
	rimSheen?: boolean;
	/** Desktop scroll dolly values across full document scroll (0 -> 1) */
	txDesktop: string;
	tyDesktop: string;
	scaleDeltaDesktop: number;
	fadeStartDesktop: number;
	fadeEndDesktop: number;
	opMidDesktop: number;
	opEndDesktop: number;
	/** Mobile scroll dolly values across full document scroll (0 -> 1) */
	txMobile?: string;
	tyMobile?: string;
	scaleDeltaMobile?: number;
	fadeStartMobile?: number;
	fadeEndMobile?: number;
	opMidMobile?: number;
	opEndMobile?: number;
	mouseFactor: number;
	floatDuration: string;
	floatDelay: string;
	floatClass: string;
	priority?: boolean;
}

/**
 * 10 unique celestial bodies mapped 1-to-1 to Project Genie's tight cluster,
 * depth hierarchy, ambient color spill, and scroll-driven 3D camera dolly zoom.
 * Scroll motion runs via native CSS Scroll-Driven Animations (or a 0ms pre-hydration
 * --sp fallback in layout.tsx), so planets move immediately even before React hydrates.
 */
const PLANETS: PlanetConfig[] = [
	// ─── Deep distant depth bridge orbs (desktop/tablet arc above headline)
	{
		id: "uranus",
		src: "/planets/uranus-ice.webp",
		positionClass: "left-[43%] top-[14%] lg:left-[44%] lg:top-[13%]",
		sizeClass: "w-[28px] lg:w-[34px]",
		zClass: "z-[1]",
		visibilityClass: "hidden sm:block",
		opacity: 0.72,
		glowColor: "rgba(130, 210, 224, 0.24)",
		glowSize: "210%",
		txDesktop: "-3vw",
		tyDesktop: "-24lvh",
		scaleDeltaDesktop: 0.28,
		fadeStartDesktop: 0.52,
		fadeEndDesktop: 1.05,
		opMidDesktop: 0.65,
		opEndDesktop: 0.05,
		mouseFactor: 8,
		floatDuration: "24s",
		floatDelay: "-3s",
		floatClass: "planet-float-a",
	},
	{
		id: "titan",
		src: "/planets/titan-haze.webp",
		positionClass: "left-[56%] top-[16%] lg:left-[57%] lg:top-[15%]",
		sizeClass: "w-[44px] lg:w-[54px]",
		zClass: "z-[1]",
		visibilityClass: "hidden sm:block",
		opacity: 0.82,
		glowColor: "rgba(222, 184, 96, 0.24)",
		glowSize: "200%",
		txDesktop: "5vw",
		tyDesktop: "-28lvh",
		scaleDeltaDesktop: 0.36,
		fadeStartDesktop: 0.52,
		fadeEndDesktop: 1.05,
		opMidDesktop: 0.74,
		opEndDesktop: 0.06,
		mouseFactor: 11,
		floatDuration: "22s",
		floatDelay: "-8s",
		floatClass: "planet-float-b",
	},
	{
		id: "mercury",
		src: "/planets/mercury-slate.webp",
		positionClass: "left-[66%] top-[20%] lg:left-[67%] lg:top-[19%]",
		sizeClass: "w-[20px] lg:w-[24px]",
		zClass: "z-[1]",
		visibilityClass: "hidden sm:block",
		opacity: 0.68,
		glowColor: "rgba(195, 200, 215, 0.22)",
		glowSize: "220%",
		txDesktop: "8vw",
		tyDesktop: "-20lvh",
		scaleDeltaDesktop: 0.24,
		fadeStartDesktop: 0.48,
		fadeEndDesktop: 1.0,
		opMidDesktop: 0.58,
		opEndDesktop: 0,
		mouseFactor: 7,
		floatDuration: "26s",
		floatDelay: "-1s",
		floatClass: "planet-float-a",
	},

	// ─── Midground hero orbs framing the headline tightly
	{
		id: "pluto",
		src: "/planets/pluto-heart.webp",
		positionClass:
			"right-[3%] top-[23%] sm:right-[16%] sm:top-[21%] lg:right-[15%] lg:top-[22%]",
		sizeClass: "w-[56px] sm:w-[80px] lg:w-[92px]",
		zClass: "z-[3]",
		opacity: 0.88,
		glowColor: "rgba(216, 188, 172, 0.2)",
		glowSize: "190%",
		rimSheen: true,
		txDesktop: "15vw",
		tyDesktop: "-23lvh",
		scaleDeltaDesktop: 0.46,
		fadeStartDesktop: 0.55,
		fadeEndDesktop: 1.15,
		opMidDesktop: 0.82,
		opEndDesktop: 0.22,
		txMobile: "17vw",
		tyMobile: "-22lvh",
		scaleDeltaMobile: 0.34,
		fadeStartMobile: 0.45,
		fadeEndMobile: 0.95,
		opMidMobile: 0.62,
		opEndMobile: 0,
		mouseFactor: 15,
		floatDuration: "20s",
		floatDelay: "-6s",
		floatClass: "planet-float-b",
	},
	{
		id: "earth",
		src: "/planets/earth-marble.webp",
		positionClass:
			"left-[4%] top-[14%] sm:left-[12%] sm:top-[18%] lg:left-[14%] lg:top-[17%]",
		sizeClass: "w-[96px] sm:w-[152px] lg:w-[178px]",
		zClass: "z-[4]",
		opacity: 0.96,
		glowColor: "rgba(72, 156, 240, 0.34)",
		glowSize: "190%",
		rimSheen: true,
		txDesktop: "-18vw",
		tyDesktop: "-30lvh",
		scaleDeltaDesktop: 0.56,
		fadeStartDesktop: 0.55,
		fadeEndDesktop: 1.15,
		opMidDesktop: 0.88,
		opEndDesktop: 0.24,
		txMobile: "-20vw",
		tyMobile: "-28lvh",
		scaleDeltaMobile: 0.4,
		fadeStartMobile: 0.45,
		fadeEndMobile: 0.95,
		opMidMobile: 0.72,
		opEndMobile: 0,
		mouseFactor: 20,
		floatDuration: "18s",
		floatDelay: "-2s",
		floatClass: "planet-float-a",
		priority: true,
	},
	{
		id: "gargantua",
		src: "/planets/gargantua-blackhole.webp",
		aspectClass: "aspect-[1024/680]",
		positionClass:
			"right-[-18%] top-[9%] sm:right-[4%] sm:top-[6%] lg:right-[6%] lg:top-[5%]",
		sizeClass: "w-[205px] sm:w-[290px] lg:w-[350px]",
		zClass: "z-[4]",
		opacity: 0.98,
		glowColor: "rgba(232, 146, 58, 0.28)",
		glowSize: "155%",
		txDesktop: "20vw",
		tyDesktop: "-33lvh",
		scaleDeltaDesktop: 0.52,
		fadeStartDesktop: 0.55,
		fadeEndDesktop: 1.12,
		opMidDesktop: 0.88,
		opEndDesktop: 0.16,
		txMobile: "22vw",
		tyMobile: "-30lvh",
		scaleDeltaMobile: 0.38,
		fadeStartMobile: 0.42,
		fadeEndMobile: 0.92,
		opMidMobile: 0.68,
		opEndMobile: 0,
		mouseFactor: 22,
		floatDuration: "22s",
		floatDelay: "-7s",
		floatClass: "planet-float-b",
		priority: true,
	},
	{
		id: "mars",
		src: "/planets/mars-desert.webp",
		positionClass:
			"right-[-2%] top-[46%] sm:right-[6%] sm:top-[36%] lg:right-[7%] lg:top-[35%]",
		sizeClass: "w-[74px] sm:w-[106px] lg:w-[122px]",
		zClass: "z-[3]",
		opacity: 0.9,
		glowColor: "rgba(202, 102, 54, 0.24)",
		glowSize: "175%",
		txDesktop: "18vw",
		tyDesktop: "-22lvh",
		scaleDeltaDesktop: 0.46,
		fadeStartDesktop: 0.48,
		fadeEndDesktop: 1.05,
		opMidDesktop: 0.74,
		opEndDesktop: 0.08,
		txMobile: "20vw",
		tyMobile: "-20lvh",
		scaleDeltaMobile: 0.34,
		fadeStartMobile: 0.38,
		fadeEndMobile: 0.85,
		opMidMobile: 0.56,
		opEndMobile: 0,
		mouseFactor: 18,
		floatDuration: "21s",
		floatDelay: "-4s",
		floatClass: "planet-float-a",
	},

	// ─── Giant foreground camera-dolly orbs (huge zoom-out on scroll)
	{
		id: "neptune-bokeh",
		src: "/planets/neptune-bokeh.webp",
		positionClass:
			"left-[-24%] top-[-11%] sm:left-[2%] sm:top-[-24%] lg:left-[5%] lg:top-[-26%]",
		sizeClass: "w-[260px] sm:w-[410px] lg:w-[475px]",
		zClass: "z-[6]",
		opacity: 0.9,
		glowColor: "rgba(48, 106, 232, 0.34)",
		glowSize: "165%",
		txDesktop: "-23vw",
		tyDesktop: "-44lvh",
		scaleDeltaDesktop: 0.76,
		fadeStartDesktop: 0.42,
		fadeEndDesktop: 0.98,
		opMidDesktop: 0.65,
		opEndDesktop: 0,
		txMobile: "-26vw",
		tyMobile: "-40lvh",
		scaleDeltaMobile: 0.52,
		fadeStartMobile: 0.34,
		fadeEndMobile: 0.82,
		opMidMobile: 0.5,
		opEndMobile: 0,
		mouseFactor: 36,
		floatDuration: "24s",
		floatDelay: "-5s",
		floatClass: "planet-float-b",
		priority: true,
	},
	{
		id: "saturn",
		src: "/planets/saturn-hero.webp",
		positionClass:
			"left-[-18%] top-[55%] sm:left-[8%] sm:top-[50%] lg:left-[10%] lg:top-[48%]",
		sizeClass: "w-[285px] sm:w-[400px] lg:w-[480px]",
		zClass: "z-[6]",
		opacity: 1,
		glowColor: "rgba(74, 106, 214, 0.34)",
		glowSize: "155%",
		txDesktop: "-23vw",
		tyDesktop: "-15lvh",
		scaleDeltaDesktop: 0.72,
		fadeStartDesktop: 0.6,
		fadeEndDesktop: 1.3,
		opMidDesktop: 0.95,
		opEndDesktop: 0.46,
		txMobile: "-26vw",
		tyMobile: "-14lvh",
		scaleDeltaMobile: 0.48,
		fadeStartMobile: 0.28,
		fadeEndMobile: 0.85,
		opMidMobile: 0.52,
		opEndMobile: 0,
		mouseFactor: 32,
		floatDuration: "16s",
		floatDelay: "-4s",
		floatClass: "planet-float-a",
		priority: true,
	},
	{
		id: "jupiter-bokeh",
		src: "/planets/jupiter-bokeh.webp",
		positionClass:
			"right-[-34%] top-[53%] sm:right-[-6%] sm:top-[40%] lg:right-[-4%] lg:top-[38%]",
		sizeClass: "w-[325px] sm:w-[560px] lg:w-[690px]",
		zClass: "z-[7]",
		opacity: 1,
		glowColor: "rgba(218, 152, 74, 0.28)",
		glowSize: "155%",
		txDesktop: "28vw",
		tyDesktop: "-12lvh",
		scaleDeltaDesktop: 0.92,
		fadeStartDesktop: 0.54,
		fadeEndDesktop: 1.25,
		opMidDesktop: 0.92,
		opEndDesktop: 0.36,
		txMobile: "30vw",
		tyMobile: "-11lvh",
		scaleDeltaMobile: 0.66,
		fadeStartMobile: 0.28,
		fadeEndMobile: 0.85,
		opMidMobile: 0.52,
		opEndMobile: 0,
		mouseFactor: 44,
		floatDuration: "25s",
		floatDelay: "-9s",
		floatClass: "planet-float-a",
		priority: true,
	},
];

function planetStyleVars(planet: PlanetConfig): CSSProperties {
	return {
		"--op": planet.opacity,
		"--tx-d": planet.txDesktop,
		"--ty-d": planet.tyDesktop,
		"--sd-d": planet.scaleDeltaDesktop,
		"--fs-d": planet.fadeStartDesktop,
		"--fe-d": planet.fadeEndDesktop,
		"--op-mid-d": planet.opMidDesktop,
		"--op-end-d": planet.opEndDesktop,
		"--tx-m": planet.txMobile ?? planet.txDesktop,
		"--ty-m": planet.tyMobile ?? planet.tyDesktop,
		"--sd-m": planet.scaleDeltaMobile ?? planet.scaleDeltaDesktop,
		"--fs-m": planet.fadeStartMobile ?? planet.fadeStartDesktop,
		"--fe-m": planet.fadeEndMobile ?? planet.fadeEndDesktop,
		"--op-mid-m": planet.opMidMobile ?? planet.opMidDesktop,
		"--op-end-m": planet.opEndMobile ?? planet.opEndDesktop,
	} as CSSProperties;
}

export default function SpacePlanets() {
	const containerRef = useRef<HTMLDivElement>(null);
	const starCanvasRef = useRef<HTMLCanvasElement>(null);
	const starMouseRef = useRef<HTMLDivElement>(null);
	const mouseRefs = useRef<(HTMLDivElement | null)[]>([]);

	useEffect(() => {
		const container = containerRef.current;
		const canvas = starCanvasRef.current;
		const starMouse = starMouseRef.current;
		if (!container || !canvas || !starMouse) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
		let reducedMotion = motionQuery.matches;

		let width = 0;
		let height = 0;
		let isMobile = window.innerWidth < 640;

		const drawStaticStars = () => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const canvasH = Math.ceil(height * 1.18);
			canvas.width = Math.floor(width * dpr);
			canvas.height = Math.floor(canvasH * dpr);
			canvas.style.width = `${width}px`;
			canvas.style.height = `${canvasH}px`;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, width, canvasH);

			const count = isMobile ? 55 : 130;
			for (let i = 0; i < count; i++) {
				const mag = Math.random();
				const r = mag > 0.93 ? 1.25 : mag > 0.7 ? 0.85 : 0.5;
				const alpha = mag > 0.93 ? 0.7 : mag > 0.7 ? 0.36 : 0.16;
				ctx.fillStyle = `rgba(238, 242, 250, ${alpha})`;
				ctx.beginPath();
				ctx.arc(
					Math.random() * width,
					Math.random() * canvasH,
					r,
					0,
					Math.PI * 2,
				);
				ctx.fill();
			}
		};

		const applySize = (force: boolean) => {
			const nextW = window.innerWidth;
			const nextH = container.clientHeight || window.innerHeight;
			// Ignore mobile browser toolbar collapse/expand so we never re-allocate the starfield canvas mid-scroll
			if (!force && nextW === width) {
				return;
			}
			width = nextW;
			height = nextH;
			isMobile = nextW < 640;
			drawStaticStars();
		};

		const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
		let rafMouse = 0;

		const applyMouse = () => {
			const mul = reducedMotion || isMobile ? 0 : 1;
			starMouse.style.transform = `translate3d(${(mouse.x * 8 * mul).toFixed(1)}px, ${(mouse.y * 8 * mul).toFixed(1)}px, 0)`;
			for (let i = 0; i < PLANETS.length; i++) {
				const el = mouseRefs.current[i];
				if (!el) continue;
				const f = PLANETS[i].mouseFactor * mul;
				el.style.transform = `translate3d(${(mouse.x * f).toFixed(1)}px, ${(mouse.y * f).toFixed(1)}px, 0)`;
			}
		};

		const tickMouse = () => {
			const dx = mouse.tx - mouse.x;
			const dy = mouse.ty - mouse.y;
			mouse.x += dx * 0.08;
			mouse.y += dy * 0.08;
			applyMouse();
			if (Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002) {
				rafMouse = window.requestAnimationFrame(tickMouse);
			} else {
				mouse.x = mouse.tx;
				mouse.y = mouse.ty;
				applyMouse();
				rafMouse = 0;
			}
		};

		const onPointerMove = (e: PointerEvent) => {
			if (e.pointerType !== "mouse" || isMobile || reducedMotion) return;
			mouse.tx = (e.clientX / window.innerWidth - 0.5) * -2;
			mouse.ty = (e.clientY / window.innerHeight - 0.5) * -2;
			if (!rafMouse) {
				rafMouse = window.requestAnimationFrame(tickMouse);
			}
		};

		const onResize = () => {
			applySize(false);
			if (isMobile) {
				mouse.x = 0;
				mouse.y = 0;
				applyMouse();
			}
		};

		const onMotionChange = (e: MediaQueryListEvent) => {
			reducedMotion = e.matches;
			applyMouse();
		};

		applySize(true);

		window.addEventListener("resize", onResize, { passive: true });
		window.addEventListener("pointermove", onPointerMove, { passive: true });
		motionQuery.addEventListener("change", onMotionChange);

		return () => {
			if (rafMouse) window.cancelAnimationFrame(rafMouse);
			window.removeEventListener("resize", onResize);
			window.removeEventListener("pointermove", onPointerMove);
			motionQuery.removeEventListener("change", onMotionChange);
		};
	}, []);

	return (
		<div
			ref={containerRef}
			className="fixed inset-x-0 top-0 z-0 h-[100lvh] overflow-hidden bg-black pointer-events-none select-none"
			aria-hidden="true"
		>
			{/* Starfield layer (outer = CSS scroll-driven, inner = desktop mouse parallax) */}
			<div className="scroll-stars absolute inset-x-0 top-0 origin-center will-change-transform">
				<div ref={starMouseRef}>
					<canvas ref={starCanvasRef} className="block" />
				</div>
			</div>

			{/* Subtle pure-CSS diagonal shooting stars behind planets/content */}
			<div className="shooting-star z-[2]" />
			<div className="shooting-star shooting-star--b z-[2]" />

			{/* Subtle bottom midnight-indigo atmospheric wash rising on scroll */}
			<div
				style={{
					background:
						"radial-gradient(ellipse 96% 68% at 50% 105%, rgba(28, 40, 108, 0.72) 0%, rgba(12, 18, 56, 0.44) 46%, rgba(4, 6, 18, 0.14) 70%, transparent 86%)",
				}}
				className="scroll-wash absolute inset-x-0 bottom-0 z-[2] h-[72%] will-change-[transform,opacity]"
			/>

			{/* 10 unique celestial bodies with ambient radial spill halos */}
			{PLANETS.map((planet, index) => (
				<div
					key={planet.id}
					style={planetStyleVars(planet)}
					className={`scroll-orb absolute origin-center will-change-[transform,opacity] ${planet.zClass} ${planet.visibilityClass ?? ""} ${planet.aspectClass ?? "aspect-square"} ${planet.positionClass} ${planet.sizeClass}`}
				>
					<div
						ref={(el) => {
							mouseRefs.current[index] = el;
						}}
						className="relative h-full w-full"
					>
						{planet.glowColor ? (
							<div
								style={{
									width: planet.glowSize ?? "180%",
									aspectRatio: "1 / 1",
									background: `radial-gradient(circle, ${planet.glowColor} 0%, transparent 62%)`,
								}}
								className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
							/>
						) : null}

						<div
							style={{
								animationDuration: planet.floatDuration,
								animationDelay: planet.floatDelay,
							}}
							className={`relative h-full w-full ${planet.floatClass}`}
						>
							<img
								src={planet.src}
								alt=""
								width={800}
								height={800}
								decoding="async"
								fetchPriority={planet.priority ? "high" : "auto"}
								className="h-full w-full object-contain"
							/>
							{planet.rimSheen ? (
								<div
									style={{
										background:
											"radial-gradient(circle at 26% 24%, rgba(210, 234, 255, 0.22) 0%, transparent 52%)",
										boxShadow: "inset 2px 2px 14px rgba(190, 224, 255, 0.28)",
									}}
									className="pointer-events-none absolute inset-[3%] rounded-full"
								/>
							) : null}
						</div>
					</div>
				</div>
			))}
		</div>
	);
}
