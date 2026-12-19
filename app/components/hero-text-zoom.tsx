export default function HeroTextZoom({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="scroll-hero-zoom mx-auto flex max-w-6xl flex-col items-center origin-center will-change-[transform,opacity]">
			{children}
		</div>
	);
}
