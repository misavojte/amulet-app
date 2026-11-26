import type { GameScoreResult } from './ITimestampGameService';

/** Provides the participant's score and the scores of all other participants. */
export interface IGameScoreGetterService {
	getUserScore(): number;
	getGameScores(): Promise<GameScoreResult>;
}
