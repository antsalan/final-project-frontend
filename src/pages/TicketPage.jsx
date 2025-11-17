// src/pages/TicketPage.jsx

import { Link, useParams } from "react-router-dom";
import {
	ArrowLeft,
	MapPin,
	BusFrontIcon,
	TicketIcon,
	DollarSign,
	CheckCircle,
} from "lucide-react";
import Navbar from "../components/Navbar";

// NOTE: This is a placeholder for the data. In a real app, this data would
// be fetched from an API based on busNumber and user selection,
// and the price would be calculated dynamically.
import { detailedBusData } from "./../constants/index";

// Static QR Code URL (Example for a generic payment/ticket link)
// In a real application, this would be a dynamically generated link
// that leads to a payment gateway and contains encoded ticket/price data.
const QR_CODE_URL =
	"https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=BUS_TICKET_PAYMENT_ID_12345";
const QR_CODE_ALT = "QR Code for Ticket Payment";

const TicketPage = () => {
	const { busNumber } = useParams();

	// Get basic bus/route info for display
	const bus = detailedBusData[busNumber];

	if (!bus) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-base-200 text-base-content">
				Ticket details for Bus {busNumber} not found!
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-base-200">
			<Navbar />

			<div className="container mx-auto max-w-4xl px-4 pt-30 pb-8 z-0">
				<div className="flex items-start mb-6 px-2">
					{/* Back Button */}
					<Link to={`/bus/${busNumber}`}>
						<button className="group p-4 mr-4 mt-1 cursor-pointer rounded-2xl border transition-all duration-300 bg-base-300/70 border-base-content/20 hover:border-primary hover:scale-105">
							<ArrowLeft className="size-6 text-base-content/70 group-hover:text-primary" />
						</button>
					</Link>
					<div className="flex-grow">
						<h1 className="text-3xl font-extrabold text-base-content">
							Purchase Ticket
						</h1>
						<p className="text-base-content/70 text-lg">
							Bus {busNumber} - {bus.route}
						</p>
					</div>
				</div>

				{/* Main Ticket Card and Payment Section */}
				<div className="card bg-base-100 shadow-2xl rounded-xl p-8 border-t-8 border-primary">
					<h2 className="text-4xl font-black text-center text-primary mb-2 flex items-center justify-center">
						<TicketIcon className="size-8 mr-3" />
						Your Bus Ticket
					</h2>
					<p className="text-center text-base-content/70 mb-6">
						Scan the QR code below to complete your payment.
					</p>

					{/* Ticket Details */}
					<div className="space-y-4">
						{/* Route */}
						<div className="flex items-start justify-between border-b pb-2">
							<div className="flex items-center mr-2">
								<MapPin className="size-5 text-info mr-3" />
								<span className="font-medium text-base-content">
									Route:
								</span>
							</div>
							<span className="font-bold text-base-content text-lg">
								{bus.route}
							</span>
						</div>
						{/* Bus Number */}
						<div className="flex items-center justify-between border-b pb-2">
							<div className="flex items-center">
								<BusFrontIcon className="size-5 text-primary mr-3" />
								<span className="font-medium text-base-content">
									Bus Number:
								</span>
							</div>
							<span className="font-bold text-base-content text-lg">
								{busNumber}
							</span>
						</div>
						{/* Total Price */}
						<div className="flex items-center justify-between">
							<div className="flex items-center">
								<DollarSign className="size-6 text-success mr-3" />
								<span className="text-xl font-bold text-base-content">
									Total Amount:
								</span>
							</div>
							<span className="text-3xl font-extrabold text-success">
								{bus.ticketPrice}
							</span>
						</div>
					</div>

					<div className="divider text-base-content/50">
						PAY WITH QR
					</div>

					{/* QR Code Area */}
					<div className="flex flex-col items-center justify-center space-y-4">
						<div className="p-4 bg-white rounded-lg shadow-inner">
							{/* Placeholder for the QR Code */}
							<img
								src={QR_CODE_URL}
								alt={QR_CODE_ALT}
								className="w-56 h-56"
							/>
						</div>
						<p className="text-sm text-base-content/70 text-center">
							Scan with your preferred UPI/Digital Wallet app.
						</p>
					</div>

					{/* Post-Payment Action/Instruction */}
					<div className="alert alert-warning mt-6">
						<CheckCircle className="size-6" />
						<span>
							After payment, your E-Ticket will appear here
							automatically.
						</span>
					</div>
				</div>
			</div>
		</div>
	);
};

export default TicketPage;
