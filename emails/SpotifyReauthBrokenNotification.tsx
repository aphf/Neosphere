// biome-ignore lint/correctness/noUnusedImports: React is required at runtime — Cloudflare Pages esbuild compiles JSX to React.createElement()
import * as React from "react";
import SpotifyReauthNotificationEmail from "./SpotifyReauthNotification";

export function SpotifyReauthBrokenNotificationEmail() {
	return (
		<SpotifyReauthNotificationEmail
			daysRemaining={0}
			reauthorizeBy={new Date().toISOString()}
			reauthorizeUrl="https://s.bahauddin.in/reauthorize/df9f599e-c90d-487e-b42d-42261fbe400f"
			appName="Bahauddin Alam"
			mode="broken"
			reason="reauthorization_required"
		/>
	);
}

SpotifyReauthBrokenNotificationEmail.PreviewProps = {};

export default SpotifyReauthBrokenNotificationEmail;
