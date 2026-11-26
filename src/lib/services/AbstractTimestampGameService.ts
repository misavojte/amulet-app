import type {
	GameScoreEntry,
	InitialTimestampGameEntry,
	ITimestampGameService,
	TimestampGameEntryObject,
	TimestampGameType
} from '$lib/interfaces/ITimestampGameService';
import { get } from 'svelte/store';
import { locale } from 'svelte-i18n';
import type { GameStateStore } from '../../stores/GameState';
import type { UserStateStore } from '../../stores/UserState';

/**
 * Builds the records logged during the game. Subclasses decide where the records go.
 */
export abstract class AbstractTimestampGameService implements ITimestampGameService {
	protected gameState: GameStateStore | null = null;
	protected userState: UserStateStore | null = null;

	init(gameState: GameStateStore, userState: UserStateStore) {
		this.gameState = gameState;
		this.userState = userState;
	}

	protected abstract persistTimestamp(entry: TimestampGameEntryObject): Promise<void>;
	protected abstract persistScore(entry: GameScoreEntry): Promise<GameScoreEntry>;
	protected abstract persistConfig(
		entry: InitialTimestampGameEntry
	): Promise<InitialTimestampGameEntry>;

	saveTimestampGame(type: TimestampGameType): Promise<void> {
		const { state, userId, sessionId } = this.current();
		return this.persistTimestamp({
			timestamp: Date.now(),
			type,
			round: state.config.numberOfRounds - state.numberOfRounds + 1,
			repeat: state.numberOfRepeats,
			userId,
			sessionId
		});
	}

	writeGameScore(): Promise<GameScoreEntry> {
		const { state, userId, sessionId } = this.current();
		return this.persistScore({ sessionId, userId, score: state.score, timestamp: Date.now() });
	}

	saveInitialTimestampGame(): Promise<InitialTimestampGameEntry> {
		const { state, userId, sessionId } = this.current();
		return this.persistConfig({
			timestamp: Date.now(),
			userId,
			sessionId,
			...state.config,
			locale: get(locale) ?? 'Unknown'
		});
	}

	private current() {
		if (!this.gameState || !this.userState) {
			throw new Error('Call init() before logging game events');
		}
		const { userId, sessionId } = get(this.userState);
		if (!userId || !sessionId) {
			throw new Error('User ID or session ID is not set');
		}
		return { state: get(this.gameState), userId, sessionId };
	}
}
