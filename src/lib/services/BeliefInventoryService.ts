import type {
	BeliefInventoryResult,
	BeliefInventorySubscale,
	IBeliefInventoryService
} from '$lib/interfaces/IBeliefInventoryService';
import { scoreLikertAnswer } from '$lib/utils/likert';
import { beliefInventoryItems } from '../../configs/beliefInventoryItems';

/** Accumulates weighted IBI subscale scores for a single participant. */
export class BeliefInventoryService implements IBeliefInventoryService {
	private sums: Record<BeliefInventorySubscale, number> = { F1: 0, F2: 0, F3: 0 };

	saveBeliefInventory(id: string, value: string): boolean {
		const item = beliefInventoryItems.find((q) => q.questionId === id);
		if (!item) return false;
		const score = scoreLikertAnswer(value, item.isReversed);
		if (score === null) {
			console.warn(`Answer "${value}" to ${id} is not a valid Likert value`);
			return false;
		}
		this.sums[item.subscale] += score * item.weight;
		return true;
	}

	getBeliefInventory(): BeliefInventoryResult {
		return {
			beliefInventoryF1: this.sums.F1,
			beliefInventoryF2: this.sums.F2,
			beliefInventoryF3: this.sums.F3
		};
	}
}
