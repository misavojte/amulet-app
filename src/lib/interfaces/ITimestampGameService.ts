import type { GameConfig } from '$lib';
import type { GameStateStore } from '../../stores/GameState';
import type { UserStateStore } from '../../stores/UserState';

/** Logs game events and results. */
export interface ITimestampGameService {
	init(gameState: GameStateStore, userState: UserStateStore): void;
	/** Stores the game configuration (including the assigned scenario) when the game starts. */
	saveInitialTimestampGame(): Promise<InitialTimestampGameEntry>;
	saveTimestampGame(entry: TimestampGameType): Promise<void>;
	/** Stores the final score. */
	writeGameScore(): Promise<GameScoreEntry>;
}

/**
 * Game events:
 * - `round`: a new round started
 * - `amuletBuy` / `amuletReject`: the participant took or refused the amulet
 * - `leftBoxWin` ... `rightBoxLoss`: which box was opened and whether it held the treasure
 */
export type TimestampGameType =
	| 'round'
	| 'amuletBuy'
	| 'amuletReject'
	| 'leftBoxWin'
	| 'leftBoxLoss'
	| 'rightBoxWin'
	| 'rightBoxLoss';

export interface TimestampGameEntryObject {
	timestamp: number;
	type: TimestampGameType;
	/** 1-based round number; round 1 is the practice round. */
	round: number;
	/** How many times the game was restarted (only possible when `allowRepeat` is true). */
	repeat: number;
	userId: string;
	sessionId: string;
}

export interface GameScoreResult {
	averageScore: number;
	bestScore: number;
}

export interface GameScoreEntry {
	sessionId: string;
	score: number;
	timestamp: number;
	userId: string;
}

export type InitialTimestampGameEntry = {
	sessionId: string;
	userId: string;
	timestamp: number;
	locale: string;
} & GameConfig;
