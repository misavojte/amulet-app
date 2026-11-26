import { get, writable } from 'svelte/store';
import type { Writable } from 'svelte/store';
import type { GameConfig, GameState } from '$lib';
import { updateState } from '$lib/utils/storeUtils';

export interface GameStateStore extends Writable<GameState> {
	reset: () => void;
	updateState: (updates: Partial<GameState>) => void;
	purchaseAmulet: (purchase: boolean) => boolean;
	repeat: () => void;
	progressFromBoxDecision: (win: boolean) => void;
}

/** How long the round result is shown before the next stage (ms). */
const RESULT_DELAY_WIN = 3000;
const RESULT_DELAY_LOSS = 2000;

const createInitialGameState = (config: GameConfig): GameState => ({
	allowRepeat: config.allowRepeat,
	hasAmulet: false,
	numberOfRounds: config.numberOfRounds,
	hasCurrentlyWon: false,
	blockInteraction: false,
	scenario: config.scenario,
	gameStage: 'Start',
	score: config.startScore,
	numberOfRepeats: 0,
	isFirstRound: true,
	config
});

export const createGameState = (config: GameConfig): GameStateStore => {
	const store = writable<GameState>(createInitialGameState(config));
	return {
		...store,
		reset: () => store.set(createInitialGameState(config)),
		updateState: (updates) => updateState(store, updates),
		purchaseAmulet: (purchase) => purchaseAmulet(store, purchase),
		repeat: () => repeatGameState(store, config),
		progressFromBoxDecision: (win) => progressFromBoxDecision(store, win)
	};
};

/**
 * Ends the amulet decision. If `purchase` is true and the participant can afford the amulet,
 * its price is deducted and the amulet is active for the next box decision.
 * @returns True if the amulet was taken.
 */
export const purchaseAmulet = (store: Writable<GameState>, purchase: boolean): boolean => {
	if (!purchase) {
		updateState(store, { gameStage: 'BoxDecision' });
		return false;
	}
	const state = get(store);
	const price = state.config.priceOfAmulet;
	if (state.hasAmulet || state.blockInteraction || state.score < price) {
		return false;
	}
	updateState(store, { score: state.score - price, hasAmulet: true, gameStage: 'BoxDecision' });
	return true;
};

/** Starts a new game with the same scenario, skipping the start screen and practice round. */
export const repeatGameState = (store: Writable<GameState>, config: GameConfig) => {
	store.update((state) => ({
		...state,
		hasAmulet: false,
		numberOfRounds: config.numberOfRounds,
		hasCurrentlyWon: false,
		scenario: config.scenario,
		gameStage: 'AmuletDecision',
		score: config.startScore,
		numberOfRepeats: state.numberOfRepeats + 1
	}));
};

/**
 * Applies the result of a box decision. The result is shown in the `AfterBoxDecision` stage,
 * then the game moves to the next round or ends. The amulet lasts for one round only.
 * Wins in the practice round are not scored.
 */
export const progressFromBoxDecision = (store: Writable<GameState>, win: boolean) => {
	const state = get(store);
	const nextGameStage = state.numberOfRounds > 1 ? 'AmuletDecision' : 'End';
	const scoreGain = win && !state.isFirstRound ? state.config.scoreOnWin : 0;

	updateState(store, {
		gameStage: 'AfterBoxDecision',
		hasCurrentlyWon: win,
		blockInteraction: true,
		numberOfRounds: state.numberOfRounds - 1,
		hasAmulet: false,
		score: state.score + scoreGain
	});

	setTimeout(
		() => {
			updateState(store, {
				gameStage: nextGameStage,
				blockInteraction: false,
				hasCurrentlyWon: false,
				isFirstRound: false
			});
		},
		win ? RESULT_DELAY_WIN : RESULT_DELAY_LOSS
	);
};
