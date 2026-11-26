<!-- Fires confetti from both bottom corners, in random order, after a winning round. -->
<script lang="ts">
	import { ConfettiCannon } from 'svelte-canvas-confetti';
	import { getContext, tick } from 'svelte';
	import type { GameStateStore } from '../stores/GameState';

	const SECOND_CANNON_DELAY = 800;

	const gameState: GameStateStore = getContext('gameState');

	let cannons: { id: number; side: 'left' | 'right' }[] = [];
	let wrapper: HTMLDivElement;
	let nextId = 0;

	$: if ($gameState.hasCurrentlyWon) {
		fireBoth();
	}

	const fire = (side: 'left' | 'right') => {
		// Keep at most two cannons mounted.
		cannons = [...cannons, { id: nextId++, side }].slice(-2);
	};

	const fireBoth = async () => {
		await tick();
		const first = Math.random() > 0.5 ? 'left' : 'right';
		fire(first);
		await new Promise((resolve) => setTimeout(resolve, SECOND_CANNON_DELAY));
		fire(first === 'left' ? 'right' : 'left');
	};
</script>

<div class="confetti-wrap" bind:this={wrapper}>
	{#each cannons as cannon (cannon.id)}
		<ConfettiCannon
			origin={[cannon.side === 'left' ? 0 : wrapper.clientWidth, wrapper.clientHeight]}
			force={30}
			particleCount={100}
		/>
	{/each}
</div>

<style>
	.confetti-wrap {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 500;
		user-select: none;
		pointer-events: none;
	}
</style>
