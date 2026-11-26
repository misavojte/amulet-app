<script lang="ts">
	import GameFrame from './GameFrame.svelte';

	import type { GameConfig } from '$lib';
	import { setContext, getContext } from 'svelte';
	import { createGameState } from '../stores/GameState';
	import type { ITimestampGameService } from '$lib/interfaces/ITimestampGameService';
	import type { UserStateStore } from '../stores/UserState';
	import UiError from './UIError.svelte';

	export let gameConfig: GameConfig;
	export let timestampService: ITimestampGameService;

	let errorMessage: string[] = [];

	const gameState = createGameState(gameConfig);
	setContext('gameState', gameState);

	const userState = getContext<UserStateStore>('userState');
	if (!userState) {
		errorMessage.push('User state is not set');
	}
	timestampService.init(gameState, userState);
	timestampService.saveInitialTimestampGame();
</script>

<div
	class="absolute left-0 top-0 z-10 flex h-screen w-screen flex-col items-center justify-center overflow-hidden bg-white"
>
	{#if errorMessage.length > 0}
		<UiError message={errorMessage.join(' ')} />
	{:else}
		<GameFrame {timestampService} {gameState} on:gameCompleteEnd />
	{/if}
</div>
