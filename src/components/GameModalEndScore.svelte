<script lang="ts">
	import { GameScoreGetterServiceStore } from '$lib/services/GameScoreGetterService';
	import type { GameStateStore } from '../stores/GameState';
	import ResultScorePlot from './ResultScorePlot.svelte';
	import { _ } from 'svelte-i18n';
	import type { ITimestampGameService } from '$lib';

	export let gameStateStore: GameStateStore;
	export let timestampService: ITimestampGameService;

	const service = new GameScoreGetterServiceStore(gameStateStore);
	// The final score is stored as soon as the end screen appears.
	timestampService.writeGameScore();
</script>

<div
	class="mx-auto flex aspect-[4/3] h-72 w-96 max-w-screen-md flex-col items-center justify-between"
>
	<ResultScorePlot {service} />
</div>
<p class="text-center text-sm text-neutral-700">
	{$_({
		id: 'result.s.description',
		values: { score: service.getUserScore() }
	})}
</p>
