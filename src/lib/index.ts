/**
 * Outcome of the boxes when the amulet is active:
 * - `Random`: 50 % chance of winning, same as without the amulet
 * - `AlwaysWin`: the participant always wins
 * - `AlwaysLose`: the participant always loses
 * Without the amulet the outcome is always random (50 %).
 */
export type Scenario = 'Random' | 'AlwaysWin' | 'AlwaysLose';

export interface GameConfig {
	/** Whether the participant may play the whole game again after it ends. */
	allowRepeat: boolean;
	/** Total number of rounds, including the practice round. */
	numberOfRounds: number;
	startScore: number;
	scenario: Scenario;
	/** Points deducted when taking the amulet; 0 makes it free. */
	priceOfAmulet: number;
	/** Points added for finding the treasure (not awarded in the practice round). */
	scoreOnWin: number;
}

/**
 * Game flow: Start -> BoxDecision (practice round) -> AfterBoxDecision ->
 * [AmuletDecision -> BoxDecision -> AfterBoxDecision] x (rounds - 1) -> End.
 */
export type GameStageType = 'Start' | 'AmuletDecision' | 'BoxDecision' | 'AfterBoxDecision' | 'End';

export interface GameState {
	allowRepeat: boolean;
	hasAmulet: boolean;
	/** Rounds remaining. */
	numberOfRounds: number;
	/** True while the result of a winning round is shown. */
	hasCurrentlyWon: boolean;
	/** True while an animation runs and clicks must be ignored. */
	blockInteraction: boolean;
	scenario: Scenario;
	gameStage: GameStageType;
	score: number;
	numberOfRepeats: number;
	isFirstRound: boolean;
	config: GameConfig;
}

export interface UserState {
	userId: string | null;
	sessionId: string | null;
}

export type {
	ITimestampGameService,
	TimestampGameType,
	TimestampGameEntryObject
} from '$lib/interfaces/ITimestampGameService';
export type { TimestampQuestionnaireEntryObject } from '$lib/interfaces/IQuestionAmulet';
