import type {
	GameScoreEntry,
	InitialTimestampGameEntry,
	TimestampGameEntryObject
} from '$lib/interfaces/ITimestampGameService';
import { AbstractTimestampGameService } from './AbstractTimestampGameService';

/** Prints game events to the console instead of storing them. Used by /mock/game. */
export class MockTimestampGameService extends AbstractTimestampGameService {
	protected async persistTimestamp(entry: TimestampGameEntryObject) {
		console.info(entry);
	}

	protected async persistScore(entry: GameScoreEntry) {
		console.info(entry);
		return entry;
	}

	protected async persistConfig(entry: InitialTimestampGameEntry) {
		console.info(entry);
		return entry;
	}
}
