import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';

type Props = {
	open: boolean;
	onClose: () => void;
};

export default function MobileMenu({ open, onClose }: Props) {
	const panelRef = useRef<HTMLDivElement>(null);
	const firstLinkRef = useRef<HTMLAnchorElement>(null);

	useEffect(() => {
		function onKey(e: KeyboardEvent) {
			if (e.key === 'Escape') onClose();
		}
		if (open) {
			document.addEventListener('keydown', onKey);
			setTimeout(() => firstLinkRef.current?.focus(), 0);
		}
		return () => document.removeEventListener('keydown', onKey);
	}, [open, onClose]);

	return (
		<div
			className={`md:hidden fixed inset-0 z-40 ${open ? '' : 'pointer-events-none'}`}
			aria-hidden={!open}
		>
			{/* Backdrop */}
			<div
				className={`absolute inset-0 bg-black/50 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
				onClick={onClose}
			/>
			{/* Slide-down panel */}
			<div
				ref={panelRef}
				className={`absolute top-0 left-0 right-0 origin-top bg-gray-900 border-b border-gray-800 shadow-xl transform transition-all duration-200 ${
					open ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
				}`}
				role="dialog"
				aria-modal="true"
				aria-label="Mobile navigation"
			>
				<nav className="container-responsive py-3" role="menu">
					<ul className="grid gap-1">
						<li>
							<NavLink
								to="/"
								ref={firstLinkRef}
								role="menuitem"
								onClick={onClose}
								className={({ isActive }) =>
									`block w-full px-3 py-2 rounded-md text-sm font-medium ${
										isActive ? 'bg-purple-600 text-white' : 'text-gray-200 hover:text-white hover:bg-gray-800'
									}`
								}
							>
								Home
							</NavLink>
						</li>
						<li>
							<NavLink
								to="/markets"
								role="menuitem"
								onClick={onClose}
								className={({ isActive }) =>
									`block w-full px-3 py-2 rounded-md text-sm font-medium ${
										isActive ? 'bg-purple-600 text-white' : 'text-gray-200 hover:text-white hover:bg-gray-800'
									}`
								}
							>
								Markets
							</NavLink>
						</li>
						<li>
							<NavLink
								to="/profile"
								role="menuitem"
								onClick={onClose}
								className={({ isActive }) =>
									`block w-full px-3 py-2 rounded-md text-sm font-medium ${
										isActive ? 'bg-purple-600 text-white' : 'text-gray-200 hover:text-white hover:bg-gray-800'
									}`
								}
							>
								Profile
							</NavLink>
						</li>
						<li>
							<NavLink
								to="/blog"
								role="menuitem"
								onClick={onClose}
								className={({ isActive }) =>
									`block w-full px-3 py-2 rounded-md text-sm font-medium ${
										isActive ? 'bg-purple-600 text-white' : 'text-gray-200 hover:text-white hover:bg-gray-800'
									}`
								}
							>
								Blog
							</NavLink>
						</li>
					</ul>
				</nav>
			</div>
		</div>
	);
}
