<!-- Polar chart and descriptions of the selected result scales, read from the URL. -->
<script lang="ts">
	import { _ } from 'svelte-i18n';
	import { browser } from '$app/environment';
	import { page } from '$app/stores';
	import UiLoader from './UILoader.svelte';
	import UiError from './UIError.svelte';
	import ResultPolarPlot from './ResultPolarPlot.svelte';
	import ResultConcepts from './ResultConcepts.svelte';
	import { readScalePercent, SCALE_COLOR, type ResultScaleKey } from '$lib/results';

	export let keys: readonly ResultScaleKey[];
	export let title: string;
	export let description: string | null = null;

	const load = () => {
		const params = $page.url.searchParams;
		const scales = keys.map((key) => ({
			key,
			title: $_(`result.${key}.title`),
			description: $_(`result.${key}.description`),
			value: readScalePercent(params, key)
		}));
		return {
			chart: {
				labels: scales.map((s) => s.title),
				datasets: [
					{
						data: scales.map((s) => s.value),
						backgroundColor: scales.map((s) => SCALE_COLOR[s.key])
					}
				]
			},
			scores: scales
		};
	};

	let result: ReturnType<typeof load> | null = null;
	let error: string | null = null;
	// Query parameters are not available while the page is prerendered.
	if (browser) {
		try {
			result = load();
		} catch (e) {
			error = e instanceof Error ? e.message : String(e);
		}
	}
</script>

<div class="container mx-auto my-10 flex w-full flex-col items-center p-4">
	<h2 class="mb-4 text-2xl font-bold xl:text-3xl">{title}</h2>
	{#if description}
		<p class="mb-4 text-center text-lg">{description}</p>
	{/if}
	{#if result}
		<div class="mb-4 flex aspect-square w-full items-center justify-center">
			<ResultPolarPlot data={result.chart} />
		</div>
		<ResultConcepts scores={result.scores} min={0} max={100} />
	{:else if error}
		<UiError message={error} />
	{:else}
		<UiLoader />
	{/if}
</div>
