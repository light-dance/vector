<script lang="ts">
	import { onMount } from 'svelte'
	import { afterNavigate } from '$app/navigation'

	import '$tailwind'
	import '@fontsource-variable/inter'
	import favicon from '$lib/assets/favicon.svg'

	import { SeoTags } from '@opensky/seo'
	import { posthog } from '$lib/posthog'

	let { children } = $props()

	onMount(() => {
		console.log('initially')
		posthog.init()
	})

	afterNavigate(() => {
		console.log('after nav')
		posthog.pageView()
	})
</script>

<!-- SEO Tags Mount -->
<SeoTags debug={false} />

<!-- Favicon from imports -->
<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children?.()}
