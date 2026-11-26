<script lang="ts">
	import GameAmuletObject from './GameAmuletObject.svelte';
	import GameAmuletRefuse from './GameAmuletRefuse.svelte';
	import type { GameStateStore } from '../stores/GameState';
	import { getContext } from 'svelte';

	const gameState: GameStateStore = getContext('gameState');
</script>

<div class="relative flex h-96 w-96 items-center justify-center">
	<GameAmuletObject length={200} on:buyAmulet />
	<GameAmuletRefuse isShown={$gameState.gameStage === 'AmuletDecision'} on:refuseAmulet />
</div>

<style>
	div {
		transform-style: preserve-3d;
	}
</style>
