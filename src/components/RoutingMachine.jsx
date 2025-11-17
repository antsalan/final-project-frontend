// src/components/RoutingMachine.jsx
import L from "leaflet";
import { createControlComponent } from "@react-leaflet/core";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

// The function that creates the Leaflet control instance
const createRoutineMachineLayer = (props) => {
	// Destructure start and end points from props
	const { startPoint, endPoint } = props;

	// Initialize the routing control
	const instance = L.Routing.control({
		// Define waypoints using Leaflet latLng objects
		waypoints: [
			L.latLng(startPoint[0], startPoint[1]),
			L.latLng(endPoint[0], endPoint[1]),
		],
		// Styling options for the route line (matching your Polyline style)
		lineOptions: {
			styles: [{ color: "#3b82f6", weight: 5, opacity: 0.8 }],
		},
		// Configuration to disable unnecessary interactions/UI elements
		routeWhileDragging: false,
		addWaypoints: false,
		fitSelectedRoutes: true,
		showAlternatives: false,

		// This hides the default routing instructions panel that pops up
		// You might want to remove this if you need directions
		// We set the container to null as we don't want the default UI
		router: L.Routing.osrmv1({
			serviceUrl: "https://router.project-osrm.org/route/v1",
		}),
		// Set the default language for instructions (if shown)
		language: "en",
	});

	// We explicitly hide the instruction control panel by removing its container
	// This assumes you only want the line drawn on the map.
	instance.on("routesfound", (e) => {
		// This is a common way to hide the control UI while keeping the route line
		const controlContainer = instance.getContainer();
		if (controlContainer && controlContainer.parentNode) {
			controlContainer.parentNode.style.display = "none";
		}
	});

	return instance;
};

// Use createControlComponent to bridge the Leaflet control with React-Leaflet
const RoutingMachine = createControlComponent(createRoutineMachineLayer);

export default RoutingMachine;
