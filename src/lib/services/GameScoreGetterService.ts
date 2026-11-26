import type { IGameScoreGetterService } from '$lib/interfaces/IGameScoreGetterService';
import type { GameScoreResult } from '$lib/interfaces/ITimestampGameService';
import { get } from 'svelte/store';
import { getGameScores } from '../../firebase';
import type { GameStateStore } from '../../stores/GameState';

/** Average and best final score over all stored games. */
const getStoredGameScores = async (): Promise<GameScoreResult> => {
	const scores = (await getGameScores()).map((entry) => entry.score);
	if (scores.length === 0) return { averageScore: 0, bestScore: 0 };
	return {
		averageScore: scores.reduce((sum, score) => sum + score, 0) / scores.length,
		bestScore: Math.max(...scores)
	};
};

/** Reads the participant's score from the running game. */
export class GameScoreGetterServiceStore implements IGameScoreGetterService {
	constructor(private gameState: GameStateStore) {}

	getUserScore = () => get(this.gameState).score;
	getGameScores = getStoredGameScores;
}

/** Reads the participant's score from the `s` query parameter of the results page. */
export class GameScoreGetterServiceUrl implements IGameScoreGetterService {
	getUserScore = () => {
		const value = new URLSearchParams(window.location.search).get('s');
		const score = value === null ? NaN : Number.parseInt(value, 10);
		if (Number.isNaN(score)) {
			throw new Error('Invalid score data');
		}
		return score;
	};
	getGameScores = getStoredGameScores;
}

/** Fixed values for /mock/score. */
export class GameScoreGetterServiceMock implements IGameScoreGetterService {
	getUserScore = () => 100;
	getGameScores = async () => ({ averageScore: 40, bestScore: 300 });
}
