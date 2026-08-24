import { AppHeader, AppFooter, AppMetadata, MotionProvider } from "components";
import "styles/globals.css";

export const metadata = { ...AppMetadata };

export const viewport = {
	themeColor: "#05070D",
	colorScheme: "dark",
	width: "device-width",
	initialScale: 1
};

export default function RootLayout({ children }) {
	return (
		<html lang="en" className="dark">
			<body className="min-h-screen">
				<a
					href="#main"
					className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-accent-400 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink-950"
				>
					Skip to content
				</a>

				<MotionProvider>
					<AppHeader />
					{children}
					<AppFooter />
				</MotionProvider>
			</body>
		</html>
	);
}
