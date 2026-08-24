"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { PROFILE } from "../../constants";

/**
 * Convenience route for links shared elsewhere (LinkedIn, email signature):
 * /download starts the CV download, then returns to the homepage.
 */
export default function DownloadPage() {
	const router = useRouter();

	useEffect(() => {
		const link = document.createElement("a");
		link.href = PROFILE.resumeFile;
		link.download = PROFILE.resumeFile.replace("/", "");
		document.body.appendChild(link);
		link.click();
		link.remove();

		const timer = setTimeout(() => router.push("/"), 2000);

		return () => clearTimeout(timer);
	}, [router]);

	return (
		<main className="container-md flex min-h-[60vh] flex-col items-center justify-center gap-6 pt-24 text-center">
			<h1 className="text-2xl font-bold">Downloading CV…</h1>
			<p className="text-mist">
				If nothing happens,{" "}
				<a href={PROFILE.resumeFile} download className="text-accent-400 underline">
					download it directly
				</a>
				.
			</p>
		</main>
	);
}
