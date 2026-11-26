<script lang="ts">
	import GameModalStart from './GameModalStart.svelte';
	import GameModalEnd from './GameModalEnd.svelte';
	import ConfettiWrapper from './ConfettiWrapper.svelte';
	import GamePerspective from './GamePerspective.svelte';
	import type { Scenario } from '$lib';
	import type { GameStateStore } from '../stores/GameState';
	import type {
		ITimestampGameService,
		TimestampGameType
	} from '$lib/interfaces/ITimestampGameService';

	export let timestampService: ITimestampGameService;
	export let gameState: GameStateStore;

	// Log the start of every round once.
	let roundLogged = false;
	$: if (
		!roundLogged &&
		($gameState.gameStage === 'BoxDecision' || $gameState.gameStage === 'AmuletDecision')
	) {
		void timestampService.saveTimestampGame('round');
		roundLogged = true;
	}

	/**
	 * Decides whether the opened box holds the treasure. The choice of box does not matter.
	 * Without the amulet the chance is always 50 %; with the amulet it depends on the scenario.
	 */
	const isWin = (scenario: Scenario, hasAmulet: boolean): boolean => {
		if (hasAmulet && scenario === 'AlwaysWin') return true;
		if (hasAmulet && scenario === 'AlwaysLose') return false;
		return Math.random() < 0.5;
	};

	const playRound = (e: CustomEvent<{ id: number }>) => {
		const hasWon = isWin($gameState.scenario, $gameState.hasAmulet);
		const box = e.detail.id === 1 ? 'leftBox' : 'rightBox';
		const event: TimestampGameType = hasWon ? `${box}Win` : `${box}Loss`;
		void timestampService.saveTimestampGame(event);
		gameState.progressFromBoxDecision(hasWon);
		roundLogged = false;
	};

	const handleBuyAmulet = () => {
		void timestampService.saveTimestampGame('amuletBuy');
		gameState.purchaseAmulet(true);
	};

	const handleRejectAmulet = () => {
		void timestampService.saveTimestampGame('amuletReject');
		gameState.purchaseAmulet(false);
	};
</script>

<div class="central-holder">
	{#if $gameState.gameStage === 'Start'}
		<GameModalStart />
	{/if}
	{#if $gameState.gameStage === 'End'}
		<GameModalEnd {timestampService} on:gameCompleteEnd />
	{/if}
	<!-- The game stage controls the position and visibility of the boxes and the amulet. -->
	<GamePerspective
		on:openTopEvent={playRound}
		on:buyAmulet={handleBuyAmulet}
		on:refuseAmulet={handleRejectAmulet}
	/>
</div>
<ConfettiWrapper />

<style>
	.central-holder {
		display: flex;
		justify-content: center;
		align-items: center;
		height: 1px;
		flex-grow: 1;
		width: 100%;
		min-width: 1200px;
		overflow: hidden;
		position: relative;
	}
</style>
