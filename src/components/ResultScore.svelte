<script lang="ts">
	import type { IGameScoreGetterService } from '$lib/interfaces/IGameScoreGetterService';
	import { GameScoreGetterServiceUrl } from '$lib/services/GameScoreGetterService';
	import ResultScorePlot from './ResultScorePlot.svelte';
	import { _ } from 'svelte-i18n';

	const service: IGameScoreGetterService = new GameScoreGetterServiceUrl();

	let score = 0;
	try {
		score = service.getUserScore();
	} catch (error) {
		console.error(error);
		score = 0;
	}
</script>

<div class="container mx-auto my-10 flex w-full flex-col items-center p-4">
	<h2 class="text-2xl font-bold xl:text-3xl">{$_('result.s.title')}</h2>
	<p class="mb-4 mt-4 text-center text-lg">
		{$_({
			id: 'result.s.description',
			values: { score }
		})}
	</p>
	<ResultScorePlot {service} />
</div>
