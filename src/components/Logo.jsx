import { BusFrontIcon } from "lucide-react";

const Logo = () => {
	return (
		<div className="flex items-center space-x-3 group cursor-pointer">
			<div className="relative rounded-xl flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 size-10 sm:size-12 bg-primary">
				<BusFrontIcon className="size-3/5 text-primary-content" />
			</div>

			<div className="relative">
				<p className="text-xl sm:text-2xl font-bold text-base-content group-hover:text-primary transition-all duration-500">
					Bus Tracking App
				</p>

				{/* Underline Effect */}
				<div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-500 ease-out" />
			</div>
		</div>
	);
};

export default Logo;
