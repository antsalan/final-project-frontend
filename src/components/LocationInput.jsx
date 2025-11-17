import React, { useState, useEffect, useRef } from "react";
import { MapPin } from "lucide-react";
import { busStops } from "../constants";

// Debounce hook from your original code
const useDebounce = (value, delay) => {
	const [debouncedValue, setDebouncedValue] = useState(value);

	useEffect(() => {
		const handler = setTimeout(() => {
			setDebouncedValue(value);
		}, delay);

		return () => {
			clearTimeout(handler);
		};
	}, [value, delay]);

	return debouncedValue;
};

const LocationInput = ({ placeholder, value, onChange, onSelect }) => {
	const [showDropdown, setShowDropdown] = useState(false);
	const [filteredStops, setFilteredStops] = useState([]);
	const ref = useRef(null);

	const debouncedValue = useDebounce(value, 300);

	// Effect for filtering and handling clicks outside
	useEffect(() => {
		const filterStops = (input) => {
			if (input) {
				const filtered = busStops.stops.filter((stop) =>
					stop.name.toLowerCase().includes(input.toLowerCase())
				);
				setFilteredStops(filtered);
			} else {
				setFilteredStops(busStops.stops);
			}
		};

		filterStops(debouncedValue);

		const handleClickOutside = (event) => {
			if (ref.current && !ref.current.contains(event.target)) {
				setShowDropdown(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () =>
			document.removeEventListener("mousedown", handleClickOutside);
	}, [debouncedValue]);

	return (
		<div className="relative w-full" ref={ref}>
			<div className="relative">
				<input
					type="text"
					placeholder={placeholder}
					className="input input-bordered input-primary w-full pl-10 pr-4"
					value={value}
					onChange={(e) => onChange(e.target.value)}
					onFocus={() => setShowDropdown(true)}
				/>
				<MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 size-5 text-base-content z-10" />
			</div>
			{showDropdown && filteredStops.length > 0 && (
				<ul className="dropdown-content z-20 p-2 shadow-lg bg-base-100 rounded-box w-full mt-1 absolute overflow-y-auto max-h-48">
					{filteredStops.map((stop) => (
						<li key={stop.id}>
							<a
								onClick={() => {
									onSelect(stop);
									setShowDropdown(false);
								}}
								className="flex justify-start hover:bg-primary hover:text-primary-content w-full px-3 py-1.5 rounded-sm cursor-pointer transition-all"
							>
								<span className="text-sm">{stop.name}</span>
							</a>
						</li>
					))}
				</ul>
			)}
		</div>
	);
};

export default LocationInput;
