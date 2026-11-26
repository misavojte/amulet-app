<script lang="ts">
	import { onMount } from 'svelte';
	import { locale } from 'svelte-i18n';
	import LanguagePick from '../../../components/LanguagePick.svelte';
	import Footer from '../../../components/Footer.svelte';
	import ResultScalesSummary from '../../../components/ResultScalesSummary.svelte';
	import { setupI18n } from '$lib/i18n';

	const previousLocale = setupI18n();
	let isReady = false;

	// Keep the language chosen earlier in this tab; ask only when the page is opened directly.
	onMount(() => {
		if (previousLocale) {
			locale.set(previousLocale);
			isReady = true;
		}
	});
</script>

<div class="mx-auto flex h-full min-h-screen max-w-screen-md flex-col items-center justify-between">
	<main class="flex h-full w-full flex-grow flex-col items-center justify-center">
		{#if isReady}
			<ResultScalesSummary />
		{:else}
			<LanguagePick on:localeChange={() => (isReady = true)} />
		{/if}
	</main>
	<Footer />
</div>
