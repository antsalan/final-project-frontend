import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import {
	ArrowLeft,
	Clock,
	UsersRoundIcon,
	BusFrontIcon,
	TicketIcon,
	RouteIcon,
	MapPin,
	BusIcon,
	QrCodeIcon,
} from "lucide-react";
import Navbar from "../components/Navbar";
import RoutingMachine from "../components/RoutingMachine";
import PinButton from "../components/PinButton";

import {
	detailedBusData,
	sampleRouteCoordinates,
	busLocations,
	availableBuses,
} from "./../constants/index";

// Custom Leaflet icons
const busIcon = new L.Icon({
	iconUrl: "https://www.svgrepo.com/show/33642/bus.svg",
	iconSize: [40, 40],
	iconAnchor: [20, 40],
	popupAnchor: [0, -40],
});

const BusDetailPage = () => {
	const { busNumber } = useParams();
	const [bus, setBus] = useState(null);
	const [busStats, setBusStats] = useState({
		occupancy: 0,
		capacity: 50,
		arrivalTime: "N/A",
		type: "N/A",
	}); // Initialize with safe defaults

	useEffect(() => {
		// 1. Find the full stats object from availableBuses (has number, type, occupancy, arrivalTime)
		const stats = availableBuses.find((b) => b.number === busNumber);

		// 2. Find the detailed route data from detailedBusData (has nextStop, remainingJourneyTime)
		const detailedRoute = detailedBusData[busNumber];

		if (stats && detailedRoute) {
			// Combine all necessary data into one object for the main state
			const fullBusData = { ...stats, ...detailedRoute };
			setBus(fullBusData);
			setBusStats({
				occupancy: fullBusData.occupancy,
				capacity: fullBusData.capacity,
				arrivalTime: fullBusData.arrivalTime,
				type: fullBusData.type,
			});
		}
	}, [busNumber]);

	if (!bus) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-base-200 text-base-content">
				Bus {busNumber} not found!
			</div>
		);
	}

	// Dynamic Map Coordinates
	const busCurrentLocation = busLocations[busNumber];
	const mapCenter = busCurrentLocation;

	// Occupancy Calculations (using stats state)
	const { occupancy, capacity } = busStats;
	const occupancyPercentage = (occupancy / capacity) * 100;

	// Set dynamic colors based on occupancy status
	const occupancyColorClass =
		occupancyPercentage <= 50
			? "text-success"
			: occupancyPercentage <= 75
			? "text-warning"
			: "text-error";

	const iconColorClass = occupancyColorClass;

	const startPoint = sampleRouteCoordinates[0];
	const endPoint = sampleRouteCoordinates[sampleRouteCoordinates.length - 1];

	return (
		<div className="min-h-screen bg-base-200">
			<Navbar />

			<div className="container mx-auto max-w-5xl px-4 pt-30 pb-8 z-0">
				{/* Header Section */}
				<div className="flex items-start mb-6 px-2">
					<Link to="/buses">
						<button className="group p-4 mr-4 mt-1 cursor-pointer rounded-2xl border transition-all duration-300 bg-base-300/70 border-base-content/20 hover:border-primary hover:scale-105">
							<ArrowLeft className="size-6 text-base-content/70 group-hover:text-primary" />
						</button>
					</Link>
					<div className="flex-grow">
						<div className="flex flex-col sm:flex-row justify-between sm:items-center mb-1">
							{/* Correctly displays Bus Number */}
							<h1 className="text-4xl font-extrabold text-base-content">
								Bus {bus.number}
							</h1>
							<div className="flex flex-row sm:items-end space-x-2 pt-2 sm:pt-0">
								{/* Correctly displays Arrival Time */}
								<div className="badge badge-primary flex items-center py-4">
									<Clock className="size-5 mr-1" />
									<span className="text-lg font-bold">
										{bus.arrivalTime}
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
										{occupancyPercentage.toFixed(0)}%
									</span>
								</div>
							</div>
						</div>
						{/* Correctly displays Bus Type */}
						<p className="text-base-content/70 text-lg">
							{bus.type} | Route: {bus.route}
						</p>
					</div>
				</div>

				{/* Buy Ticket Button */}
				<div className="mb-8 px-2">
                    <Link to={`/bus/${busNumber}/ticket`}>
                        <button className="btn btn-block btn-lg btn-success text-xl font-extrabold shadow-lg">
                            <QrCodeIcon className="size-7" />
                            Buy Ticket Now - {bus.ticketPrice}
                        </button>
                    </Link>
                </div>

				{/* Main Content: Map and Route Details */}
				<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
					{/* Left Column: Map */}
					<div className="lg:col-span-3 bg-base-100 shadow-xl rounded-xl p-4">
						<h2 className="text-2xl font-semibold mb-3 text-base-content border-b pb-2 border-base-content/10">
							Live Location & Route
						</h2>
						<div className="h-96 w-full rounded-lg overflow-hidden border border-base-content/10 relative z-0">
							<MapContainer
								center={mapCenter}
								zoom={14}
								scrollWheelZoom={true}
								className="h-full w-fully"
							>
								<TileLayer
									attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
									url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
								/>
								{/* 1. Routing Machine: Calculates and draws the actual road route */}
								<RoutingMachine
									startPoint={startPoint}
									endPoint={endPoint}
								/>
								{/* <-- NEW COMPONENT */}
								{/* 2. Bus Marker: Position is dynamic */}
								<Marker
									position={busCurrentLocation}
									icon={busIcon}
								/>
								{/* Polyline and static start/end Markers removed */}
							</MapContainer>
						</div>
					</div>

					{/* Right Column: Route Progress */}
					<div className="lg:col-span-1 bg-base-100 shadow-xl rounded-xl p-6">
						{/* NEW: Pin Button */}
						<PinButton busNumber={bus.number} />
						<h2 className="text-2xl font-semibold mb-4 text-base-content border-b pb-2 border-base-content/10 flex justify-between items-center">
							Journey Overview
						</h2>
						<div className="space-y-4">
							{/* Start Point */}
							<div className="flex items-start">
								<MapPin className="size-6 text-info mr-3" />
								<div>
									<p className="text-sm text-base-content/70">
										Source
									</p>
									<p className="text-lg font-bold text-base-content">
										{bus.source}
									</p>
								</div>
							</div>
							{/* Current/Next Stop */}
							<div className="flex items-start">
								<BusFrontIcon className="size-6 text-primary mr-3" />
								<div>
									<p className="text-sm text-base-content/70">
										Current Location
									</p>
									<p className="text-lg font-bold text-primary">
										{bus.nextStop}
									</p>
									{/* Displays Arrival Time again for prominence */}
									<p className="text-sm text-primary font-semibold mt-1">
										Estimated: {bus.arrivalTime}
									</p>
								</div>
							</div>
							{/* Destination Point */}
							<div className="flex items-start">
								<MapPin className="size-6 text-success mr-3" />
								<div>
									<p className="text-sm text-base-content/70">
										Destination
									</p>
									<p className="text-lg font-bold text-base-content">
										{bus.destination}
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* --- Additional Details Grid (Stats) --- */}
				<h2 className="text-2xl font-semibold mt-8 mb-4 px-2 text-base-content">
					Trip & Vehicle Information
				</h2>
				<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
					{/* Journey Time */}
					<div className="card bg-base-100 shadow-xl p-4 flex flex-col items-center justify-center text-center border-t-4 border-secondary">
						<BusIcon className="size-8 text-secondary mb-2" />
						<h3 className="text-sm font-medium text-base-content/70">
							Total Journey Time
						</h3>
						<p className="text-xl font-bold text-secondary mt-1">
							{bus.journeyTime}
						</p>
					</div>
					{/* Remaining Time */}
					<div className="card bg-base-100 shadow-xl p-4 flex flex-col items-center justify-center text-center border-t-4 border-info">
						<Clock className="size-8 text-info mb-2" />
						<h3 className="text-sm font-medium text-base-content/70">
							Time to Destination
						</h3>
						<p className="text-xl font-bold text-info mt-1">
							{bus.remainingJourneyTime}
						</p>
					</div>
					{/* Occupancy (Detailed) */}
					<div
						className={`card bg-base-100 shadow-xl p-4 flex flex-col items-center justify-center text-center border-t-4 ${
							occupancyPercentage <= 50
								? "border-success"
								: occupancyPercentage <= 75
								? "border-warning"
								: "border-error"
						}`}
					>
						<UsersRoundIcon
							className={`size-8 ${iconColorClass} mb-2`}
						/>
						<h3 className="text-sm font-medium text-base-content/70">
							Seats Occupied
						</h3>
						<p
							className={`text-xl font-bold ${occupancyColorClass} mt-1`}
						>
							{occupancy} / {capacity}
						</p>
					</div>
					{/* Ticket Price */}
					<div className="card bg-base-100 shadow-xl p-4 flex flex-col items-center justify-center text-center border-t-4 border-accent">
						<TicketIcon className="size-8 text-accent mb-2" />
						<h3 className="text-sm font-medium text-base-content/70">
							Ticket Price (Est.)
						</h3>
						<p className="text-xl font-bold text-accent mt-1">
							{bus.ticketPrice}
						</p>
					</div>
				</div>

				{/* Bus and Route Details Panel */}
				<div className="bg-base-100 shadow-xl rounded-xl p-6 mt-6">
					<h2 className="text-2xl font-semibold mb-4 text-base-content border-b pb-2 border-base-content/10">
						Detailed Information
					</h2>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
						{/* Bus Details */}
						<div>
							<h3 className="text-xl font-bold text-base-content mb-3 flex items-center">
								<BusFrontIcon className="size-5 mr-2 text-primary" />{" "}
								Bus Details
							</h3>
							<ul className="space-y-2 text-base-content/90">
								{/* Correctly displays Bus Number */}
								<li className="flex justify-between border-b border-base-content/10 pb-1">
									<span className="font-medium">
										Bus Number:
									</span>
									<span className="font-semibold text-base-content">
										{bus.number}
									</span>
								</li>
								{/* Correctly displays Type */}
								<li className="flex justify-between border-b border-base-content/10 pb-1">
									<span className="font-medium">Type:</span>
									<span className="font-semibold text-base-content">
										{bus.type}
									</span>
								</li>
								<li className="flex justify-between border-b border-base-content/10 pb-1">
									<span className="font-medium">
										Max Capacity:
									</span>
									<span className="font-semibold text-base-content">
										{capacity} seats
									</span>
								</li>
							</ul>
						</div>

						{/* Route Details */}
						<div>
							<h3 className="text-xl font-bold text-base-content mb-3 flex items-center">
								<RouteIcon className="size-5 mr-2 text-primary" />{" "}
								Route Details
							</h3>
							<ul className="space-y-2 text-base-content/90">
								<li className="flex justify-between border-b border-base-content/10 pb-1">
									<span className="font-medium">From:</span>
									<span className="font-semibold text-base-content">
										{bus.source}
									</span>
								</li>
								<li className="flex justify-between border-b border-base-content/10 pb-1">
									<span className="font-medium">To:</span>
									<span className="font-semibold text-base-content">
										{bus.destination}
									</span>
								</li>
								<li className="flex justify-between border-b border-base-content/10 pb-1">
									<span className="font-medium">
										Stops on Route:
									</span>
									<span className="font-semibold text-base-content">
										{sampleRouteCoordinates.length}
									</span>
								</li>
							</ul>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default BusDetailPage;
