import type {
	GameScoreEntry,
	InitialTimestampGameEntry,
	TimestampGameEntryObject
} from '$lib/interfaces/ITimestampGameService';
import { writeGameScore, writeInitialTimestampGame, writeTimestampGame } from '../../firebase';
import { AbstractTimestampGameService } from './AbstractTimestampGameService';

/** Logs game events to Firebase. */
export class TimestampGameService extends AbstractTimestampGameService {
	protected persistTimestamp(entry: TimestampGameEntryObject) {
		return writeTimestampGame(entry);
	}

	protected persistScore(entry: GameScoreEntry) {
		return writeGameScore(entry);
	}

	protected persistConfig(entry: InitialTimestampGameEntry) {
		return writeInitialTimestampGame(entry);
	}
}
