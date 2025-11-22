// Elegant white blurry fade overlay for atmosphere effect
export default function FadeOverlay({ visible }) {
	return (
		<div
			className="fixed inset-0 z-50 pointer-events-none"
			style={{
				opacity: visible ? 1 : 0,
				transition: 'opacity 1s cubic-bezier(0.4,0,0.2,1)',
				background: 'radial-gradient(circle at 50% 60%, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.3) 60%, rgba(255,255,255,0) 100%)',
				backdropFilter: 'blur(24px)',
			}}
		/>
	);
}
