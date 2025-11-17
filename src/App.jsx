import { Route, Routes } from "react-router-dom";

import SignUpPage from "./pages/SignUpPage";
import LogInPage from "./pages/LogInPage";
import HomePage from "./pages/HomePage";
import BusesAvailablePage from "./pages/BusesAvailablePage";
import BusDetailPage from "./pages/BusDetailPage";
import TicketPage from "./pages/TicketPage";
import AdminPage from "./pages/AdminPage";

const App = () => {
	return (
		<div className="h-screen">
			<Routes>
				<Route path="/" element={<SignUpPage />} />
				<Route path="/login" element={<LogInPage />} />
				<Route path="/home" element={<HomePage />} />
				<Route path="/buses" element={<BusesAvailablePage />} />
				<Route path="/bus/:busNumber" element={<BusDetailPage />} />
				<Route path="/bus/:busNumber/ticket" element={<TicketPage />} />
				<Route path="/admin" element={<AdminPage />} />
			</Routes>
		</div>
	);
};

export default App;
