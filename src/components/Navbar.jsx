import { LogOutIcon, MoonIcon, SunIcon } from "lucide-react";
import Logo from "./Logo";
import { Link } from "react-router";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
	return (
		<nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full px-4">
			<div
				className="flex items-center justify-between gap-4 px-3 sm:px-6 py-3 rounded-2xl border border-base-content/30 shadow-xl backdrop-blur-3xl"
			>
				{/* Logo */}
				<Link
					to="/home"
					className="animate-in fade-in duration-500 delay-200 flex items-center gap-4 group"
				>
					<Logo />
				</Link>

				{/* Buttons */}
				<div className="flex items-center gap-3">
					<ThemeToggle />

					{/* Logout Button */}
					<Link to="/">
					<button
						// onClick={logOutMutation}
						className="group relative flex items-center justify-center gap-2 h-12 px-3.25 sm:px-4 cursor-pointer rounded-2xl border transition-all duration-300 bg-base-300/70 border-base-content/20 hover:border-red-500 hover:scale-110"
						aria-label="Logout"
					>
						<div className="flex items-center justify-center transition-all duration-300 text-base-content/70 group-hover:text-red-500">
							<LogOutIcon className="size-5" />
						</div>
						<span className="hidden sm:inline text-sm font-medium text-base-content/70 group-hover:text-red-500 transition-colors duration-300">
							Logout
						</span>

						{/* Tooltip */}
						{/* <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-pre rounded-md bg-red-500 px-3 py-1.5 text-sm font-semibold text-white shadow-lg opacity-0 group-hover:opacity-100 duration-200 pointer-events-none">
							Logout
						</div> */}
					</button>
					</Link>
				</div>
			</div>
		</nav>
	);
}
