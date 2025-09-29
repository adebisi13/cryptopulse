import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import MobileMenu from './MobileMenu';

const linkClasses = ({ isActive }: { isActive: boolean }) =>
	`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
		isActive ? 'bg-purple-600 text-white' : 'text-gray-300 hover:text-white hover:bg-gray-800'
	}`;

export default function Navbar() {
	const [open, setOpen] = useState(false);

	return (
		<header className="bg-gray-900/80 backdrop-blur border-b border-gray-800">
			<nav className="container-responsive flex items-center justify-between h-14" aria-label="Primary">
				<div className="flex items-center gap-3">
					<div className="h-8 w-8 rounded bg-purple-600" />
					<span className="font-semibold">CryptoPulse</span>
				</div>

				{/* Desktop links */}
				<div className="hidden md:flex items-center gap-1">
					<NavLink to="/" className={linkClasses} end>
						Home
					</NavLink>
					<NavLink to="/markets" className={linkClasses}>Markets</NavLink>
					<NavLink to="/profile" className={linkClasses}>Profile</NavLink>
					<NavLink to="/blog" className={linkClasses}>Blog</NavLink>
				</div>

				{/* Mobile hamburger */}
				<button
					className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-600"
					onClick={() => setOpen((v) => !v)}
					aria-label="Toggle navigation menu"
					aria-expanded={open}
					aria-controls="mobile-menu"
				>
					{/* Icon */}
					<span className="sr-only">Open main menu</span>
					<svg
						className={`h-6 w-6 transition-transform ${open ? 'rotate-90' : ''}`}
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true"
					>
						{open ? (
							<path d="M6 18L18 6M6 6l12 12" />
						) : (
							<>
								<path d="M4 6h16" />
								<path d="M4 12h16" />
								<path d="M4 18h16" />
							</>
						)}
					</svg>
				</button>
			</nav>

			{/* Mobile Menu Panel */}
			<div id="mobile-menu">
				<MobileMenu open={open} onClose={() => setOpen(false)} />
			</div>
		</header>
	);
}
