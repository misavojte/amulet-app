<!-- Full results page after the game and questionnaire. -->
<script lang="ts">
	import { _ } from 'svelte-i18n';
	import { base } from '$app/paths';
	import ResultScore from './ResultScore.svelte';
	import ResultShare from './ResultShare.svelte';
	import ResultScalesSummary from './ResultScalesSummary.svelte';
</script>

<svelte:head>
	<title>{$_('result.title')}</title>
	<meta name="description" content={$_('result.description')} />
	<meta property="og:image" content="{base}/og-image.png" />
	<meta property="og:image:width" content="633" />
	<meta property="og:image:height" content="527" />
</svelte:head>

<ResultScalesSummary>
	<ResultScore />
</ResultScalesSummary>
<ResultShare />
