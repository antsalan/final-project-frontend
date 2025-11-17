// Data Consolidation File (e.g., data.js)

// 1. Bus Stop Data (Unchanged)
export const busStops = {
	stops: [
		{ id: 0, name: "Shanthinagara TTMC" },
		{ id: 1, name: "Wilson Garden Police Station" },
		{ id: 2, name: "10th Cross Wilson Garden" },
		{ id: 3, name: "Lakkasandra" },
		{ id: 4, name: "Nimhans" },
		{ id: 5, name: "Dairy Circle" },
		{ id: 6, name: "Ananda Ashrama" },
		{ id: 7, name: "Coles Road" },
		{ id: 8, name: "Jal Bhavan" },
		{ id: 9, name: "Jayadeva Hospital" },
		{ id: 10, name: "MICO Layout / Check Post" },
		{ id: 11, name: "JP NGR 3PH / JD Mara" },
		{ id: 12, name: "Bilekahalli" },
		{ id: 13, name: "Apollo Hospital" },
		{ id: 14, name: "HSBC" },
		{ id: 15, name: "Arakere Gate" },
		{ id: 16, name: "BPL" },
		{ id: 17, name: "Hulimavu Gate" },
		{ id: 18, name: "Meenakshi Temple" },
		{ id: 19, name: "Loyola School" },
		{ id: 20, name: "Kalena Agrahara" },
		{ id: 21, name: "Himagiri" },
		{ id: 22, name: "Gottigere" },
		{ id: 23, name: "T John College" },
		{ id: 24, name: "Basavanapura Gate" },
		{ id: 25, name: "Viewers Colony" },
		{ id: 26, name: "Malenallasandra Junction" },
		{ id: 27, name: "Kalkere" },
		{ id: 28, name: "AMC College" },
		{ id: 29, name: "Sampangiram Nagara" },
		{ id: 30, name: "Ryan International School" },
		{ id: 31, name: "Vijaya Bank Bannerughatta" },
		{ id: 32, name: "Bannerughatta Circle" },
		{ id: 33, name: "Sarala Birla Academy" },
		{ id: 34, name: "Junglepalya Gate" },
		{ id: 35, name: "Mantapa Cross" },
		{ id: 36, name: "Ragihalli Gate" },
		{ id: 37, name: "Begihalli" },
		{ id: 38, name: "Koppa Gate" },
		{ id: 39, name: "Harapanahalli" },
		{ id: 40, name: "Jigani Double Road" },
		{ id: 41, name: "Jigani Tent" },
		{ id: 42, name: "Jigani" },
	],
};

// 2. Sample Route Coordinates (Unchanged)
export const sampleRouteCoordinates = [
	[12.919440220766726, 77.60021297286251], // 0: Jayadeva Hospital (Start)
	[12.91360440769612, 77.59972738046928], // 1
	[12.907991381843317, 77.60025328078964], // 2
	[12.900336275858406, 77.60077918113738], // 3
	[12.895919104759312, 77.59941184027846], // 4
	[12.892937256600735, 77.59876322984712], // 5
	[12.890468020199428, 77.59779907923306], // 6
	[12.886751303585296, 77.59672098356901], // 7
	[12.884230740230603, 77.59629149829075], // 8
	[12.881599074155421, 77.59580065795542], // 9
	[12.874914500132624, 77.5946575589608], // 10
	[12.871002304049188, 77.59330622295295], // 11
	[12.862332634456118, 77.59038164650515], // 12
	[12.8588115752515, 77.58910814244493], // 13
	[12.850489207105523, 77.58815877938726], // 14
	[12.8463438111272, 77.58814316192915], // 15
	[12.841204795536271, 77.58868977320634], // 16: V-365's old location/Map Center
	[12.83260956436606, 77.58901038594071], // 17
	[12.82959365039786, 77.58774235242412], // 18: AMC College (End)
];

// **NEW:** Assign a unique location to each bus along the sampleRouteCoordinates
export const busCurrentLocation = sampleRouteCoordinates[16]; // Default bus location for map centering

export const busLocations = {
	"V-365": sampleRouteCoordinates[16], // Mid-route
	365: sampleRouteCoordinates[2], // Near Nimhans
	"365-P": sampleRouteCoordinates[10], // Mid-route
	"365-C": sampleRouteCoordinates[14], // Close to destination
	"G-4": sampleRouteCoordinates[5], // Starting section
};

// 3. Detailed Bus Data Dictionary: ALL use the same route details
const standardRouteDetails = {
	route: "Jayadeva Hospital to AMC College",
	source: "Jayadeva Hospital",
	destination: "AMC College",
	journeyTime: "25 min",
	ticketPrice: "₹ 50",
};

export const detailedBusData = {
	"V-365": {
		...standardRouteDetails,
		nextStop: "Gottigere Signal",
		remainingJourneyTime: "10 min",
	},
	365: {
		...standardRouteDetails,
		nextStop: "Nimhans Circle", // Different next stop based on location
		remainingJourneyTime: "20 min",
	},
	"365-P": {
		...standardRouteDetails,
		nextStop: "Hulimavu Gate",
		remainingJourneyTime: "12 min",
	},
	"365-C": {
		...standardRouteDetails,
		nextStop: "Basavanapura Gate",
		remainingJourneyTime: "5 min",
	},
	"G-4": {
		...standardRouteDetails,
		nextStop: "Ananda Ashrama",
		remainingJourneyTime: "18 min",
	},
};

// 4. Base Available Buses Array (unchanged)
const baseAvailableBuses = [
	{
		number: "V-365",
		arrivalTime: "2 min",
		occupancy: 38,
		capacity: 50,
		type: "Volvo AC",
	},
	{
		number: "365",
		arrivalTime: "5 min",
		occupancy: 22,
		capacity: 50,
		type: "Regular Service",
	},
	{
		number: "365-P",
		arrivalTime: "8 min",
		occupancy: 45,
		capacity: 50,
		type: "Regular Service",
	},
	{
		number: "365-C",
		arrivalTime: "12 min",
		occupancy: 15,
		capacity: 50,
		type: "Regular Service",
	},
	{
		number: "G-4",
		arrivalTime: "18 min",
		occupancy: 31,
		capacity: 50,
		type: "Green Route",
	},
];

// 5. Final Consolidated Available Buses Array
export const availableBuses = baseAvailableBuses.map((bus) => ({
	...bus,
	...detailedBusData[bus.number],
}));
