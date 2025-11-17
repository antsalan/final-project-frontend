// BusCard.jsx

import { BusFrontIcon, Clock, ChevronRightIcon, UsersIcon, UsersRoundIcon } from "lucide-react";
import { Link } from "react-router-dom";

const BusCard = ({ bus, getOccupancyInfo }) => {
	// Uses the passed-in function to determine styling and status
	const occupancyInfo = getOccupancyInfo(bus.occupancy, bus.capacity);
	const isArrivingSoon = parseInt(bus.arrivalTime) <= 2;

	return (
		// Link to the bus detail page using the bus number
		<Link to={`/bus/${bus.number}`} key={bus.number}>
			<div className="card bg-base-100 shadow-xl rounded-2xl border-2 border-transparent hover:border-primary transition-all duration-300 overflow-hidden group mb-4">
				<div className="p-4 grid grid-cols-1 sm:grid-cols-[1fr_2fr_max-content] md:grid-cols-[1fr_3fr_max-content] gap-4 items-center relative z-10">
					{/* Arrival time section */}
					<div className="flex items-center gap-2 lg:gap-4 justify-center sm:justify-start">
						<Clock
							className={`size-8 text-primary shrink-0 ${
								isArrivingSoon ? "animate-pulse" : ""
							}`}
						/>
						<div>
							<p className="text-2xl lg:text-3xl font-extrabold text-primary leading-tight">
								{bus.arrivalTime.split(" ")[0]}
							</p>
							<p className="text-sm font-medium text-primary/80 -mt-1">
								{bus.arrivalTime.split(" ")[1]}
							</p>
						</div>
					</div>

					{/* Main Bus Info & Occupancy */}
					<div className="flex flex-col sm:flex-row sm:justify-between sm:items-center w-full gap-4 sm:gap-8 order-3 sm:order-2">
						{/* Bus Number & Type */}
						<div className="flex items-center gap-4">
							<div className="flex items-center justify-center bg-primary/10 rounded-full size-12 shrink-0 border border-primary/20">
								<BusFrontIcon className="size-6 text-primary" />
							</div>
							<div>
								<h2 className="text-xl font-bold text-base-content leading-tight">
									{bus.number}
								</h2>
								<p className="text-sm text-base-content/70">
									{bus.type}
								</p>
							</div>
						</div>

						{/* Occupancy Info */}
						<div className="w-full sm:w-60">
							<div className="flex items-center justify-between gap-2 mb-1">
								<div className="flex items-center gap-2 text-sm font-semibold text-base-content/80">
									<UsersRoundIcon
										className={`size-5 text-${occupancyInfo.color}`}
									/>
									<span>
										{bus.occupancy} / {bus.capacity}{" "}
										Passengers
									</span>
								</div>
								<div
									className={`badge badge-${occupancyInfo.color} badge-md font-semibold`}
								>
									{occupancyInfo.status}
								</div>
							</div>
							<progress
								className={`progress progress-${occupancyInfo.color} w-full`}
								value={bus.occupancy}
								max={bus.capacity}
							></progress>
						</div>
					</div>

					{/* More Info button */}
					<div className="hidden sm:flex justify-end order-2 sm:order-3">
						<button className="p-3 rounded-full border border-base-content/20 bg-base-200 group-hover:bg-primary/10 group-hover:border-primary transition-all duration-300 cursor-pointer">
							<ChevronRightIcon className="size-6 text-base-content/60 group-hover:text-primary transition-colors duration-300" />
						</button>
					</div>
				</div>
			</div>
		</Link>
	);
};

export default BusCard;
