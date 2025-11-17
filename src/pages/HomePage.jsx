import React, { useState, useEffect } from "react";
import {
	ArrowUpDown,
	SearchIcon,
	PinIcon,
	Clock,
	UsersRoundIcon,
	BusFrontIcon,
} from "lucide-react";
import Navbar from "../components/Navbar";
import LocationInput from "../components/LocationInput";
import { Link } from "react-router-dom";
// Import data needed for the pinned bus card
import { availableBuses } from "./../constants/index";

// NEW: PinnedBusCard Component
const PinnedBusCard = ({ bus }) => {
	const {
		number,
		arrivalTime,
		occupancy,
		capacity,
		type,
		nextStop,
		source,
		destination,
	} = bus;
	const occupancyPercentage = ((occupancy / capacity) * 100).toFixed(0);

	const occupancyColorClass =
		occupancyPercentage <= 50
			? "success"
			: occupancyPercentage <= 75
			? "warning"
			: "error";

	return (
		<Link to={`/bus/${number}`}>
			<div className="card bg-base-100 shadow-2xl border border-primary/25 w-full">
				<div className="card-body p-4 sm:p-6">
					<div className="flex items-center justify-between mb-2">
						<h2 className="card-title text-2xl text-primary flex items-center">
							<PinIcon className="size-6 mr-1" />
							{number}
						</h2>
						<div className="flex space-x-2">
							<div className="badge badge-primary flex items-center py-4">
								<Clock className="size-5 mr-1" />
								<span className="text-lg font-bold">
									{arrivalTime}
								</span>
							</div>
							{/* Correctly displays Occupancy Percentage */}
							<div
								className={`badge flex items-center py-4 ${
									occupancyPercentage <= 50
										? "badge-success"
										: occupancyPercentage <= 75
										? "badge-warning"
										: "badge-error"
								}`}
							>
								<UsersRoundIcon className="size-5 mr-1" />
								<span className="text-lg font-bold">
									{occupancyPercentage}%
								</span>
							</div>
						</div>
					</div>
					<div className="flex justify-between gap-4 text-base-content">
						<span className="text-lg font-semibold">
							Route: {source} → {destination}
						</span>
						{/* Current Location */}
						<div className="flex items-center text-info">
							<BusFrontIcon className="size-5 mr-2 " />
							<p className="text-lg font-bold">{nextStop}</p>
						</div>
					</div>
				</div>
			</div>
		</Link>
	);
};
// END NEW: PinnedBusCard Component

const Homepage = () => {
	const [source, setSource] = useState("");
	const [destination, setDestination] = useState("");
	// NEW: State for pinned bus data
	const [pinnedBus, setPinnedBus] = useState(null);

	// NEW: Effect to load pinned bus data from localStorage
	useEffect(() => {
		const loadPinnedBus = () => {
			const pinnedBusNumber = localStorage.getItem("pinnedBusNumber");
			if (pinnedBusNumber) {
				// Find the corresponding bus data from the imported array
				const busData = availableBuses.find(
					(bus) => bus.number === pinnedBusNumber
				);
				setPinnedBus(busData || null);
			} else {
				setPinnedBus(null);
			}
		};

		// Load initially and set up a basic interval to refresh live data
		loadPinnedBus();
		const intervalId = setInterval(loadPinnedBus, 10000); // Refresh every 10 seconds (simulated)

		return () => clearInterval(intervalId);
	}, []); // Empty dependency array means this runs once on mount

	const handleSwap = () => {
		const temp = source;
		setSource(destination);
		setDestination(temp);
	};

	const handleSearch = () => {
		if (source && destination) {
			console.log("Searching buses from", source, "to", destination);
		}
	};

	return (
		<div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
			<Navbar />
			<div className="hero min-h-[70vh] relative px-4 pt-20 pb-8">
				<div className="hero-content text-center z-10">
					<div className="max-w-4xl">
						<h1 className="text-5xl font-bold text-primary mb-4">
							Track Your Bus in Real-Time
						</h1>
						<p className="text-xl text-base-content mb-8">
							Find the fastest route and live bus locations
							instantly
						</p>
						<div className="card bg-base-100 backdrop-blur-sm shadow-2xl border border-primary/25 w-full p-6 sm:p-8 lg:p-10">
							<div className="flex flex-col md:flex-row items-center gap-4">
								<LocationInput
									placeholder="Enter starting stop"
									value={source}
									onChange={setSource}
									onSelect={(stop) => setSource(stop.name)}
								/>
								<div className="flex items-center justify-center w-full md:w-auto">
									<button
										onClick={handleSwap}
										className="btn btn-circle btn-outline btn-primary hover:rotate-180 transition-transform duration-300"
									>
										<ArrowUpDown className="size-5" />
									</button>
								</div>
								<LocationInput
									placeholder="Enter destination stop"
									value={destination}
									onChange={setDestination}
									onSelect={(stop) =>
										setDestination(stop.name)
									}
								/>
								<Link
									to="/buses"
									className="flex items-end w-full md:w-auto mt-4 md:mt-0"
								>
									<button
										onClick={handleSearch}
										className="btn btn-primary btn-lg px-8 shadow-lg hover:shadow-xl transition-shadow w-full text-xl"
									>
										<SearchIcon className="size-6 mr-1.5" />
										Search
									</button>
								</Link>
							</div>
							<div className="mt-6">
								<p className="text-sm text-base-content mb-2">
									Popular Routes:
								</p>
								<div className="flex flex-wrap gap-2 justify-center">
									<button
										className="btn btn-outline btn-primary badge-lg"
										onClick={() => {
											setSource("Shanthinagara TTMC");
											setDestination("Dairy Circle");
										}}
									>
										Shanthinagara TTMC → Dairy Circle
									</button>
									<button
										className="btn btn-outline btn-primary badge-lg"
										onClick={() => {
											setSource("Jigani");
											setDestination("Jayadeva Hospital");
										}}
									>
										Jigani → Jayadeva Hospital
									</button>
									<button
										className="btn btn-outline btn-primary badge-lg"
										onClick={() => {
											setSource("Gottigere");
											setDestination("Viewers Colony");
										}}
									>
										Gottigere → Viewers Colony
									</button>
								</div>
							</div>
						</div>
						{/* NEW: Pinned Bus Card Display Area */}
						{pinnedBus && (
							<div className="mt-8">
								<PinnedBusCard bus={pinnedBus} />
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default Homepage;
