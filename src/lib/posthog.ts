import { browser, dev } from '$app/environment'
import posthogSDK from 'posthog-js'
import { PUBLIC_POSTHOG_KEY, PUBLIC_POSTHOG_HOST } from '$env/static/public'

export const posthog = {
	/** Initialize PostHog. Safe to call multiple times (idempotent). */
	init() {
		if (!browser) return

		posthogSDK.init(PUBLIC_POSTHOG_KEY, {
			api_host: PUBLIC_POSTHOG_HOST,
			capture_pageview: false,
			capture_pageleave: true,
			persistence: 'localStorage+cookie'
		})
	},

	/** Capture a pageview event. Call on every navigation. */
	pageView() {
		if (!browser) return
		if (dev) return

		posthogSDK.capture('$pageview')
	},

	/** Capture a custom event with optional properties. */
	event(event: string, properties?: Record<string, unknown>) {
		if (!browser) return
		if (dev) return

		posthogSDK.capture(event, properties)
	},

	/** Link future events to a user ID. Call after login. */
	identifyUser(userId: string, properties?: Record<string, unknown>) {
		if (!browser) return
		if (dev) return

		posthogSDK.identify(userId, properties)
	},

	/** Clear user identity. Call on logout. */
	resetUser() {
		if (!browser) return
		if (dev) return

		posthogSDK.reset()
	}
}
