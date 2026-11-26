<!-- Game with repeat enabled; events are printed to the console instead of being stored. -->
<script lang="ts">
	import Game from '../../../components/Game.svelte';
	import type { GameConfig, Scenario } from '$lib';
	import { MockTimestampGameService } from '$lib/services/MockTimestampGameService';

	const scenarios: Scenario[] = ['Random', 'Random', 'Random', 'Random', 'AlwaysWin', 'AlwaysLose'];

	const gameConfig: GameConfig = {
		allowRepeat: true,
		numberOfRounds: 15,
		startScore: 0,
		scenario: scenarios[Math.floor(Math.random() * scenarios.length)],
		priceOfAmulet: 0,
		scoreOnWin: 30
	};
</script>

<Game {gameConfig} timestampService={new MockTimestampGameService()} />
