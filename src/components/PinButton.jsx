import { CheckCircleIcon, PinIcon } from "lucide-react";
import { useEffect, useState } from "react";

const PinButton = ({ busNumber }) => {
	const [isPinned, setIsPinned] = useState(false);
	const [showFeedback, setShowFeedback] = useState(false);

	useEffect(() => {
		// Check initial pin status
		const pinnedBus = localStorage.getItem("pinnedBusNumber");
		setIsPinned(pinnedBus === busNumber);
	}, [busNumber]);

	const handlePinToggle = () => {
		if (isPinned) {
			// Unpin
			localStorage.removeItem("pinnedBusNumber");
			setIsPinned(false);
		} else {
			// Pin
			localStorage.setItem("pinnedBusNumber", busNumber);
			setIsPinned(true);
			setShowFeedback(true);
			setTimeout(() => setShowFeedback(false), 2000); // Hide feedback after 2s
		}
	};

	return (
		<button
			onClick={handlePinToggle}
			className={`btn btn-lg btn-block font-bold mb-4 sm:mb-6 ${
				isPinned ? "btn-outline" : "btn-primary"
			}`}
		>
			{!showFeedback && (
				<>
					<PinIcon className="size-5 mr-1" />
					{isPinned ? "Unpin" : "Pin"}
				</>
			)}
			{showFeedback && (
				<>
					<CheckCircleIcon className="size-5 mr-1" /> Pinned!
				</>
			)}
		</button>
	);
};

export default PinButton;
