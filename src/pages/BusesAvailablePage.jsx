// BusesAvailablePage.jsx

import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import BusCard from "../components/BusCard"; // Import the separate component
import { availableBuses } from "./../constants/index"; // Import the data file

// Helper function remains here as it's used to process data passed to BusCard
const getOccupancyInfo = (occupancy, capacity) => {
	const percentage = (occupancy / capacity) * 100;
	if (percentage <= 50) {
		return {
			status: "Low",
			color: "success",
		};
	}
	if (percentage <= 75) {
		return {
			status: "Moderate",
			color: "warning",
		};
	}
	return {
		status: "High",
		color: "error",
	};
};

const BusesAvailablePage = () => {
	return (
		<div className="min-h-screen bg-base-200">
			<Navbar />
			<div className="container mx-auto max-w-5xl px-4 pt-30 pb-8">
				{/* Header with back button */}
				<div className="flex items-center mb-6 px-2">
					<Link to="/home">
						<button className="group p-4 mr-4 cursor-pointer rounded-2xl border transition-all duration-300 bg-base-300/70 border-base-content/20 hover:border-primary hover:scale-110">
							<ArrowLeft className="size-6 text-base-content/70 group-hover:text-primary" />
						</button>
					</Link>
					<div>
						<h1 className="text-3xl font-bold text-base-content">
							Available Buses
						</h1>
						<p className="text-base-content/70">
							From{" "}
							<span className="font-semibold">
								Jayadeva Hospital
							</span>{" "}
							to{" "}
							<span className="font-semibold">AMC College</span>
						</p>
					</div>
				</div>

				{/* List container */}
				<div className="space-y-4">
					{availableBuses.map((bus) => (
						<BusCard
							key={bus.number}
							bus={bus}
							getOccupancyInfo={getOccupancyInfo}
						/>
					))}
				</div>
			</div>
		</div>
	);
};

export default BusesAvailablePage;
