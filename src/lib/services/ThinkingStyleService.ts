import type {
	IThinkingStyleService,
	ThinkingStyleResult
} from '$lib/interfaces/IThinkingStyleService';
import { scoreLikertAnswer } from '$lib/utils/likert';
import { thinkingStyleItems } from '../../configs/thinkingStyleItems';

/** Accumulates thinking-style subscale scores for a single participant. */
export class ThinkingStyleService implements IThinkingStyleService {
	private sums: ThinkingStyleResult = {
		activelyOpenMindedThinking: 0,
		closeMindedThinking: 0,
		preferenceForIntuitiveThinking: 0,
		preferenceForRationalThinking: 0
	};

	saveThinkingStyle(id: string, value: string): boolean {
		const item = thinkingStyleItems.find((q) => q.questionId === id);
		if (!item) return false;
		const score = scoreLikertAnswer(value, item.isReversed);
		if (score === null) {
			console.warn(`Answer "${value}" to ${id} is not a valid Likert value`);
			return false;
		}
		this.sums[item.subscale] += score;
		return true;
	}

	getThinkingStyle(): ThinkingStyleResult {
		return { ...this.sums };
	}
}
