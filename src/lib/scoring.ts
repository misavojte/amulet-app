import type { BeliefInventoryResult } from '$lib/interfaces/IBeliefInventoryService';
import type { ThinkingStyleResult } from '$lib/interfaces/IThinkingStyleService';
import { BeliefInventoryService } from '$lib/services/BeliefInventoryService';
import { ThinkingStyleService } from '$lib/services/ThinkingStyleService';

export interface ScoredAnswers {
	beliefInventory: BeliefInventoryResult;
	thinkingStyle: ThinkingStyleResult;
	/** Answers to items that belong to neither scale (game evaluation, demographics), keyed by question ID. */
	otherAnswers: Record<string, string>;
}

/** Scores a complete set of questionnaire answers. */
export const scoreAnswers = (answers: readonly { id: string; value: string }[]): ScoredAnswers => {
	const beliefInventory = new BeliefInventoryService();
	const thinkingStyle = new ThinkingStyleService();
	const otherAnswers: Record<string, string> = {};

	for (const { id, value } of answers) {
		const scored =
			beliefInventory.saveBeliefInventory(id, value) || thinkingStyle.saveThinkingStyle(id, value);
		if (!scored) otherAnswers[id] = value;
	}

	return {
		beliefInventory: beliefInventory.getBeliefInventory(),
		thinkingStyle: thinkingStyle.getThinkingStyle(),
		otherAnswers
	};
};
