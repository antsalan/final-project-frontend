import { ArrowLeft, Settings, BarChart3, Users, BusFrontIcon } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const AdminPage = () => {
	return (
		<div className="h-screen bg-base-200 flex flex-col">
			<Navbar />

			<div className="flex-1 flex flex-col overflow-hidden">
				{/* Header Section */}
				<div className="flex items-center gap-4 px-4 py-3 bg-base-100 border-b border-base-content/10">
					<Link to="/home">
						<button className="group p-2 cursor-pointer rounded-lg border transition-all duration-300 bg-base-300/70 border-base-content/20 hover:border-primary hover:scale-105">
							<ArrowLeft className="size-5 text-base-content/70 group-hover:text-primary" />
						</button>
					</Link>
					<div>
						<h1 className="text-2xl font-bold text-base-content">
							Admin Dashboard
						</h1>
					</div>
				</div>

				{/* Admin Dashboard Iframe Container */}
				<div className="flex-1 overflow-hidden">
					<iframe
						src="https://admin-dashboard-2-nz34.onrender.com/"
						className="w-full h-full border-none"
						title="Admin Dashboard"
						allow="fullscreen"
					/>
				</div>
			</div>
		</div>
	);
};

export default AdminPage;
