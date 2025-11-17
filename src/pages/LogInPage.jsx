import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
	KeyRoundIcon,
	UserRoundPlusIcon,
	PhoneIcon,
	EyeOffIcon,
	EyeIcon,
} from "lucide-react";
import Logo from "../components/Logo";

const LogInPage = () => {
	const [isLoading, setIsLoading] = useState(true);
	const [showPassword, setShowPassword] = useState(false);
	const [logInData, setLogInData] = useState({
		fullName: "",
		email: "",
		password: "",
	});

	const fullNameRef = useRef(null);
	const phoneNumRef = useRef(null);
	const passwordRef = useRef(null);
	const termsRef = useRef(null);
	const submitRef = useRef(null);

	useEffect(() => {
		const timer = setTimeout(() => {
			setIsLoading(false);
			// Focus full name field after animations complete
			setTimeout(() => fullNameRef.current?.focus(), 100);
		}, 100);
		return () => clearTimeout(timer);
	}, []);

	const handleSubmit = (e) => {
		e.preventDefault();
		// logInMutation(logInData);
	};

	const handleInputChange = (field) => (e) => {
		setLogInData((prev) => ({ ...prev, [field]: e.target.value }));
	};

	const handleKeyDown = (e, nextRef) => {
		if (e.key === "Enter" && nextRef?.current) {
			e.preventDefault();
			nextRef.current.focus();
		}
	};

	const handleCheckboxKeyDown = (e) => {
		if (e.key === "Enter") {
			e.preventDefault();
			submitRef.current?.focus();
		}
	};

	return (
		<div
			className="min-h-screen bg-gradient-to-br from-base-100 to-base-300 flex items-center justify-center p-4"
		>
			<div className="card bg-base-100 backdrop-blur-sm shadow-2xl border border-primary/25 w-full max-w-5xl">
				<div className="card-body p-6 sm:p-8 lg:p-10">
					<div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-12 items-center">
						{/* Left Column */}
						<div className="space-y-4 sm:space-y-6">
							{/* Logo */}
							<div>
								<Link to="/" tabIndex={0}>
									<Logo />
								</Link>
							</div>

							{/* Header */}
							<div>
								<h1 className="text-3xl lg:text-4xl font-bold text-primary pb-2">
									Welcome Back
								</h1>
								<p className="text-base text-base-content/70 leading-relaxed">
									Find your bus, find your way.
								</p>
							</div>

							{/* Illustration */}
							<div>
								<img
									src="/login-image.svg"
									alt="Language connection illustration"
									className="size-full object-cover transition-transform duration-300 group-hover:scale-105 rounded-xl"
								/>
							</div>
						</div>

						{/* Right Column - Form */}
						<div className="space-y-6">
							{/* Error Messages */}
							{/* {error && (
								<div
									className="alert alert-error"
									role="alert"
									aria-live="polite"
								>
									<XCircleIcon
										className="size-5"
										aria-hidden="true"
									/>
									<span className="font-semibold">
										{error.response?.data?.message ||
											"Something went wrong"}
									</span>
								</div>
							)} */}

							<form onSubmit={handleSubmit}>
								<div className="space-y-2">
									{/* Phone Number */}
									<div className="form-control group">
										<label
											className="label pb-1"
											htmlFor="phoneNum"
										>
											<span className="label-text text-base font-semibold text-base-content/90">
												Phone Number
											</span>
										</label>
										<div className="relative">
											<PhoneIcon
												className="absolute top-1/2 transform -translate-y-1/2 left-4 size-5 text-primary/70 z-10 transition-all duration-300 group-focus-within:text-primary group-focus-within:scale-110"
												aria-hidden="true"
											/>
											<input
												ref={phoneNumRef}
												id="phoneNum"
												type="tel"
												value={logInData.phoneNum}
												onChange={handleInputChange(
													"phoneNum"
												)}
												onKeyDown={(e) =>
													handleKeyDown(
														e,
														passwordRef
													)
												}
												className="input input-bordered input-lg w-full pl-12 rounded-2xl transition-all duration-300 focus:scale-[1.02] focus:shadow-lg border-2 hover:border-primary/50 focus:border-primary"
												placeholder="9876543210"
												required
												pattern="[0-9]*"
												minlength="10"
												maxlength="10"
												title="Must be 10 digits only"
												tabIndex={0}
											/>
										</div>
									</div>

									{/* Password */}
									<div className="form-control group">
										<label
											className="label pb-1"
											htmlFor="password"
										>
											<span className="label-text text-base font-semibold text-base-content/90">
												Password
											</span>
										</label>
										<div className="relative">
											<KeyRoundIcon
												className="absolute top-1/2 transform -translate-y-1/2 left-4 size-5 text-primary/70 z-10 transition-all duration-300 group-focus-within:text-primary group-focus-within:scale-110"
												aria-hidden="true"
											/>
											<input
												ref={passwordRef}
												id="password"
												type={
													showPassword
														? "text"
														: "password"
												}
												value={logInData.password}
												onChange={handleInputChange(
													"password"
												)}
												onKeyDown={(e) =>
													handleKeyDown(e, termsRef)
												}
												className="input input-bordered input-lg validator w-full px-12 rounded-2xl transition-all duration-300 focus:scale-[1.02] focus:shadow-lg border-2 hover:border-primary/50 focus:border-primary"
												placeholder="••••••••"
												required
												minLength={8}
												pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
												title={`\nAtleast 8 characters long.\nAtleast one number.\nAtleast one lowercase letter.\nAtleast one uppercase letter`}
												tabIndex={0}
											/>
											<button
												type="button"
												onClick={(e) => {
													e.preventDefault();
													setShowPassword(
														!showPassword
													);
													passwordRef.current?.focus();
												}}
												className="cursor-pointer absolute top-1/2 transform -translate-y-1/2 right-4 size-5 text-primary/70 z-10 transition-all duration-300 group-focus-within:text-primary group-focus-within:scale-110"
												aria-label={
													showPassword
														? "Hide password"
														: "Show password"
												}
												tabIndex={-1}
											>
												{showPassword ? (
													<EyeOffIcon className="size-5" />
												) : (
													<EyeIcon className="size-5" />
												)}
											</button>
										</div>
										{/* <div className="flex items-center gap-2 pt-2 opacity-70">
											<CircleAlertIcon
												className="size-5"
												aria-hidden="true"
											/>
											<p className="text-sm opacity-70">
												Password must be at least 8
												characters long
											</p>
										</div> */}
									</div>
								</div>

								<div className="space-y-2">
									{/* Submit Button */}
									<button
										ref={submitRef}
										className="btn btn-primary w-full rounded-2xl h-16 text-lg font-semibold focus:ring-2 focus:ring-primary focus:ring-offset-2 mt-4"
										type="submit"
										// disabled={isPending}
										tabIndex={0}
									>
										{/* {!isPending ? (
											<> */}
										<UserRoundPlusIcon
											className="size-6 mr-3"
											aria-hidden="true"
										/>
										Sign In
										{/* </>
										) : (
											<>
												<span
													className="loading loading-dots size-6 mr-3"
													aria-hidden="true"
												/>
												Creating your account...
											</>
										)} */}
									</button>

									{/* Sign Up Link */}
									<p className="text-sm text-center text-base-content/70">
										Don't have an account?{" "}
										<Link
											to="/"
											className="text-primary hover:underline font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 rounded"
											tabIndex={0}
										>
											Sign up
										</Link>
									</p>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default LogInPage;
